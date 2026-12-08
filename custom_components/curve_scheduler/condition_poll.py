"""One Core timer for all live schedule checkers that require polling."""

from datetime import datetime, timedelta

from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.util.hass_dict import HassKey

_POLL: HassKey[ConditionPoll] = HassKey("curve_scheduler_condition_poll")


class ConditionPoll:
    """Share one timer across the integration's config entries."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Start the shared timer on the first registration."""
        self.callbacks: set[CALLBACK_TYPE] = set()
        self.stop = async_track_time_interval(
            hass, self._tick, timedelta(seconds=1), name="curve_scheduler_conditions"
        )

    @callback
    def _tick(self, _now: datetime) -> None:
        for evaluate in tuple(self.callbacks):
            evaluate()


@callback
def track_poll(hass: HomeAssistant, evaluate: CALLBACK_TYPE) -> CALLBACK_TYPE:
    """Register a runtime and cancel the timer when the last runtime leaves."""
    if (poll := hass.data.get(_POLL)) is None:
        poll = hass.data[_POLL] = ConditionPoll(hass)
    poll.callbacks.add(evaluate)

    @callback
    def unsubscribe() -> None:
        poll.callbacks.remove(evaluate)
        if not poll.callbacks:
            poll.stop()
            del hass.data[_POLL]

    return unsubscribe
