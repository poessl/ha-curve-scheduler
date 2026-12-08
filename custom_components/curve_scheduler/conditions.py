"""Compile Core conditions and migrate old activation configurations."""

from __future__ import annotations

from copy import deepcopy
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers import condition, config_validation as cv
from homeassistant.helpers.condition import ConditionChecker


async def async_compile_condition(hass: HomeAssistant, config: dict[str, Any]) -> ConditionChecker:
    """Validate and compile without mutating persisted data."""
    validated = cv.CONDITION_SCHEMA(deepcopy(config))
    validated = await condition.async_validate_condition_config(hass, validated)
    return await condition.async_from_config(hass, validated)


def _condition_children(node: dict[str, Any]) -> list[str]:
    return [
        key
        for key in ("conditions", "and", "or", "not", "condition")
        if isinstance(node.get(key), (dict, list))
    ]


def _migrate_condition(node: Any) -> Any:
    if isinstance(node, list):
        return [_migrate_condition(child) for child in node]
    if not isinstance(node, dict):
        return node
    migrated = deepcopy(node)
    for key in _condition_children(node):
        migrated[key] = _migrate_condition(node[key])
    kind = node.get("condition")
    if kind == "curve_scheduler_weekday":
        migrated["condition"] = "curve_scheduler.weekday"
        migrated["options"] = {"days": migrated.pop("days", [])}
    elif kind == "curve_scheduler_month":
        migrated["condition"] = "curve_scheduler.month"
        months = migrated.pop("months", [])
        migrated["options"] = {
            "months": [str(month) for month in months] if isinstance(months, list) else months
        }
    return migrated


def _has_holiday(node: Any) -> bool:
    if isinstance(node, list):
        return any(_has_holiday(child) for child in node)
    return isinstance(node, dict) and (
        node.get("condition") == "curve_scheduler_holiday"
        or any(_has_holiday(node[key]) for key in _condition_children(node))
    )


def migrate_activation(activation: dict[str, Any]) -> dict[str, Any]:
    """Lift legacy rules into Core configs and quarantine removed behavior."""
    if "migration_review" in activation:
        return activation
    kind = activation.get("type")
    rules = activation.get("conditions")
    if rules is None:
        if kind == "weekday":
            rules = [
                {
                    "condition": "curve_scheduler_weekday",
                    "days": activation.get("days", [activation.get("day")]),
                }
            ]
        elif kind == "condition":
            rules = [activation["condition"]]
        else:
            rules = []
    result = {"profile": activation["profile"], "conditions": _migrate_condition(rules)}
    has_holiday = kind == "holiday" or _has_holiday(rules)
    if has_holiday or activation.get("delay"):
        result["migration_review"] = deepcopy(activation)
        if has_holiday:
            result["conditions"] = []
    return result
