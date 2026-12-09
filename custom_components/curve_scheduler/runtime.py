"""Runtime of one Curve Scheduler instance: computing and writing the setpoint."""

from __future__ import annotations

from asyncio import Lock
from collections import deque
from collections.abc import AsyncIterator, Callable
from contextlib import asynccontextmanager
import copy
from dataclasses import dataclass
from datetime import date, datetime, time, timedelta
from functools import partial
import logging
import math
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import ATTR_ENTITY_ID, STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import (
    CALLBACK_TYPE,
    Context,
    Event,
    EventStateChangedData,
    HomeAssistant,
    callback,
)
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import issue_registry as ir
from homeassistant.helpers.condition import ConditionChecker
from homeassistant.helpers.event import (
    async_track_point_in_time,
    async_track_point_in_utc_time,
    async_track_state_change_event,
)
from homeassistant.helpers.start import async_at_started
from homeassistant.util import dt as dt_util

from .anchors import resolve_positions, source_coordinate
from .axis import axis_config, default_curve, evaluate_curve, input_value
from .cadence import next_tick, tick_settings
from .condition import DATE_VARIABLE
from .condition_poll import track_poll
from .conditions import async_compile_condition, migrate_activation
from .const import (
    CONF_HOLIDAY_SOURCE,
    CONF_INITIAL_SCHEDULE,
    CONF_INTERPOLATION,
    CONF_INTERVAL,
    CONF_MAX,
    CONF_MIN,
    CONF_STEP,
    CONF_TARGET,
    CONF_THRESHOLD,
    CONF_UNIT,
    DEFAULT_INTERPOLATION,
    DEFAULT_INTERVAL,
    DEFAULT_MAX,
    DEFAULT_MIN,
    DEFAULT_STEP,
    DEFAULT_THRESHOLD,
    MINUTES_PER_DAY,
    REASON_OVERRIDE,
)
from .interpolation import (
    build_timeline,
    clamp,
    format_time,
    interpolate,
    next_point,
    round_to_step,
)
from .model import (
    EDITABLE_KEYS,
    DayProfile,
    ScheduleValidationError,
    ValidationIssue,
    default_schedule,
    new_exception_id,
    normalize_schedule,
    profile_points,
    resolve_day,
    timeline_days,
    validate_schedule,
    validate_update,
)
from .store import ScheduleStore, migrate_data
from .targets import read_target, target_command

_LOGGER = logging.getLogger(__name__)


class RevisionConflictError(HomeAssistantError):
    """Raised when the stored data changed since the client loaded it."""

    def __init__(self, revision: int) -> None:
        """Store the current revision."""
        super().__init__(f"Data was changed in the meantime (revision {revision})")
        self.revision = revision


@dataclass(slots=True)
class ComputedValue:
    """Result of a computation for one point in time."""

    raw: float | None
    value: float | None
    profile_id: str
    reason: str
    next_point_time: datetime | None
    next_point_value: float | None
    input_x: float | None = None
    errors: list[ValidationIssue] | None = None


def local_datetime(day: date, minutes: float) -> datetime:
    """Return the local datetime for minutes after midnight of ``day``."""
    return datetime.combine(day, time(), tzinfo=dt_util.get_default_time_zone()) + timedelta(
        minutes=minutes
    )


class CurveSchedulerRuntime:
    """Holds the schedule of one config entry and drives the target entity."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry, store: ScheduleStore) -> None:
        """Initialize the runtime."""
        self.hass = hass
        self.entry = entry
        self.store = store
        self.data: dict[str, Any] = {}
        self._activation_unsub: CALLBACK_TYPE | None = None
        self._condition_unsubs: list[CALLBACK_TYPE] = []
        self._condition_update_pending = False
        self._save_lock = Lock()
        self._conditions: dict[int, ConditionChecker] = {}
        self._active_profile: DayProfile | None = None
        self.current: ComputedValue | None = None
        self._previous_update: tuple[datetime, str, float] | None = None
        self.last_written: float | None = None
        self._write_contexts: deque[str] = deque(maxlen=64)
        self._listeners: list[Callable[[], None]] = []
        self._unsubs: list[CALLBACK_TYPE] = []
        self._override_unsub: CALLBACK_TYPE | None = None
        self._tick_unsub: CALLBACK_TYPE | None = None
        self._tick_anchor = dt_util.now()
        self._unavailable_warned = False
        self._last_day: date | None = None
        self._stopped = False
        self._anchor_warnings: dict[str, str] = {}
        self._anchor_failure: str | None = None

    # ------------------------------------------------------------------
    # Configuration

    @property
    def options(self) -> dict[str, Any]:
        """Return merged config entry data and options."""
        return {**self.entry.data, **self.entry.options}

    @property
    def target(self) -> str:
        """Return the target entity id."""
        return str(self.options.get(CONF_TARGET) or "")

    @property
    def interval(self) -> int:
        """Return the write interval in minutes."""
        return int(self.options.get(CONF_INTERVAL, DEFAULT_INTERVAL))

    @property
    def axis(self) -> dict[str, Any]:
        """Return the resolved input-axis configuration."""
        return axis_config(self.options)

    @property
    def mode(self) -> str:
        """Return the interpolation mode."""
        return str(self.options.get(CONF_INTERPOLATION, DEFAULT_INTERPOLATION))

    @property
    def minimum(self) -> float:
        """Return the lower bound."""
        return float(self.options.get(CONF_MIN, DEFAULT_MIN))

    @property
    def maximum(self) -> float:
        """Return the upper bound."""
        return float(self.options.get(CONF_MAX, DEFAULT_MAX))

    @property
    def step(self) -> float:
        """Return the rounding step."""
        return float(self.options.get(CONF_STEP, DEFAULT_STEP))

    @property
    def threshold(self) -> float:
        """Return the write threshold."""
        return float(self.options.get(CONF_THRESHOLD, DEFAULT_THRESHOLD))

    @property
    def unit(self) -> str | None:
        """Return the display unit."""
        return self.options.get(CONF_UNIT) or None

    @property
    def enabled(self) -> bool:
        """Return whether writing is enabled."""
        return bool(self.data.get("enabled", True))

    @property
    def target_enabled(self) -> bool:
        """Return whether the curve and active plan allow target updates."""
        now = dt_util.now()
        profile_id = (self._active_profile or self.day_profile(now.date(), now)).profile_id
        if profile_id not in self.data["profiles"]:
            profile_id = self.day_profile(now.date(), now).profile_id
        return self.enabled and bool(self.data["profiles"][profile_id].get("apply_target", True))

    @property
    def revision(self) -> int:
        """Return the revision of the editable data."""
        return int(self.data.get("revision", 1))

    def config_dict(self) -> dict[str, Any]:
        """Return the configuration relevant for the card."""
        tick_value, tick_unit = tick_settings(self.options)
        return {
            "target": self.target,
            "target_attribute": self.options.get("target_attribute"),
            "watch_target": bool(self.options.get("watch_target", False)),
            "interval": self.interval,
            "output_tick": tick_value,
            "output_tick_unit": tick_unit,
            "axis": self.axis,
            "input_decimals": int(self.options.get("input_decimals", 2)),
            "x_label_step": float(self.options.get("x_label_step", 0)),
            "y_label_step": float(self.options.get("y_label_step", 0)),
            "interpolation": self.mode,
            "min": self.minimum,
            "max": self.maximum,
            "step": self.step,
            "unit": self.unit,
            "threshold": self.threshold,
        }

    def schedule_dict(self) -> dict[str, Any]:
        """Return the editable schedule."""
        return {key: copy.deepcopy(self.data[key]) for key in EDITABLE_KEYS if key in self.data}

    # ------------------------------------------------------------------
    # Lifecycle

    async def async_load(self) -> None:
        """Load stored data or create the default schedule."""
        stored = await self.store.async_load()
        if stored is None:
            stored = copy.deepcopy(self.entry.data.get(CONF_INITIAL_SCHEDULE))
            if stored is None:
                stored = default_schedule(
                    self.minimum, self.maximum, self.step, self.hass.config.language
                )
                if self.axis["source"] != "time_of_day":
                    stored["curve"] = [
                        {
                            "x": self.axis["min"],
                            "v": stored["profiles"]["default"]["points"][0]["v"],
                        }
                    ]
            stored = migrate_data(stored)
            self.data = stored
            await self.store.async_save(self.data)
        else:
            self.data = migrate_data(stored)
        if self.axis["source"] != "time_of_day" and "curve" not in self.data:
            self.data["curve"] = default_curve(self.axis, self.minimum, self.maximum)
            await self.store.async_save(self.data)
        self._migrate_activations(self.data)
        if self.axis["source"] != "time_of_day":
            for profile in self.data["profiles"].values():
                profile.setdefault("curve", copy.deepcopy(self.data["curve"]))
        await self.store.async_save(self.data)
        if CONF_INITIAL_SCHEDULE in self.entry.data:
            self.hass.config_entries.async_update_entry(
                self.entry,
                data={
                    key: value
                    for key, value in self.entry.data.items()
                    if key != CONF_INITIAL_SCHEDULE
                },
            )
        await self._async_prepare_conditions(self.data, track=True)
        self._sync_activation_sources()
        issues = validate_schedule(self.data, -math.inf, math.inf, self.axis)
        if issues:
            _LOGGER.warning(
                "Stored schedule for %s has problems: %s",
                self.entry.title,
                ", ".join(f"{i.path}: {i.code}" for i in issues),
            )

    def _migrate_activations(self, data: dict[str, Any]) -> None:
        if "activations" not in data:
            data["activations"] = [
                {"type": "weekday", "days": [day], "profile": profile}
                for day, profile in data["week"].items()
            ]
            if holiday_source := self.options.get(CONF_HOLIDAY_SOURCE):
                data["activations"].insert(
                    0,
                    {
                        "type": "holiday",
                        "source": holiday_source,
                        "profile": data["holiday_profile"],
                    },
                )
        data["activations"] = [migrate_activation(a) for a in data["activations"]]

    async def _async_prepare_conditions(self, data: dict[str, Any], *, track: bool = False) -> None:
        compiled: dict[int, ConditionChecker] = {}
        unsubs: list[CALLBACK_TYPE] = []

        @callback
        def changed() -> None:
            if self._conditions is compiled:
                self._async_condition_changed()

        try:
            for index, activation in enumerate(data.get("activations", [])):
                if "migration_review" in activation:
                    continue
                rules = activation["conditions"]
                compiled[index] = checker = await async_compile_condition(
                    self.hass, {"condition": "and", "conditions": rules}
                )
                if track:
                    unsubs.append(await checker.async_track_changes(changed))
        except BaseException as err:
            for unsub in unsubs:
                unsub()
            for checker in compiled.values():
                checker.async_unload()
            if isinstance(err, Exception):
                raise ScheduleValidationError(
                    [
                        ValidationIssue(
                            "invalid_condition",
                            f"activations.{index}.conditions",
                            {"detail": str(err)},
                        )
                    ]
                ) from err
            raise
        if track:
            self._clear_condition_listeners()
        for checker in self._conditions.values():
            checker.async_unload()
        self._conditions = compiled
        if track:
            self._condition_unsubs = unsubs
            polling = [index for index, checker in compiled.items() if checker.needs_polling]
            if polling:

                def results() -> tuple[bool, ...]:
                    return tuple(
                        self._matches_condition(index, day)
                        for day in timeline_days(dt_util.now().date())
                        for index in polling
                    )

                previous = results()

                @callback
                def poll() -> None:
                    nonlocal previous
                    current = results()
                    if current != previous:
                        previous = current
                        self._async_condition_changed()

                self._condition_unsubs.append(track_poll(self.hass, poll))

    def _matches_condition(self, index: int, day: date | None = None) -> bool:
        checker = self._conditions.get(index)
        try:
            return (
                checker is not None
                and checker.async_check(variables={DATE_VARIABLE: day or dt_util.now().date()})
                is True
            )
        except HomeAssistantError:
            return False

    def _sync_activation_sources(self) -> None:
        sources: set[str] = set()
        if self._activation_unsub:
            self._activation_unsub()
        if self.axis["source"] in ("time_of_day", "day_of_week"):
            collection = "points" if self.axis["source"] == "time_of_day" else "curve"
            sources.update(
                point["anchor"]["entity_id"]
                for profile in self.data["profiles"].values()
                for point in profile.get(collection, [])
                if point.get("anchor")
            )
        self._activation_unsub = (
            async_track_state_change_event(
                self.hass, list(sources), self._async_anchor_source_changed
            )
            if sources
            else None
        )

    def _clear_condition_listeners(self) -> None:
        for unsub in self._condition_unsubs:
            unsub()
        self._condition_unsubs.clear()

    @callback
    def _async_condition_changed(self) -> None:
        if not self._stopped and not self._condition_update_pending:
            self._condition_update_pending = True
            self.hass.async_create_task(self._async_update_conditions())

    async def _async_update_conditions(self) -> None:
        self._condition_update_pending = False
        await self.async_update(force=True)

    async def async_start(self) -> None:
        """Set up listeners and timers."""
        now = dt_util.now()
        self._last_day = now.date()
        if self.target:
            self._unsubs.append(
                async_track_state_change_event(self.hass, [self.target], self._async_target_changed)
            )
        if self.axis["source"] == "sensor" and self.axis["input_entity"]:
            self._unsubs.append(
                async_track_state_change_event(
                    self.hass, [self.axis["input_entity"]], self._async_input_changed
                )
            )
        self._tick_anchor = now
        self._schedule_tick()
        self._schedule_override_expiry()
        self._compute(now)
        self._unsubs.append(async_at_started(self.hass, self._async_hass_started))

    async def async_stop(self) -> None:
        """Remove listeners and timers."""
        ir.async_delete_issue(self.hass, "curve_scheduler", f"anchors_{self.entry.entry_id}")
        self._stopped = True
        if self._tick_unsub:
            self._tick_unsub()
            self._tick_unsub = None
        self._clear_condition_listeners()
        for checker in self._conditions.values():
            checker.async_unload()
        self._conditions.clear()
        if self._activation_unsub:
            self._activation_unsub()
            self._activation_unsub = None
        for unsub in self._unsubs:
            unsub()
        self._unsubs.clear()
        if self._override_unsub:
            self._override_unsub()
            self._override_unsub = None
        self._listeners.clear()

    async def _async_hass_started(self, _hass: HomeAssistant) -> None:
        await self.async_update(force=True)

    @callback
    def _schedule_tick(self) -> None:
        """Keep one pending timer for the next output update."""
        if self._stopped:
            return
        value, unit = tick_settings(self.options)
        self._tick_unsub = async_track_point_in_utc_time(
            self.hass,
            self._async_tick,
            next_tick(self._tick_anchor, dt_util.now(), value, unit),
        )

    async def _async_tick(self, _now: datetime) -> None:
        self._tick_unsub = None
        if self._stopped:
            return
        try:
            now = dt_util.now()
            if self._last_day != now.date():
                self._last_day = now.date()
                await self._async_cleanup_exceptions(now.date())
            await self.async_update(force=False)
        finally:
            self._schedule_tick()

    @callback
    def _async_input_changed(self, _event: Event[EventStateChangedData]) -> None:
        """Recalculate immediately on a numeric input update, in addition to ticks."""
        self.hass.async_create_task(self.async_update())

    @callback
    def _async_target_changed(self, event: Event[EventStateChangedData]) -> None:
        old = event.data["old_state"]
        new = event.data["new_state"]
        was_available = old is not None and old.state not in (STATE_UNAVAILABLE, STATE_UNKNOWN)
        is_available = new is not None and new.state not in (STATE_UNAVAILABLE, STATE_UNKNOWN)
        if (
            old is not None
            and new is not None
            and was_available
            and is_available
            and self.target_enabled
            and self.options.get("watch_target", False)
            and new.context.id not in self._write_contexts
            and new.context.parent_id not in self._write_contexts
        ):
            before = read_target(old, self.options)
            value = read_target(new, self.options)
            if (
                before != value
                and value is not None
                and math.isfinite(value)
                and (
                    self.last_written is None
                    or not math.isclose(value, self.last_written, abs_tol=1e-6)
                )
            ):
                base = self._compute(dt_util.now()).value
                if base is not None:
                    self.data["offset"] = value - base
                    self.hass.async_create_task(self._async_persist())
                    self._notify()
        if is_available and not was_available:
            if self._unavailable_warned:
                _LOGGER.info("Target %s is available again", self.target)
            self.hass.async_create_task(self.async_update(force=True))
        elif was_available != is_available:
            self._notify()

    @callback
    def _async_anchor_source_changed(self, _event: Event[EventStateChangedData]) -> None:
        self.hass.async_create_task(self.async_update(force=True))

    # ------------------------------------------------------------------
    # Listeners

    @callback
    def async_add_listener(self, listener: Callable[[], None]) -> CALLBACK_TYPE:
        """Register a callback that runs whenever state or data changes."""
        self._listeners.append(listener)

        @callback
        def remove() -> None:
            if listener in self._listeners:
                self._listeners.remove(listener)

        return remove

    @callback
    def _notify(self) -> None:
        for listener in list(self._listeners):
            listener()

    # ------------------------------------------------------------------
    # Computation

    def active_override(self, at: datetime) -> str | None:
        """Return the override profile active at ``at``."""
        override = self.data.get("override")
        if not override:
            return None
        until = override.get("until")
        if until:
            until_dt = dt_util.parse_datetime(until)
            if until_dt is not None and at >= until_dt:
                return None
        profile_id = override.get("profile")
        if profile_id not in self.data["profiles"]:
            return None
        return str(profile_id)

    def day_profile(self, day: date, at: datetime) -> DayProfile:
        """Return the profile for ``day`` as seen at time ``at``."""
        override = self.active_override(at)
        if override is not None:
            return DayProfile(override, REASON_OVERRIDE)
        return resolve_day(self.data, day, lambda index: self._matches_condition(index, day))

    def timeline_profiles(
        self, at: datetime, selected: DayProfile | None = None
    ) -> list[tuple[date, DayProfile]]:
        """Return the profiles of the five timeline days around ``at``."""
        local = dt_util.as_local(at)
        today = local.date()
        return [
            (day, selected if day == today and selected else self.day_profile(day, local))
            for day in timeline_days(today)
        ]

    def resolved_profile(
        self, profile_id: str, *, sort_result: bool = True
    ) -> list[tuple[float, float]]:
        """Resolve a plan against the current source states without side effects."""
        profile = self.data["profiles"][profile_id]
        source = self.axis["source"]
        if source == "time_of_day":
            points = profile["points"]
            coordinates = [x for x, _ in profile_points(profile)]
        else:
            points = profile["curve"]
            coordinates = [point["x"] for point in points]
        if source not in ("time_of_day", "day_of_week"):
            return [(point["x"], point["v"]) for point in points]
        # Resolve each source per anchor: date-only sources preserve that anchor's time.
        targets = {}
        adapted = copy.deepcopy(points)
        for index, (point, coordinate) in enumerate(zip(points, coordinates, strict=True)):
            anchor = point.get("anchor")
            if not anchor:
                continue
            try:
                target = source_coordinate(
                    self.hass.states.get(anchor["entity_id"]), source, coordinate
                )
            except ValueError:
                target = None
            key = str(index)
            adapted[index]["anchor"]["entity_id"] = key
            if target is not None:
                targets[key] = target
        result, issues = resolve_positions(
            adapted,
            coordinates,
            targets,
            self.axis["max"] - self.axis["min"],
            self.axis["min"],
            sort_result=sort_result,
        )
        if issues:
            raise ScheduleValidationError(
                [
                    ValidationIssue(
                        issue.code,
                        f"profiles.{profile_id}.{issue.path}",
                        {
                            **issue.params,
                            "profile": profile_id,
                            "saved_coordinates": coordinates,
                            "sources": [
                                p["anchor"]["entity_id"] for p in points if p.get("anchor")
                            ],
                        },
                    )
                    for issue in issues
                ]
            )
        return result

    def compute_at(self, at: datetime, selected: DayProfile | None = None) -> ComputedValue:
        """Compute output, making invalid resolved geometry unavailable."""
        try:
            return self._compute_at(at, selected)
        except ScheduleValidationError as err:
            local = dt_util.as_local(at)
            selected = selected or self.day_profile(local.date(), local)
            return ComputedValue(
                None,
                None,
                selected.profile_id,
                selected.reason,
                None,
                None,
                input_value(self.hass, local, self.axis),
                err.issues,
            )

    def _compute_at(self, at: datetime, selected: DayProfile | None) -> ComputedValue:
        """Compute the setpoint for a point in time."""
        local = dt_util.as_local(at)
        if self.axis["source"] != "time_of_day":
            x = input_value(self.hass, local, self.axis)
            resolved = selected or self.day_profile(local.date(), local)
            raw = (
                evaluate_curve(
                    [{"x": x, "v": v} for x, v in self.resolved_profile(resolved.profile_id)],
                    x,
                    self.axis,
                    self.mode,
                )
                if x is not None
                else None
            )
            value = (
                clamp(
                    round_to_step(clamp(raw, self.minimum, self.maximum), self.step),
                    self.minimum,
                    self.maximum,
                )
                if raw is not None
                else None
            )
            return ComputedValue(raw, value, resolved.profile_id, resolved.reason, None, None, x)
        days = self.timeline_profiles(local, selected)
        timeline = build_timeline([self.resolved_profile(dp.profile_id) for _, dp in days])
        x = local.hour * 60 + local.minute + local.second / 60.0
        raw = interpolate(timeline, x, self.mode)
        value = clamp(
            round_to_step(clamp(raw, self.minimum, self.maximum), self.step),
            self.minimum,
            self.maximum,
        )
        upcoming = next_point(timeline, x)
        next_time = local_datetime(local.date(), upcoming[0]) if upcoming else None
        next_value = upcoming[1] if upcoming else None
        today = days[2][1]
        return ComputedValue(raw, value, today.profile_id, today.reason, next_time, next_value, x)

    def _compute(self, now: datetime) -> ComputedValue:
        local = dt_util.as_local(now)
        self._active_profile = self.day_profile(local.date(), local)
        self.current = self.compute_at(now, self._active_profile)
        return self.current

    async def async_preview(
        self, day: date, schedule: dict[str, Any] | None, step_minutes: int
    ) -> list[list[float]]:
        """Evaluate unsaved conditions without replacing live runtime checkers."""
        async with self._preview_context(schedule) as preview:
            return preview.preview(day, None, step_minutes)

    @asynccontextmanager
    async def _preview_context(
        self, schedule: dict[str, Any] | None
    ) -> AsyncIterator[CurveSchedulerRuntime]:
        """Prepare isolated conditions for the curve preview."""
        preview = copy.copy(self)
        preview.data = {**self.data, **(schedule or {})}
        self._migrate_activations(preview.data)
        preview._conditions = {}
        try:
            await preview._async_prepare_conditions(preview.data)
            yield preview
        finally:
            for checker in preview._conditions.values():
                checker.async_unload()

    def preview(
        self, day: date, schedule: dict[str, Any] | None, step_minutes: int
    ) -> list[list[float]]:
        """Return the curve of ``day`` as ``[minute, value]`` pairs."""
        if schedule is not None:
            preview = copy.copy(self)
            preview.data = {**self.data, **schedule}
            return preview.preview(day, None, step_minutes)
        data = self.data
        override = self.active_override(dt_util.now())
        if self.axis["source"] != "time_of_day":
            width = self.axis["max"] - self.axis["min"]
            return [
                [
                    x,
                    evaluate_curve(
                        [
                            {"x": px, "v": pv}
                            for px, pv in self.resolved_profile(
                                override
                                or resolve_day(
                                    data,
                                    day,
                                    lambda index: self._matches_condition(index, day),
                                ).profile_id
                            )
                        ],
                        x,
                        self.axis,
                        self.mode,
                    ),
                ]
                for x in (self.axis["min"] + width * i / 288 for i in range(289))
            ]
        profiles = []
        for current_day in timeline_days(day):
            if override is not None and override in data["profiles"]:
                profile_id = override
            else:
                profile_id = resolve_day(
                    data,
                    current_day,
                    partial(self._matches_condition, day=current_day),
                ).profile_id
            profiles.append(self.resolved_profile(profile_id))
        timeline = build_timeline(profiles)
        return [
            [float(minute), interpolate(timeline, float(minute), self.mode)]
            for minute in range(0, MINUTES_PER_DAY + 1, step_minutes)
        ]

    # ------------------------------------------------------------------
    # Writing

    def target_value(self) -> float | None:
        """Return the current value of the target entity (if any)."""
        state = self.hass.states.get(self.target) if self.target else None
        return read_target(state, self.options)

    def target_available(self) -> bool:
        """Return whether the target can be written."""
        state = self.hass.states.get(self.target) if self.target else None
        return state is not None and state.state not in (STATE_UNAVAILABLE, STATE_UNKNOWN)

    async def async_update(self, force: bool = False) -> None:
        """Recompute the setpoint and write it if needed.

        ``force`` is used for immediate updates (start, save, mode changes,
        button). They ignore the write threshold but still skip writing a value
        that the target already has.
        """
        if self._stopped:
            return
        now = dt_util.now()
        await self._async_expire_override(now)
        self._log_anchor_sources()
        if self._stopped:
            return
        now = dt_util.now()
        computed = self._compute(now)
        previous = self._previous_update
        axis = self.axis
        coordinate = (
            input_value(self.hass, now, axis, normalize=False)
            if axis["source"] == "sensor" and axis["wrap"]
            else computed.input_x
        )
        self._previous_update = (
            (now, computed.profile_id, coordinate)
            if self.enabled and computed.value is not None and coordinate is not None
            else None
        )
        if (
            previous is not None
            and self._previous_update is not None
            and self.offset
            and self._crossed_offset_reset(previous, self._previous_update)
        ):
            self.data["offset"] = 0.0
            await self._async_persist()
            if self._stopped:
                return
            computed = self.current or computed
            force = True
        self._report_anchor_errors(computed.errors or [])
        adjusted = self.adjusted_value(computed.value)
        if adjusted is not None:
            await self._async_write(adjusted, force)
        self._notify()

    def _offset_reset_coordinates(self, profile_id: str, collection: str) -> list[float]:
        points = self.data["profiles"][profile_id][collection]
        if not any(point.get("reset_offset") is True for point in points):
            return []
        try:
            resolved = self.resolved_profile(profile_id, sort_result=False)
        except ScheduleValidationError:
            return []
        return [
            x
            for point, (x, _) in zip(points, resolved, strict=True)
            if point.get("reset_offset") is True
        ]

    def _crossed_offset_reset(
        self, previous: tuple[datetime, str, float], current: tuple[datetime, str, float]
    ) -> bool:
        before, previous_profile, start = previous
        now, profile, end = current
        axis = self.axis
        source = axis["source"]
        if source == "time_of_day":
            day = before.date()
            while day <= now.date():
                profile_id = (
                    profile if day == now.date() else self.day_profile(day, before).profile_id
                )
                if any(
                    before.timestamp() < local_datetime(day, x).timestamp() <= now.timestamp()
                    for x in self._offset_reset_coordinates(profile_id, "points")
                ):
                    return True
                day += timedelta(days=1)
            return False

        resets = self._offset_reset_coordinates(profile, "curve")
        width = axis["max"] - axis["min"]
        if profile != previous_profile:
            if source == "sensor" and axis["wrap"]:
                end = axis["min"] + (end - axis["min"]) % width
            return end in resets
        if source == "sensor":
            if not axis["wrap"]:
                return any(start < x <= end or end <= x < start for x in resets)
            direction = 1 if end >= start else -1
            distance = abs(end - start)
            return any(((x - start) * direction % width or width) <= distance for x in resets)

        # Calendar inputs advance through the end of their cycle into the next.
        if source == "day_of_week":
            cycles = ((now.date() - before.date()).days + before.weekday()) // 7
        else:
            cycles = now.year - before.year
        end += cycles * width
        return any(start < x <= end or start < x + width <= end for x in resets)

    def _log_anchor_sources(self) -> None:
        """Warn once per malformed value while retaining fallback geometry."""
        source = self.axis["source"]
        if source not in ("time_of_day", "day_of_week"):
            self._anchor_warnings.clear()
            return
        warnings: dict[str, str] = {}
        for profile in self.data["profiles"].values():
            points = profile["points" if source == "time_of_day" else "curve"]
            for point in points:
                anchor = point.get("anchor")
                if not anchor:
                    continue
                entity = anchor["entity_id"]
                try:
                    source_coordinate(self.hass.states.get(entity), source, 0)
                except ValueError as err:
                    message = str(err)
                    if (
                        self._anchor_warnings.get(entity) != message
                        and warnings.get(entity) != message
                    ):
                        _LOGGER.warning(
                            "Anchor source %s: %s; using saved positions", entity, message
                        )
                    warnings[entity] = message
        self._anchor_warnings = warnings

    def _report_anchor_errors(self, errors: list[ValidationIssue]) -> None:
        """Maintain one automatically clearing Repair for invalid live geometry."""
        issue_id = f"anchors_{self.entry.entry_id}"
        detail = str([issue.as_dict() for issue in errors]) if errors else None
        if detail == self._anchor_failure:
            return
        self._anchor_failure = detail
        if detail is None:
            ir.async_delete_issue(self.hass, "curve_scheduler", issue_id)
            return
        _LOGGER.error("Curve %s unavailable: %s", self.entry.title, detail)
        ir.async_create_issue(
            self.hass,
            "curve_scheduler",
            issue_id,
            config_entry_id=self.entry.entry_id,
            is_fixable=False,
            severity=ir.IssueSeverity.WARNING,
            translation_key="anchor_collision",
            translation_placeholders={"name": self.entry.title, "detail": detail},
        )

    @property
    def offset(self) -> float:
        """Return the persisted additive adjustment shared by every plan."""
        return float(self.data.get("offset", 0.0))

    def adjusted_value(self, value: float | None) -> float | None:
        """Apply adjustment before final output limits and rounding."""
        if value is None:
            return None
        profile_id = self.current.profile_id if self.current else None
        profile = self.data.get("profiles", {}).get(profile_id, {})
        offset = self.offset if profile.get("apply_offset", True) else 0.0
        return clamp(
            round_to_step(clamp(value + offset, self.minimum, self.maximum), self.step),
            self.minimum,
            self.maximum,
        )

    async def async_clear_offset(self) -> None:
        """Persist a zero adjustment and apply the current curve value."""
        self.data["offset"] = 0.0
        await self._async_persist()
        await self.async_update(force=True)

    async def _async_write(self, value: float, force: bool) -> None:
        if not self.target_enabled or not self.target:
            return
        if not self.target_available():
            if not self._unavailable_warned:
                _LOGGER.warning(
                    "Target %s is unavailable, setpoint %s not written", self.target, value
                )
                self._unavailable_warned = True
            return
        self._unavailable_warned = False
        state = self.hass.states.get(self.target)
        assert state is not None
        service, data, value = target_command(state, self.options, value)
        current = self.target_value()
        if current is not None:
            difference = abs(current - value)
            if difference < 1e-9:
                return
            if not force and self.threshold > 0 and difference < self.threshold:
                return
        domain = self.target.split(".", 1)[0]
        context = Context()
        self._write_contexts.append(context.id)
        try:
            await self.hass.services.async_call(
                domain,
                service,
                {ATTR_ENTITY_ID: self.target, **data},
                blocking=True,
                context=context,
            )
        except (HomeAssistantError, ValueError) as err:
            _LOGGER.error("Writing %s to %s failed: %s", value, self.target, err)
            return
        self.last_written = value
        _LOGGER.debug("Wrote %s to %s", value, self.target)

    # ------------------------------------------------------------------
    # Changes

    async def _async_persist(self) -> None:
        await self.store.async_save(self.data)

    async def async_save_schedule(self, schedule: Any, revision: int | None) -> int:
        """Validate and store new schedule data from the editor."""
        async with self._save_lock:
            return await self._async_save_schedule(schedule, revision)

    async def _async_save_schedule(self, schedule: Any, revision: int | None) -> int:
        if revision is not None and revision != self.revision:
            raise RevisionConflictError(self.revision)
        issues = validate_update(self.data, schedule, self.minimum, self.maximum, self.axis)
        if issues:
            raise ScheduleValidationError(issues)
        normalized = normalize_schedule(schedule)
        if "profile_order" in self.data and "profile_order" not in normalized:
            order = dict.fromkeys([*self.data["profile_order"], *normalized["profiles"]])
            normalized["profile_order"] = [key for key in order if key in normalized["profiles"]]
        self._migrate_activations(normalized)
        await self._async_prepare_conditions(normalized, track=True)
        self.data.update(normalized)
        self._sync_activation_sources()
        self.data["revision"] = self.revision + 1
        override = self.data.get("override")
        if override and override.get("profile") not in self.data["profiles"]:
            self.data["override"] = None
            self._schedule_override_expiry()
        await self._async_persist()
        await self.async_update(force=True)
        return self.revision

    async def async_set_enabled(self, enabled: bool) -> None:
        """Enable or disable writing."""
        self.data["enabled"] = enabled
        await self._async_persist()
        await self.async_update(force=True)

    async def async_set_override(self, profile_id: str, until: datetime | None) -> None:
        """Activate a manual profile override."""
        if profile_id not in self.data["profiles"]:
            raise ScheduleValidationError(
                [ValidationIssue("unknown_profile", "profile", {"profile": profile_id})]
            )
        if until is not None and until <= dt_util.now():
            raise ScheduleValidationError([ValidationIssue("until_in_past", "until")])
        self.data["override"] = {
            "profile": profile_id,
            "until": dt_util.as_local(until).isoformat() if until else None,
        }
        self._schedule_override_expiry()
        await self._async_persist()
        await self.async_update(force=True)

    async def async_clear_override(self) -> None:
        """Return to automatic mode."""
        self.data["override"] = None
        self._schedule_override_expiry()
        await self._async_persist()
        await self.async_update(force=True)

    def find_profile(self, value: str) -> str | None:
        """Find a profile by id or (case-insensitive) name."""
        if value in self.data["profiles"]:
            return value
        wanted = value.strip().casefold()
        for profile_id, profile in self.data["profiles"].items():
            if profile["name"].casefold() == wanted:
                return str(profile_id)
        return None

    async def async_add_exception(
        self, start: date, end: date, profile_id: str, note: str = ""
    ) -> str:
        """Add a date range exception and return its id."""
        exception_id = new_exception_id()
        exceptions = [*self.data["exceptions"]]
        exceptions.append(
            {
                "id": exception_id,
                "from": start.isoformat(),
                "to": end.isoformat(),
                "profile": profile_id,
                "note": note,
            }
        )
        await self.async_save_schedule({**self.schedule_dict(), "exceptions": exceptions}, None)
        return exception_id

    async def async_remove_exception(
        self, exception_id: str | None = None, day: date | None = None
    ) -> int:
        """Remove exceptions by id or covering a date; return the count."""
        iso = day.isoformat() if day else None
        remaining = [
            exception
            for exception in self.data["exceptions"]
            if not (
                (exception_id and exception["id"] == exception_id)
                or (iso and exception["from"] <= iso <= exception["to"])
            )
        ]
        removed = len(self.data["exceptions"]) - len(remaining)
        if removed:
            await self.async_save_schedule({**self.schedule_dict(), "exceptions": remaining}, None)
        return removed

    async def _async_cleanup_exceptions(self, today: date) -> None:
        if not self.data.get("auto_cleanup"):
            return
        iso = today.isoformat()
        remaining = [e for e in self.data["exceptions"] if e["to"] >= iso]
        if len(remaining) != len(self.data["exceptions"]):
            self.data["exceptions"] = remaining
            self.data["revision"] = self.revision + 1
            await self._async_persist()

    async def _async_expire_override(self, now: datetime) -> None:
        override = self.data.get("override")
        if override and override.get("until") and self.active_override(now) is None:
            self.data["override"] = None
            self._schedule_override_expiry()
            await self._async_persist()

    def _schedule_override_expiry(self) -> None:
        if self._override_unsub:
            self._override_unsub()
            self._override_unsub = None
        override = self.data.get("override")
        until = (
            dt_util.parse_datetime(override["until"])
            if override and override.get("until")
            else None
        )
        if until is None or self._stopped:
            return

        async def _expired(_now: datetime) -> None:
            self._override_unsub = None
            await self.async_update(force=True)

        self._override_unsub = async_track_point_in_time(self.hass, _expired, until)

    # ------------------------------------------------------------------
    # Serialization for the websocket API

    def resolved_profiles(self) -> dict[str, Any]:
        """Serialize resolved geometry for display without changing saved plans."""
        result: dict[str, Any] = {}
        for profile_id in self.data["profiles"]:
            try:
                result[profile_id] = {
                    "points": self.resolved_profile(profile_id),
                    "point_positions": self.resolved_profile(profile_id, sort_result=False),
                    "errors": [],
                }
            except ScheduleValidationError as err:
                result[profile_id] = {
                    "points": None,
                    "errors": [issue.as_dict() for issue in err.issues],
                }
        return result

    def state_dict(self) -> dict[str, Any]:
        """Return the live state for the card."""
        now = dt_util.now()
        current = self.current or self.compute_at(now)
        in_one_hour = self.compute_at(now + timedelta(hours=1))
        profiles = self.timeline_profiles(now, self._active_profile)
        return {
            "resolved_profiles": self.resolved_profiles(),
            "now": now.isoformat(),
            "enabled": self.enabled,
            "override": copy.deepcopy(self.data.get("override")),
            "value": current.value,
            "raw_value": current.raw,
            "offset": self.offset,
            "curve_value": self.adjusted_value(current.value),
            "input_value": current.input_x,
            "input_available": current.input_x is not None,
            "curve_available": current.value is not None,
            "curve_errors": [issue.as_dict() for issue in current.errors or []],
            "profile_id": current.profile_id,
            "reason": current.reason,
            "next_point": (
                {
                    "time": current.next_point_time.isoformat(),
                    "hhmm": format_time(
                        current.next_point_time.hour * 60 + current.next_point_time.minute
                    ),
                    "value": current.next_point_value,
                }
                if current.next_point_time
                else None
            ),
            "value_in_1h": in_one_hour.value,
            "target_available": self.target_available(),
            "target_value": self.target_value(),
            "timeline": [
                {"date": day.isoformat(), "profile_id": dp.profile_id, "reason": dp.reason}
                for day, dp in profiles
            ],
        }

    def as_dict(self) -> dict[str, Any]:
        """Return everything the card needs."""
        return {
            "entry_id": self.entry.entry_id,
            "title": self.entry.title,
            "config": self.config_dict(),
            "schedule": self.schedule_dict(),
            "revision": self.revision,
            "state": self.state_dict(),
        }
