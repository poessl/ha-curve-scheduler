"""Runtime of one Curve Scheduler instance: computing and writing the setpoint."""

from __future__ import annotations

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
from homeassistant.helpers.event import (
    TrackTemplate,
    TrackTemplateResult,
    async_track_point_in_time,
    async_track_point_in_utc_time,
    async_track_state_change_event,
    async_track_template_result,
    async_track_time_change,
)
from homeassistant.helpers.start import async_at_started
from homeassistant.util import dt as dt_util

from .anchors import resolve_positions, source_coordinate
from .axis import axis_config, default_curve, evaluate_curve, input_value
from .cadence import next_tick, tick_settings
from .conditions import ScheduleCondition, async_compile_schedule_condition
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
from .holidays import HolidayProvider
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
        self.holidays = HolidayProvider(hass, self.holiday_source)
        self.activation_holidays: dict[str, HolidayProvider] = {}
        self._activation_unsub: CALLBACK_TYPE | None = None
        self._condition_unsubs: list[CALLBACK_TYPE] = []
        self._conditions: dict[int, ScheduleCondition] = {}
        self._condition_entities: set[str] = set()
        self._active_profile: DayProfile | None = None
        self._live_timeline: dict[date, DayProfile] = {}
        self._pending_activation: tuple[int, datetime] | None = None
        self._delay_unsub: CALLBACK_TYPE | None = None
        self.current: ComputedValue | None = None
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
    def holiday_source(self) -> str | None:
        """Return the holiday source entity id."""
        return self.options.get(CONF_HOLIDAY_SOURCE) or None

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
            "holiday_source": self.holiday_source,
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
        if "activations" not in self.data:
            self.data["activations"] = [
                {"type": "weekday", "days": [day], "profile": profile}
                for day, profile in self.data["week"].items()
            ]
            if self.holiday_source:
                self.data["activations"].insert(
                    0,
                    {
                        "type": "holiday",
                        "source": self.holiday_source,
                        "profile": self.data["holiday_profile"],
                    },
                )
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
        await self._async_prepare_conditions(self.data)
        self._sync_activation_sources()
        issues = validate_schedule(self.data, -math.inf, math.inf, self.axis)
        if issues:
            _LOGGER.warning(
                "Stored schedule for %s has problems: %s",
                self.entry.title,
                ", ".join(f"{i.path}: {i.code}" for i in issues),
            )

    async def _async_prepare_conditions(self, data: dict[str, Any]) -> None:
        compiled: dict[int, ScheduleCondition] = {}
        entities: set[str] = set()
        try:
            for index, activation in enumerate(data.get("activations", [])):
                if "conditions" in activation or activation.get("type") == "condition":
                    field = "conditions" if "conditions" in activation else "condition"
                    config = (
                        {"condition": "and", "conditions": activation["conditions"]}
                        if field == "conditions"
                        else activation["condition"]
                    )
                    checker, dependencies = await async_compile_schedule_condition(
                        self.hass, config
                    )
                    compiled[index] = checker
                    entities.update(dependencies)
        except Exception as err:
            for checker in compiled.values():
                checker.async_unload()
            raise ScheduleValidationError(
                [
                    ValidationIssue(
                        "invalid_condition", f"activations.{index}.{field}", {"detail": str(err)}
                    )
                ]
            ) from err
        for checker in self._conditions.values():
            checker.async_unload()
        self._conditions = compiled
        self._condition_entities = entities

    def _matches_condition(self, index: int, day: date | None = None) -> bool:
        checker = self._conditions.get(index)
        try:
            return checker is not None and checker.matches(
                day or dt_util.now().date(), self._is_holiday
            )
        except HomeAssistantError:
            return False

    def _activation_holiday_sources(self) -> set[str]:
        sources = {
            a["source"]
            for a in self.data.get("activations", [])
            if a.get("type") == "holiday" and "conditions" not in a
        }
        sources.update(
            rule["source"]
            for compiled in self._conditions.values()
            for rule in compiled.date_rules.values()
            if rule["condition"] == "curve_scheduler_holiday"
        )
        return sources

    def _sync_activation_sources(self) -> None:
        sources = self._activation_holiday_sources()
        self.activation_holidays = {
            source: self.activation_holidays.get(source) or HolidayProvider(self.hass, source)
            for source in sources
        }
        if self._activation_unsub:
            self._activation_unsub()
        sources |= self._condition_entities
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
                self.hass, list(sources), self._async_holiday_source_changed
            )
            if sources
            else None
        )
        self._clear_condition_listeners()
        clock_times = {
            cutoff for compiled in self._conditions.values() for cutoff in compiled.clock_times
        }
        if any(activation.get("delay") for activation in self.data.get("activations", [])):
            clock_times.add(time())
        self._condition_unsubs.extend(
            async_track_time_change(
                self.hass,
                self._async_condition_time_changed,
                hour=cutoff.hour,
                minute=cutoff.minute,
                second=cutoff.second,
            )
            for cutoff in sorted(clock_times)
        )
        templates = {
            template for compiled in self._conditions.values() for template in compiled.templates
        }
        if templates:
            tracker = async_track_template_result(
                self.hass,
                [TrackTemplate(template, None) for template in templates],
                self._async_condition_template_changed,
            )
            self._condition_unsubs.append(tracker.async_remove)

    def _clear_condition_listeners(self) -> None:
        for unsub in self._condition_unsubs:
            unsub()
        self._condition_unsubs.clear()

    async def _async_condition_time_changed(self, _now: datetime) -> None:
        await self.async_update(force=True)

    @callback
    def _async_condition_template_changed(
        self, _event: Event[EventStateChangedData] | None, _results: list[TrackTemplateResult]
    ) -> None:
        self.hass.async_create_task(self.async_update(force=True))

    def _is_holiday(self, day: date, source: str | None = None) -> bool:
        provider = self.activation_holidays.get(source) if source else self.holidays
        return provider.is_holiday(day) if provider else False

    async def async_start(self) -> None:
        """Set up listeners and timers."""
        now = dt_util.now()
        self._last_day = now.date()
        if self.target:
            self._unsubs.append(
                async_track_state_change_event(self.hass, [self.target], self._async_target_changed)
            )
        if self.holiday_source and "activations" not in self.data:
            self._unsubs.append(
                async_track_state_change_event(
                    self.hass, [self.holiday_source], self._async_holiday_source_changed
                )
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
        self._cancel_activation_delay()
        if self._tick_unsub:
            self._tick_unsub()
            self._tick_unsub = None
        for checker in self._conditions.values():
            checker.async_unload()
        self._conditions.clear()
        if self._activation_unsub:
            self._activation_unsub()
            self._activation_unsub = None
        self._clear_condition_listeners()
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
    def _async_holiday_source_changed(self, event: Event[EventStateChangedData]) -> None:
        source = event.data["entity_id"]
        if self.holidays.entity_id == source:
            self.holidays.clear()
        if (provider := self.activation_holidays.get(source)) is not None:
            provider.clear()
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
        return resolve_day(
            self.data, day, self._is_holiday, lambda index: self._matches_condition(index, day)
        )

    def timeline_profiles(
        self, at: datetime, selected: DayProfile | None = None
    ) -> list[tuple[date, DayProfile]]:
        """Return the profiles of the five timeline days around ``at``."""
        local = dt_util.as_local(at)
        today = local.date()
        if selected is not None and self._pending_activation is not None:
            # Neighboring days contribute to today's interpolation and live graph.
            # Keep their committed plans until the pending activation takes effect.
            return [
                (
                    day,
                    previous
                    if (previous := self._live_timeline.get(day))
                    and previous.profile_id in self.data["profiles"]
                    else selected,
                )
                for day in timeline_days(today)
            ]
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
        self._active_profile = self._select_live_profile(dt_util.as_local(now))
        if self._pending_activation is None:
            self._live_timeline = dict(self.timeline_profiles(now, self._active_profile))
        self.current = self.compute_at(now, self._active_profile)
        return self.current

    def _cancel_activation_delay(self) -> None:
        self._pending_activation = None
        if self._delay_unsub:
            self._delay_unsub()
            self._delay_unsub = None

    def _select_live_profile(self, now: datetime) -> DayProfile:
        selected = self.day_profile(now.date(), now)
        index = selected.activation_index
        active = self._active_profile
        if index is None or (active and active.activation_index == index):
            self._cancel_activation_delay()
            return selected
        delay = self.data["activations"][index].get("delay", 0)
        if not delay:
            self._cancel_activation_delay()
            return selected

        utc_now = dt_util.as_utc(now)
        if self._pending_activation and self._pending_activation[0] == index:
            if utc_now >= self._pending_activation[1]:
                self._cancel_activation_delay()
                return selected
        else:
            self._cancel_activation_delay()
            deadline = utc_now + timedelta(seconds=delay)
            self._pending_activation = (index, deadline)
            self._delay_unsub = async_track_point_in_utc_time(
                self.hass, self._async_activation_delay_elapsed, deadline
            )
        if active and active.profile_id in self.data["profiles"]:
            return active
        return DayProfile(self.data["fallback_profile"], "fallback")

    @callback
    def _async_activation_delay_elapsed(self, deadline: datetime) -> None:
        if not self._pending_activation or self._pending_activation[1] != deadline:
            return
        self._delay_unsub = None
        self.hass.async_create_task(self.async_update(force=True))

    async def async_preview(
        self, day: date, schedule: dict[str, Any] | None, step_minutes: int
    ) -> list[list[float]]:
        """Evaluate unsaved conditions without replacing live runtime checkers."""
        async with self._preview_context(schedule, day, day) as preview:
            return preview.preview(day, None, step_minutes)

    async def async_calendar(
        self, start: date, end: date, schedule: dict[str, Any] | None
    ) -> list[dict[str, str]]:
        """Resolve automatic plans with the same evaluator as live scheduling."""
        async with self._preview_context(schedule, start, end) as preview:
            result = []
            for offset in range((end - start).days + 1):
                day = start + timedelta(days=offset)
                selected = resolve_day(
                    preview.data,
                    day,
                    preview._is_holiday,
                    partial(preview._matches_condition, day=day),
                )
                result.append(
                    {
                        "date": day.isoformat(),
                        "profile_id": selected.profile_id,
                        "reason": selected.reason,
                    }
                )
            return result

    @asynccontextmanager
    async def _preview_context(
        self, schedule: dict[str, Any] | None, start: date, end: date
    ) -> AsyncIterator[CurveSchedulerRuntime]:
        """Prepare isolated conditions and date sources for both preview views."""
        preview = copy.copy(self)
        preview.data = {**self.data, **(schedule or {})}
        preview._conditions = {}
        preview._condition_entities = set()
        try:
            await preview._async_prepare_conditions(preview.data)
            preview.activation_holidays = {
                source: HolidayProvider(self.hass, source)
                for source in preview._activation_holiday_sources()
            }
            for provider in preview.activation_holidays.values():
                await provider.async_ensure(start - timedelta(days=2), end + timedelta(days=2))
            await preview.holidays.async_ensure(start - timedelta(days=2), end + timedelta(days=2))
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
                                    self._is_holiday,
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
                    self._is_holiday,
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
        for provider in [self.holidays, *self.activation_holidays.values()]:
            if provider.is_stale(now):
                provider.clear()
            await provider.async_ensure(
                now.date() - timedelta(days=2), now.date() + timedelta(days=3)
            )
        self._log_anchor_sources()
        if self._stopped:
            return
        computed = self._compute(dt_util.now())
        self._report_anchor_errors(computed.errors or [])
        adjusted = self.adjusted_value(computed.value)
        if adjusted is not None:
            await self._async_write(adjusted, force)
        self._notify()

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
        if revision is not None and revision != self.revision:
            raise RevisionConflictError(self.revision)
        issues = validate_update(self.data, schedule, self.minimum, self.maximum, self.axis)
        if issues:
            raise ScheduleValidationError(issues)
        normalized = normalize_schedule(schedule)
        if "profile_order" in self.data and "profile_order" not in normalized:
            order = dict.fromkeys([*self.data["profile_order"], *normalized["profiles"]])
            normalized["profile_order"] = [key for key in order if key in normalized["profiles"]]
        await self._async_prepare_conditions(normalized)
        if normalized.get("activations") != self.data.get("activations"):
            self._cancel_activation_delay()
            if self._active_profile:
                active = self._active_profile
                self._active_profile = DayProfile(active.profile_id, active.reason)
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
        in_one_hour = self.compute_at(
            now + timedelta(hours=1),
            self._active_profile if self._pending_activation else None,
        )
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
