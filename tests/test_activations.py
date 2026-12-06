"""Ordered plan activation, persistence, migration and validation regressions."""

from copy import deepcopy
from datetime import date, timedelta
from unittest.mock import patch

from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util
import pytest
from pytest_homeassistant.common import async_fire_time_changed

from custom_components.curve_scheduler.model import (
    normalize_schedule,
    profile_usages,
    resolve_day,
    validate_schedule,
)

from .conftest import make_entry, setup_entry
from .schedules import example_schedule
from .test_axis import numeric_entry


def test_first_match_exceptions_and_fallback() -> None:
    data = example_schedule()
    day = date(2026, 11, 26)
    data["activations"] = [
        {"type": "weekday", "days": ["thu"], "profile": "workday"},
        {"type": "holiday", "source": "calendar.holidays", "profile": "day_off"},
    ]

    def holiday(day, source):
        return source == "calendar.holidays"

    assert resolve_day(data, day, holiday).profile_id == "workday"
    data["activations"].reverse()
    assert resolve_day(data, day, holiday).profile_id == "day_off"
    assert normalize_schedule(data)["activations"] == data["activations"]
    assert "activations.0.profile" in profile_usages(data, "day_off")
    data["exceptions"] = [{"from": day.isoformat(), "to": day.isoformat(), "profile": "workday"}]
    assert resolve_day(data, day, holiday).reason == "exception"
    data["exceptions"] = []
    data["activations"] = []
    assert resolve_day(data, day, holiday).profile_id == "workday"


@pytest.mark.parametrize(
    "entries",
    [
        None,
        {},
        [None],
        [{"type": "unknown"}],
        [{"type": "weekday", "day": "bad", "profile": "workday"}],
        [{"type": "holiday", "source": "sensor.bad", "profile": "workday"}],
        [{"type": "weekday", "day": "mon", "profile": "missing"}],
        [{"profile": "workday", "conditions": []}],
        [{"profile": "workday", "conditions": ["bad"]}],
        [{"profile": "workday", "conditions": [{"condition": "state"}], "delay": -1}],
        [{"profile": "workday", "conditions": [{"condition": "state"}], "delay": True}],
    ],
)
def test_invalid_activations(entries) -> None:
    data = example_schedule()
    data["activations"] = entries
    assert validate_schedule(data, 20, 70)


async def test_numeric_plans_activate_override_and_survive_reload(hass: HomeAssistant) -> None:
    entry = await numeric_entry(hass)
    runtime = entry.runtime_data
    data = runtime.schedule_dict()
    data["profiles"]["workday"]["curve"] = [{"x": 0, "v": 30}]
    data["profiles"]["day_off"]["curve"] = [{"x": 0, "v": 60}]
    day = dt_util.now().date()
    data["activations"] = [
        {"type": "holiday", "source": "binary_sensor.workday", "profile": "day_off"},
        {
            "type": "weekday",
            "days": [("mon", "tue", "wed", "thu", "fri", "sat", "sun")[day.weekday()]],
            "profile": "workday",
        },
    ]
    hass.states.async_set("binary_sensor.workday", "off")
    await runtime.async_save_schedule(data, runtime.revision)
    assert runtime.current.value == 60
    assert runtime.current.reason == "holiday"
    assert hass.states.get("sensor.zirkulation_profile").state == "Day off"
    hass.states.async_set("binary_sensor.workday", "on")
    await hass.async_block_till_done()
    assert runtime.current.value == 30
    await runtime.async_set_override("day_off", None)
    assert runtime.current.value == 60
    await runtime.async_clear_override()
    await runtime.async_add_exception(day, day, "day_off")
    assert runtime.current.reason == "exception"
    assert runtime.preview(day, None, 5)[0] == [-20, 60]
    await hass.config_entries.async_reload(entry.entry_id)
    assert entry.runtime_data.current.value == 60
    assert entry.runtime_data.data["activations"] == data["activations"]
    reloaded = entry.runtime_data
    await hass.config_entries.async_unload(entry.entry_id)
    assert reloaded._activation_unsub is None


async def test_legacy_schedule_migrates_without_changing_holiday_priority(
    hass: HomeAssistant,
) -> None:
    from custom_components.curve_scheduler.store import ScheduleStore

    legacy = example_schedule()
    legacy["curve"] = [{"x": 0, "v": 42}]
    with patch.object(ScheduleStore, "async_load", return_value=deepcopy(legacy)):
        entry = await setup_entry(
            hass,
            make_entry(
                "",
                axis_source="sensor",
                input_entity="sensor.input",
                holiday_source="calendar.holidays",
            ),
        )
    data = entry.runtime_data.data
    assert data["activations"][0] == {
        "type": "holiday",
        "source": "calendar.holidays",
        "profile": "day_off",
    }
    assert data["profiles"]["workday"]["curve"] == legacy["curve"]
    assert data["profiles"]["day_off"]["curve"] == legacy["curve"]
    data["profiles"]["day_off"]["curve"][0]["v"] = 50
    assert data["profiles"]["workday"]["curve"][0]["v"] == 42


def test_multiple_weekdays_validation_matching_and_migration() -> None:
    from custom_components.curve_scheduler.store import migrate_data

    data = example_schedule()
    data["activations"] = [{"type": "weekday", "days": ["mon", "wed", "fri"], "profile": "day_off"}]
    assert validate_schedule(data, 20, 70) == []
    for day, expected in [
        (23, "day_off"),
        (24, "workday"),
        (25, "day_off"),
        (27, "day_off"),
        (28, "workday"),
    ]:
        assert resolve_day(data, date(2026, 11, day), lambda *_: False).profile_id == expected
    for invalid in [[], ["bad"], ["mon", "mon"], "mon", None, [{}]]:
        data["activations"][0]["days"] = invalid
        assert validate_schedule(data, 20, 70)
    data["activations"] = [{"type": "weekday", "day": "thu", "profile": "day_off"}]
    migrate_data(data)
    assert data["activations"][0] == {"type": "weekday", "days": ["thu"], "profile": "day_off"}
    assert migrate_data(data) == data


def test_selected_fallback_is_validated_persisted_and_protected() -> None:
    data = example_schedule()
    data["activations"] = []
    data["fallback_profile"] = "day_off"
    assert resolve_day(data, date(2026, 11, 27), lambda *_: False).profile_id == "day_off"
    assert normalize_schedule(data)["fallback_profile"] == "day_off"
    assert "fallback_profile" in profile_usages(data, "day_off")
    data["fallback_profile"] = "missing"
    assert any(issue.path == "fallback_profile" for issue in validate_schedule(data, 20, 70))


async def test_configured_fallback_survives_reload(hass: HomeAssistant) -> None:
    entry = await numeric_entry(hass)
    runtime = entry.runtime_data
    schedule = runtime.schedule_dict()
    schedule["activations"] = []
    schedule["fallback_profile"] = "day_off"
    schedule["profile_order"] = ["day_off", "workday"]
    await runtime.async_save_schedule(schedule, runtime.revision)
    assert runtime.current.profile_id == "day_off"
    assert runtime.current.reason == "fallback"
    await hass.config_entries.async_reload(entry.entry_id)
    assert entry.runtime_data.data["fallback_profile"] == "day_off"
    assert entry.runtime_data.schedule_dict()["profile_order"] == ["day_off", "workday"]
    assert entry.runtime_data.current.profile_id == "day_off"


@pytest.mark.parametrize(
    "priority_condition",
    [
        {"condition": "state", "entity_id": "input_boolean.priority", "state": "on"},
        {
            "condition": "template",
            "value_template": "{{ is_state('input_boolean.priority', 'on') }}",
        },
    ],
)
async def test_implicit_and_and_delay_recheck_after_preemption(
    hass: HomeAssistant, freezer: FrozenDateTimeFactory, priority_condition: dict[str, str]
) -> None:
    freezer.move_to("2026-11-26T14:00:00+00:00")
    entry = await numeric_entry(hass)
    runtime = entry.runtime_data
    data = runtime.schedule_dict()
    data["exceptions"] = []
    data["fallback_profile"] = "workday"
    data["profiles"]["workday"]["curve"] = [{"x": 0, "v": 30}]
    data["profiles"]["day_off"]["curve"] = [{"x": 0, "v": 60}]
    data["activations"] = [
        {
            "profile": "workday",
            "conditions": [priority_condition],
        },
        {
            "profile": "day_off",
            "delay": 10,
            "conditions": [
                {"condition": "state", "entity_id": "input_boolean.ready", "state": "on"},
                {"condition": "state", "entity_id": "input_boolean.allowed", "state": "on"},
                {"condition": "curve_scheduler_weekday", "days": ["mon"], "enabled": False},
            ],
        },
    ]

    async def set_state(entity: str, state: str) -> None:
        hass.states.async_set(f"input_boolean.{entity}", state)
        await hass.async_block_till_done()

    async def advance(seconds: int) -> None:
        freezer.tick(timedelta(seconds=seconds))
        async_fire_time_changed(hass)
        await hass.async_block_till_done()

    await runtime.async_save_schedule(data, runtime.revision)
    await set_state("ready", "on")
    await advance(10)
    assert runtime.current.value == 30
    await set_state("allowed", "on")
    await advance(5)
    assert runtime.current.value == 30
    await set_state("priority", "on")
    await set_state("priority", "off")
    await advance(5)
    assert runtime.current.value == 30

    # Lose the match as the timer expires, before its update runs.
    freezer.tick(timedelta(seconds=5))
    hass.states.async_set("input_boolean.allowed", "off")
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert runtime.current.value == 30
    await set_state("allowed", "on")
    await advance(9)
    assert runtime.current.value == 30
    await advance(1)
    assert runtime.current.value == 60


async def test_short_time_window_supersedes_delay_between_ticks(
    hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    await hass.config.async_set_time_zone("UTC")
    freezer.move_to("2026-11-26T14:00:00+00:00")
    entry = await numeric_entry(hass)
    runtime = entry.runtime_data
    data = runtime.schedule_dict()
    data["exceptions"] = []
    data["fallback_profile"] = "workday"
    data["activations"] = [
        {
            "profile": "workday",
            "conditions": [{"condition": "time", "after": "14:00:03", "before": "14:00:06"}],
        },
        {
            "profile": "day_off",
            "delay": 10,
            "conditions": [
                {"condition": "state", "entity_id": "input_boolean.ready", "state": "on"},
            ],
        },
    ]
    hass.states.async_set("input_boolean.ready", "on")
    await runtime.async_save_schedule(data, runtime.revision)
    for seconds, reason, profile in [
        (4, "condition", "workday"),
        (7, "condition", "workday"),
        (10, "condition", "workday"),
        (17, "condition", "day_off"),
    ]:
        freezer.move_to(f"2026-11-26T14:00:{seconds:02d}+00:00")
        async_fire_time_changed(hass)
        await hass.async_block_till_done()
        assert runtime.current.profile_id == profile
        assert runtime.current.reason == reason


async def test_daily_delay_holds_target_and_entire_graph(
    hass: HomeAssistant, berlin: None, freezer: FrozenDateTimeFactory
) -> None:
    from homeassistant.setup import async_setup_component

    from .conftest import TARGET

    assert await async_setup_component(
        hass,
        "input_number",
        {"input_number": {"zirkulation_soll": {"min": 0, "max": 70, "step": 0.5, "initial": 30}}},
    )
    await hass.async_block_till_done()
    freezer.move_to("2026-11-26T12:00:00+01:00")
    entry = await setup_entry(hass, make_entry(min_value=0))
    runtime = entry.runtime_data
    data = runtime.schedule_dict()
    data["exceptions"] = []
    data["fallback_profile"] = "workday"
    data["profiles"]["workday"]["points"] = [{"t": "00:00", "v": 30}]
    data["profiles"]["day_off"]["points"] = [{"t": "00:00", "v": 5}]
    data["activations"] = [
        {
            "profile": "day_off",
            "delay": 15,
            "conditions": [
                {"condition": "state", "entity_id": "binary_sensor.delay", "state": "on"}
            ],
        }
    ]
    hass.states.async_set("binary_sensor.delay", "off")
    await runtime.async_save_schedule(data, runtime.revision)
    assert float(hass.states.get(TARGET).state) == 30
    hass.states.async_set("binary_sensor.delay", "on")
    await hass.async_block_till_done()
    for seconds in (0, 14, 15):
        freezer.move_to(f"2026-11-26T12:00:{seconds:02d}+01:00")
        async_fire_time_changed(hass)
        await hass.async_block_till_done()
        expected = 30 if seconds < 15 else 5
        assert runtime.current.value == expected
        assert float(hass.states.get(TARGET).state) == expected
        assert {day["profile_id"] for day in runtime.state_dict()["timeline"]} == {
            "workday" if seconds < 15 else "day_off"
        }
