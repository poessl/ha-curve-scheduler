"""Native condition compatibility checks."""

from copy import deepcopy

from homeassistant.core import HomeAssistant

from custom_components.curve_scheduler.conditions import async_compile_condition

from .schedules import example_schedule


async def test_native_group_state_and_attribute(hass: HomeAssistant) -> None:
    config = {
        "condition": "and",
        "conditions": [
            {"condition": "state", "entity_id": "sensor.mode", "state": "home"},
            {
                "condition": "state",
                "entity_id": "climate.room",
                "attribute": "temperature",
                "state": 21,
            },
        ],
    }
    original = deepcopy(config)
    hass.states.async_set("sensor.mode", "home")
    hass.states.async_set("climate.room", "heat", {"temperature": 21})
    checker = await async_compile_condition(hass, config)
    assert checker(hass)
    hass.states.async_set("climate.room", "heat", {"temperature": 22})
    assert not checker(hass)
    assert config == original


def test_condition_activation_roundtrip_and_priority() -> None:
    from datetime import date

    from custom_components.curve_scheduler.model import (
        normalize_schedule,
        resolve_day,
        validate_schedule,
    )

    data = example_schedule()
    config = {"condition": "state", "entity_id": "sensor.mode", "state": "home"}
    data["activations"] = [
        {"type": "condition", "condition": config, "profile": "day_off"},
        {"type": "weekday", "days": ["thu"], "profile": "workday"},
    ]
    assert not validate_schedule(data, 20, 70)
    normalized = normalize_schedule(data)
    assert normalized["activations"] == data["activations"]
    normalized["activations"][0]["condition"]["state"] = "away"
    assert config["state"] == "home"
    day = date(2026, 11, 26)
    assert resolve_day(data, day, lambda _: True).profile_id == "day_off"
    assert resolve_day(data, day, lambda _: False).profile_id == "workday"


async def test_runtime_condition_live_reload_and_invalid_save(hass: HomeAssistant) -> None:
    import pytest

    from custom_components.curve_scheduler.model import ScheduleValidationError

    from .test_axis import numeric_entry

    hass.states.async_set("climate.room", "heat", {"temperature": 21})
    entry = await numeric_entry(hass)
    runtime = entry.runtime_data
    data = runtime.schedule_dict()
    data["profiles"]["workday"]["curve"] = [{"x": 0, "v": 30}]
    data["profiles"]["day_off"]["curve"] = [{"x": 0, "v": 60}]
    data["activations"] = [
        {
            "type": "condition",
            "profile": "day_off",
            "condition": {
                "condition": "state",
                "entity_id": "climate.room",
                "attribute": "temperature",
                "state": 21,
            },
        }
    ]
    await runtime.async_save_schedule(data, runtime.revision)
    assert runtime.current.value == 60
    hass.states.async_set("climate.room", "heat", {"temperature": 22})
    await hass.async_block_till_done()
    assert runtime.current.value == 30
    invalid = deepcopy(data)
    invalid["activations"][0]["condition"] = {"condition": "nonexistent"}
    with pytest.raises(ScheduleValidationError):
        await runtime.async_save_schedule(invalid, runtime.revision)
    assert runtime.data["activations"] == [
        {"profile": a["profile"], "conditions": [a["condition"]]} for a in data["activations"]
    ]
    await hass.config_entries.async_reload(entry.entry_id)
    runtime = entry.runtime_data
    hass.states.async_set("climate.room", "heat", {"temperature": 21})
    await hass.async_block_till_done()
    assert runtime.current.value == 60
    await hass.config_entries.async_unload(entry.entry_id)
    assert not runtime._conditions


async def test_offset_is_shared_persisted_and_clearable(hass: HomeAssistant) -> None:
    from .test_axis import numeric_entry

    entry = await numeric_entry(hass)
    runtime = entry.runtime_data
    runtime.data["offset"] = 3.0
    await runtime._async_persist()
    assert runtime.adjusted_value(45) == 48
    assert runtime.adjusted_value(50) == 53
    assert runtime.adjusted_value(69) == 70
    assert runtime.adjusted_value(None) is None
    await hass.config_entries.async_reload(entry.entry_id)
    runtime = entry.runtime_data
    assert runtime.offset == 3
    await runtime.async_clear_offset()
    assert runtime.offset == 0
    await hass.config_entries.async_reload(entry.entry_id)
    assert entry.runtime_data.offset == 0


async def test_unsaved_preview_conditions_do_not_replace_live_checkers(hass: HomeAssistant) -> None:
    from homeassistant.util import dt as dt_util

    from .test_axis import numeric_entry

    entry = await numeric_entry(hass)
    runtime = entry.runtime_data
    data = runtime.schedule_dict()
    data["profiles"]["workday"]["curve"] = [{"x": 0, "v": 30}]
    data["profiles"]["day_off"]["curve"] = [{"x": 0, "v": 60}]
    data["activations"] = [
        {
            "type": "condition",
            "profile": "day_off",
            "condition": {
                "condition": "state",
                "entity_id": "sensor.mode",
                "state": "home",
            },
        }
    ]
    hass.states.async_set("sensor.mode", "away")
    await runtime.async_save_schedule(data, runtime.revision)
    live = runtime._conditions[0]
    draft = deepcopy(data)
    draft["activations"][0]["condition"]["state"] = "away"
    preview = await runtime.async_preview(dt_util.now().date(), draft, 5)
    assert preview[0][1] == 60
    assert runtime.current.value == 30
    assert runtime._conditions[0] is live
    assert not live.async_check(variables={"curve_scheduler_date": dt_util.now().date()})


async def test_native_typed_attributes_and_missing_entity(hass: HomeAssistant) -> None:
    for expected in [True, False, 21, "21"]:
        hass.states.async_set("sensor.attribute", "ready", {"value": expected})
        checker = await async_compile_condition(
            hass,
            {
                "condition": "state",
                "entity_id": "sensor.attribute",
                "attribute": "value",
                "state": expected,
            },
        )
        assert checker.async_check()
        hass.states.async_set("sensor.attribute", "ready", {})
        assert not checker.async_check()
        hass.states.async_remove("sensor.attribute")
        from homeassistant.exceptions import ConditionError
        import pytest

        with pytest.raises(ConditionError):
            checker.async_check()
        checker.async_unload()


async def test_state_and_weekday_require_both_and_expose_fallback(hass: HomeAssistant) -> None:
    from datetime import date

    from custom_components.curve_scheduler.model import resolve_day

    config = {
        "condition": "and",
        "conditions": [
            {"condition": "state", "entity_id": "sensor.value", "state": "5"},
            {
                "condition": "curve_scheduler.weekday",
                "options": {"days": ["mon", "tue", "wed", "thu", "fri"]},
            },
        ],
    }
    checker = await async_compile_condition(hass, config)
    data = example_schedule()
    data["activations"] = [{"type": "condition", "profile": "workday", "condition": config}]
    friday = date(2026, 11, 27)
    hass.states.async_set("sensor.value", "4")
    assert not checker.async_check(variables={"curve_scheduler_date": friday})
    resolved = resolve_day(
        data, friday, lambda _: checker.async_check(variables={"curve_scheduler_date": friday})
    )
    assert resolved.profile_id == "workday"  # Same plan, but selected by fallback.
    assert resolved.reason == "fallback"
    hass.states.async_set("sensor.value", "5")
    assert checker.async_check(variables={"curve_scheduler_date": friday})
    assert not checker.async_check(variables={"curve_scheduler_date": date(2026, 11, 28)})
    hass.states.async_set("sensor.value", "5.0")
    assert not checker.async_check(
        variables={"curve_scheduler_date": friday}
    )  # State is exact text.
    checker.async_unload()


async def test_native_numeric_bounds_are_exclusive(hass: HomeAssistant) -> None:
    checker = await async_compile_condition(
        hass,
        {
            "condition": "numeric_state",
            "entity_id": "sensor.value",
            "above": 4,
            "below": 6,
        },
    )
    for state, expected in [("4", False), ("5", True), ("5.0", True), ("6", False)]:
        hass.states.async_set("sensor.value", state)
        assert checker.async_check() is expected
    checker.async_unload()


async def test_month_checkboxes_compose_with_native_time(hass: HomeAssistant, freezer) -> None:
    from datetime import date

    await hass.config.async_set_time_zone("Europe/Berlin")
    checker = await async_compile_condition(
        hass,
        {
            "condition": "and",
            "conditions": [
                {"condition": "curve_scheduler.month", "options": {"months": ["11", "12"]}},
                {"condition": "time", "after": "22:00:00", "before": "06:00:00"},
            ],
        },
    )
    freezer.move_to("2026-11-27T22:00:00+01:00")
    assert checker.async_check(variables={"curve_scheduler_date": date(2026, 11, 27)})
    assert not checker.async_check(variables={"curve_scheduler_date": date(2026, 10, 27)})
    freezer.move_to("2026-11-28T05:59:59+01:00")
    assert checker.async_check(variables={"curve_scheduler_date": date(2026, 11, 28)})
    freezer.move_to("2026-11-28T06:00:00+01:00")
    assert not checker.async_check(variables={"curve_scheduler_date": date(2026, 11, 28)})
    checker.async_unload()


async def test_registered_date_conditions_and_month_boundary(hass, freezer) -> None:
    from datetime import date

    from homeassistant.helpers.condition import async_get_all_descriptions
    from homeassistant.util import dt as dt_util
    from pytest_homeassistant.common import async_fire_time_changed

    from .test_axis import numeric_entry

    await hass.config.async_set_time_zone("Europe/Berlin")
    freezer.move_to("2026-12-31T23:59:58+01:00")
    entry = await numeric_entry(hass)
    runtime = entry.runtime_data
    descriptions = await async_get_all_descriptions(hass)
    for name, field in (("weekday", "days"), ("month", "months")):
        select = descriptions[f"curve_scheduler.{name}"]["fields"][field]["selector"]["select"]
        assert select["multiple"] is True
        assert select["translation_key"] == field

    schedule = runtime.schedule_dict()
    schedule["exceptions"] = []
    schedule["fallback_profile"] = "workday"
    schedule["activations"] = [
        {
            "conditions": [
                {
                    "condition": "and",
                    "conditions": [
                        {"condition": "curve_scheduler.weekday", "options": {"days": ["fri"]}},
                        {"condition": "curve_scheduler.month", "options": {"months": ["1"]}},
                    ],
                }
            ],
            "profile": "day_off",
        }
    ]
    await runtime.async_save_schedule(schedule, runtime.revision)
    assert not runtime._conditions[0].needs_polling
    assert runtime.current.profile_id == "workday"
    assert runtime.day_profile(date(2027, 1, 1), dt_util.now()).profile_id == "day_off"
    freezer.move_to("2027-01-01T00:00:01+01:00")
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert runtime.current.profile_id == "day_off"
    assert runtime.day_profile(date(2026, 12, 31), dt_util.now()).profile_id == "workday"


async def test_shared_polling_and_unload(hass, freezer) -> None:
    from unittest.mock import Mock, patch

    from homeassistant.util import dt as dt_util

    from .test_axis import numeric_entry

    freezer.move_to("2026-11-26T14:00:00+00:00")
    first = await numeric_entry(hass)
    second = await numeric_entry(hass)
    cancel = Mock()
    with patch(
        "custom_components.curve_scheduler.condition_poll.async_track_time_interval",
        return_value=cancel,
    ) as timer:
        for entry in (first, second):
            runtime = entry.runtime_data
            schedule = runtime.schedule_dict()
            schedule["fallback_profile"] = "workday"
            schedule["exceptions"] = []
            schedule["activations"] = [
                {
                    "profile": "day_off",
                    "conditions": [{"condition": "template", "value_template": "{{ false }}"}],
                }
            ]
            await runtime.async_save_schedule(schedule, runtime.revision)
        assert timer.call_count == 1
        notifications = Mock()
        second.runtime_data.async_add_listener(notifications)
        timer.call_args.args[1](dt_util.utcnow())
        await hass.async_block_till_done()
        notifications.assert_not_called()
        await hass.config_entries.async_unload(first.entry_id)
        cancel.assert_not_called()
        await hass.config_entries.async_unload(second.entry_id)
        cancel.assert_called_once_with()


async def test_native_unavailable_and_missing_entity_semantics(hass: HomeAssistant) -> None:
    state = {"condition": "state", "entity_id": "sensor.input", "state": "unavailable"}
    number = {"condition": "numeric_state", "entity_id": "sensor.input", "above": 4}
    from homeassistant.exceptions import ConditionError
    import pytest

    hass.states.async_set("sensor.input", "unavailable")
    checker = await async_compile_condition(hass, state)
    negated = await async_compile_condition(hass, {"condition": "not", "conditions": [number]})
    try:
        assert checker.async_check() is True
        assert negated.async_check() is True
        hass.states.async_remove("sensor.input")
        with pytest.raises(ConditionError):
            negated.async_check()
        hass.states.async_set("sensor.input", "5")
        assert negated.async_check() is False
    finally:
        negated.async_unload()
        checker.async_unload()


async def test_nested_holiday_and_delay_stay_ineligible_until_review(hass) -> None:
    from .test_axis import numeric_entry

    entry = await numeric_entry(hass)
    runtime = entry.runtime_data
    schedule = runtime.schedule_dict()
    schedule["exceptions"] = []
    schedule["fallback_profile"] = "workday"
    state = {"condition": "state", "entity_id": "binary_sensor.ready", "state": "on"}
    legacy_holiday = {
        "profile": "day_off",
        "conditions": [
            {
                "condition": "not",
                "conditions": [
                    {"condition": "curve_scheduler_holiday", "source": "calendar.holidays"},
                ],
            }
        ],
    }
    legacy_delay = {"profile": "day_off", "conditions": [state], "delay": 10}
    schedule["activations"] = [legacy_holiday, legacy_delay]
    hass.states.async_set("binary_sensor.ready", "on")
    await runtime.async_save_schedule(schedule, runtime.revision)
    assert runtime.current.profile_id == "workday"
    assert runtime._conditions == {}
    await hass.config_entries.async_reload(entry.entry_id)
    runtime = entry.runtime_data
    draft = runtime.schedule_dict()
    assert [rule["migration_review"] for rule in draft["activations"]] == [
        legacy_holiday,
        legacy_delay,
    ]
    assert runtime.current.profile_id == "workday"
    del draft["activations"][1]["migration_review"]
    await runtime.async_save_schedule(draft, runtime.revision)
    assert runtime.current.profile_id == "day_off"


async def test_disabled_legacy_date_condition_migrates_with_unfinished_selection(hass) -> None:
    from custom_components.curve_scheduler.conditions import migrate_activation

    from .test_axis import numeric_entry

    entry = await numeric_entry(hass)
    runtime = entry.runtime_data
    activation = {
        "profile": "day_off",
        "conditions": [
            {
                "condition": "curve_scheduler_month",
                "months": None,
                "enabled": False,
                "alias": "Winter",
            },
            {"condition": "template", "value_template": "{{ false }}"},
        ],
    }
    migrated = migrate_activation(activation)
    assert migrate_activation(migrated) == migrated
    assert migrated["conditions"][0] == {
        "condition": "curve_scheduler.month",
        "options": {"months": None},
        "enabled": False,
        "alias": "Winter",
    }
    schedule = runtime.schedule_dict()
    schedule["activations"] = [activation]
    await runtime.async_save_schedule(schedule, runtime.revision)
    assert runtime.schedule_dict()["activations"] == [migrated]
    assert runtime.current.reason == "fallback"


async def test_weekday_only_updates_at_local_midnight(hass, freezer) -> None:
    from pytest_homeassistant.common import async_fire_time_changed

    from .test_axis import numeric_entry

    await hass.config.async_set_time_zone("Europe/Berlin")
    freezer.move_to("2026-03-28T23:59:58+01:00")
    entry = await numeric_entry(hass)
    runtime = entry.runtime_data
    schedule = runtime.schedule_dict()
    schedule["exceptions"] = []
    schedule["fallback_profile"] = "workday"
    schedule["activations"] = [
        {
            "conditions": [{"condition": "curve_scheduler.weekday", "options": {"days": ["sun"]}}],
            "profile": "day_off",
        }
    ]
    await runtime.async_save_schedule(schedule, runtime.revision)
    assert runtime.current.profile_id == "workday"
    freezer.move_to("2026-03-29T00:00:01+01:00")
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert runtime.current.profile_id == "day_off"
    assert runtime.current.reason == "weekday"


async def test_concurrent_condition_saves_enforce_revision(hass: HomeAssistant) -> None:
    import asyncio

    from custom_components.curve_scheduler.runtime import RevisionConflictError

    from .test_axis import numeric_entry

    entry = await numeric_entry(hass)
    runtime = entry.runtime_data
    revision = runtime.revision
    drafts = [runtime.schedule_dict(), runtime.schedule_dict()]
    for draft, profile in zip(drafts, ("day_off", "workday"), strict=True):
        draft["exceptions"] = []
        draft["activations"] = [
            {
                "profile": profile,
                "conditions": [{"condition": "template", "value_template": "{{ true }}"}],
            }
        ]
    first, second = await asyncio.gather(
        *(runtime.async_save_schedule(draft, revision) for draft in drafts),
        return_exceptions=True,
    )
    assert first == revision + 1
    assert isinstance(second, RevisionConflictError)
    assert runtime.current.profile_id == "day_off"
