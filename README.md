# Curve Scheduler

Set a Home Assistant device's numeric setpoint from a curve. Use the time of day,
day of the week, month of the year, or a sensor reading as the input. For example,
raise a hot-water setpoint before breakfast or adjust heating as the outdoor
temperature falls.

Requires **Home Assistant 2026.12.0** or newer.

<img src="docs/images/today-en.webp" width="480" alt="Curve Scheduler card showing the current setpoint and daily curve">

## Install

1. [Open Curve Scheduler in HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=poessl&repository=ha-curve-scheduler&category=integration).
   If needed, add `https://github.com/poessl/ha-curve-scheduler` under **HACS → Custom repositories** as an **Integration**.
2. Install **Curve Scheduler** and restart Home Assistant.
3. Go to **Settings → Devices & services → Add integration → Curve Scheduler**.

For a manual installation, copy `custom_components/curve_scheduler` into your
Home Assistant configuration's `custom_components` directory and restart. This
fork uses the original integration's domain. Install one version at a time.

## Create a curve

1. Name the curve and choose an **X-axis source**. Start with **Time of day**
   for a daily schedule. Leave **Target** empty to try the curve without
   controlling a device.
2. Set the output range and rounding step. Setup creates a flat fallback plan
   at the midpoint of the range, rounded to the configured step.
3. Open **Curve Scheduler** in the sidebar. Under **Plans**, edit the default
   plan by dragging its points or entering values in the point table.
4. Save and check **Curve value**. With the curve enabled and a target
   available, saving applies the value immediately.

The dashboard card is registered automatically. To use it, edit a dashboard,
choose **Add card → Curve Schedule**, and select a curve. The card can show
just the graph and live values, add an **Edit** button, or keep the editor open.

## Inputs and outputs

| X-axis source | What the curve uses |
| --- | --- |
| Time of day | Home Assistant's local clock. The curve joins neighboring days' plans across midnight. |
| Day of week | Monday through Sunday, with fractional days for the time within each day. |
| Month of year | January through December, with progress based on each month's actual length. |
| Sensor | A numeric state from a `sensor`, `number`, or `input_number`. Set the input range and optionally wrap it. |

**Step** holds the last point's value. **Linear** joins points with straight
lines. **Smooth** eases between points. **Curve** interpolates smoothly without
overshooting adjacent point values.

Targets can be `number`, `input_number`, `climate`, `water_heater`, or
`light` entities. Climate and water-heater curves change the temperature
setpoint. Each light curve controls one numeric attribute, such as brightness,
color temperature, or a color channel. Light writes use `light.turn_on` and
can switch the light on.

Change the input, target, limits, and write threshold under
**Curve settings → Configure**. The output tick defaults to five minutes.
The scheduler also updates on relevant input and condition changes. It skips
writes when the device already has the calculated value. Periodic writes
respect the configured write threshold. Disable the curve or turn off
**Apply target** for a plan to keep calculating without writing to the device.

## Choose a plan

In automatic mode, a date exception takes priority over activations. The
first matching activation wins. If none matches, the fallback plan applies.
Selecting a plan in **Mode** overrides automatic selection until you switch
back to **Automatic** or a timed override expires.

- **Activations** use Home Assistant's condition editor. All top-level
  conditions must pass. Use **AND**, **OR**, and **NOT** for nested rules.
  Curve Scheduler adds **Day of week** and **Month of year**. For a winter
  night plan, combine **Month of year** with a **Time** window from 22:00 to
  06:00. Reorder activations to set their priority.
- **Exceptions** select a plan for an inclusive date range. Use the same
  start and end date for a single day.
- To wait for an entity state to persist, set `for` on a native state
  condition. The duration is measured from the entity's state change.

Day-of-week and month-of-year conditions use the date being resolved in curve
previews. Other conditions use Home Assistant's live state and clock.
Conditions that require polling, including time conditions and state
conditions with `for`, are checked on a shared one-second timer.

### Unavailable inputs

A state condition can explicitly match `unavailable` or `unknown`. A missing
state attribute evaluates to false. A numeric state condition normally returns
false for unavailable or unknown readings or thresholds. Missing entities and
unusable values can raise condition errors. Home Assistant evaluates logical
groups before the scheduler decides whether an activation matches. A true
child can still satisfy an OR. An error that reaches the top level makes the
activation ineligible.

An unavailable curve input or target suspends target writes until it recovers.

## Move points with a clock or alarm

Daily and weekly plans can follow a time or datetime entity, including a
phone's next-alarm sensor. Select a point, set its role to **Anchor**, and
choose the source. Set other points to **Partner** to move them by the same
amount as the anchor. Their output values stay fixed.

By default, the group moves the shortest distance around the cycle. Use
**Direct difference** to move by the full difference between the saved and
current coordinates. A missing or unusable source keeps the saved positions.
If shifted points cross or collide, the curve stops writing and Home Assistant
opens a Repair. Correct the source or the point assignments to resume.

## Keep a manual adjustment

Enable **Watch target changes as offset** under **Curve settings → Configure**.
If the raw curve reads 45 °C and you change the target to 48 °C, the scheduler
stores an offset of +3 °C. When the raw curve later reaches 50 °C, the adjusted
output is 53 °C. A new manual adjustment replaces the offset.

The offset survives restarts. Turn off **Apply offset** on any plan that
should ignore it. Use **Clear offset** to reset the stored adjustment.

## Entities and actions

Home Assistant generates entity IDs from the curve name and language. These
are examples.

| Entity | Purpose |
| --- | --- |
| `sensor.<name>_setpoint` | Curve value before offset, after output limits and rounding |
| `sensor.<name>_curve_value` | Output after applying the offset, limits, and rounding |
| `sensor.<name>_offset` | Stored offset |
| `sensor.<name>_profile` | Active plan |
| `switch.<name>_active` | Enable or disable target writes |
| `select.<name>_mode` | Automatic mode or a manual plan |
| `button.<name>_apply_now` | Apply the current output |

In the Home Assistant action editor, pick the Curve Scheduler instance to fill
in `config_entry_id`. Every action below requires it.

| Action | Additional fields |
| --- | --- |
| `curve_scheduler.set_override` | `profile` (name or ID), optional `until` |
| `curve_scheduler.clear_override` | — |
| `curve_scheduler.add_exception` | `from`, `profile`, optional `to` and `note` |
| `curve_scheduler.remove_exception` | `exception_id` or `date` |
| `curve_scheduler.apply_now` | — |
| `curve_scheduler.clear_offset` | — |

Use **Clone curve** in the sidebar to copy a saved curve. The copy starts
disabled and retains the original target. Check the target before enabling it.
Adding, configuring, and cloning curves require administrator access.

## Development

Use Python 3.14 and Node.js 24. From the repository root:

```sh
python3.14 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements_dev.txt
ruff check .
ruff format --check .
mypy custom_components/curve_scheduler
pytest
(cd frontend && npm ci && npm run lint && npm run typecheck && npm test && npm run build)
```

The frontend build writes
`custom_components/curve_scheduler/frontend/curve-scheduler-card.js`, the bundle
served by the integration.

To start a local Home Assistant instance, copy
`config/configuration.yaml` to `dev/config/configuration.yaml` on first setup.
Run `docker compose up -d` and open [localhost:8124](http://localhost:8124).

## Credits

An independently maintained fork of [timzifer/ha-curve-scheduler](https://github.com/timzifer/ha-curve-scheduler).
Thanks to Tim and the original contributors. This fork is maintained by
[Jonas Poessl](https://github.com/poessl). Development has used AI assistance.

[Report an issue](https://github.com/poessl/ha-curve-scheduler/issues) · [MIT license](LICENSE)
