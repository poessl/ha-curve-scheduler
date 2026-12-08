"""Date conditions shown by Home Assistant's automation editor."""

from datetime import date, datetime, time, timedelta
from typing import ClassVar, Unpack, cast

from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.helpers.condition import Condition, ConditionCheckParams, ConditionConfig
from homeassistant.helpers.event import async_track_point_in_time, async_track_time_change
from homeassistant.helpers.typing import ConfigType
from homeassistant.util import dt as dt_util
import probatio

from .const import WEEKDAYS

DATE_VARIABLE = "curve_scheduler_date"


class DateCondition(Condition):
    """Match the date supplied by the scheduler, or today's local date."""

    field: ClassVar[str]
    choices: ClassVar[tuple[str, ...]]

    @classmethod
    async def async_validate_complete_config(
        cls, hass: HomeAssistant, complete_config: ConfigType
    ) -> ConfigType:
        """Allow disabled date conditions to keep unfinished selections."""
        if complete_config.get("enabled") is False:
            return complete_config
        return await super().async_validate_complete_config(hass, complete_config)

    @classmethod
    async def async_validate_config(cls, hass: HomeAssistant, config: ConfigType) -> ConfigType:
        """Validate selector values."""
        schema = probatio.Schema(
            {
                probatio.Required("options"): {
                    probatio.Required(cls.field): probatio.All(
                        [probatio.In(cls.choices)], probatio.Length(min=1)
                    )
                }
            }
        )
        return cast(ConfigType, schema(config))

    def __init__(self, hass: HomeAssistant, config: ConditionConfig) -> None:
        """Store the selected values."""
        super().__init__(hass, config)
        assert config.options is not None
        self._selected = frozenset(config.options[self.field])

    @property
    def needs_polling(self) -> bool:
        """Report changes through the local midnight subscription."""
        return False

    async def _async_track_changes(self, action: CALLBACK_TYPE) -> CALLBACK_TYPE:
        @callback
        def midnight(_now: datetime) -> None:
            action()

        return async_track_time_change(self._hass, midnight, hour=0, minute=0, second=0)

    def _async_check(self, **kwargs: Unpack[ConditionCheckParams]) -> bool:
        variables = kwargs.get("variables") or {}
        day = variables.get(DATE_VARIABLE)
        if not isinstance(day, date):
            day = dt_util.now().date()
        value = WEEKDAYS[day.weekday()] if self.field == "days" else str(day.month)
        return value in self._selected


class WeekdayCondition(DateCondition):
    """Match one of the selected weekdays."""

    field = "days"
    choices = tuple(WEEKDAYS)


class MonthCondition(DateCondition):
    """Match one of the selected months."""

    field = "months"
    choices = tuple(str(month) for month in range(1, 13))

    async def _async_track_changes(self, action: CALLBACK_TYPE) -> CALLBACK_TYPE:
        unsubscribe: CALLBACK_TYPE

        def schedule() -> CALLBACK_TYPE:
            today = dt_util.now().date()
            next_month = (today.replace(day=28) + timedelta(days=4)).replace(day=1)
            due = datetime.combine(next_month, time(), tzinfo=dt_util.get_default_time_zone())
            return async_track_point_in_time(self._hass, changed, due)

        @callback
        def changed(_now: datetime) -> None:
            nonlocal unsubscribe
            unsubscribe = schedule()
            action()

        unsubscribe = schedule()

        @callback
        def stop() -> None:
            unsubscribe()

        return stop


async def async_get_conditions(hass: HomeAssistant) -> dict[str, type[Condition]]:
    """Expose the date conditions to Core and the automation editor."""
    return {"weekday": WeekdayCondition, "month": MonthCondition}
