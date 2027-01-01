# ha-calendar-card

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-calendar-card/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-calendar-card/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-calendar-card/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-calendar-card/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-calendar-card/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-calendar-card/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-calendar-card)](https://github.com/juju35/ha-calendar-card/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-calendar-card/blob/main/LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/julienstep9)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/images/icon.svg" alt="Calendar Card" width="120"></p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-calendar-card">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

Custom Lovelace agenda card for Home Assistant [calendars](https://www.home-assistant.io/integrations/calendar/) (Google Calendar, CalDAV, Local Calendar, Microsoft 365…): the events of one or more calendars, grouped by day, each calendar in its own color, plus a **mini card** with the next event that unfolds into the full agenda.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-calendar-card&category=plugin)

| Agenda | Mini card |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/agenda.png" alt="Agenda card" width="334"> | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/mini.png" alt="Mini card" width="400"> |

## Features

- **Illustrated header** (90px, full and mini card): today's tear-off wall calendar (month, day number, weekday) over a desk; the desk and the calendar icon's colour tell the status — a video call while an event is under way, an alarm clock ringing now and then before the next event today, a steaming mug when the rest of the day is free; night picture with a dark Home Assistant theme (day with a light one), animations off with *reduce motion*
- Two cards: `calendar-agenda-card` and its mini version `calendar-agenda-mini-card` (next event and the one after; a detail button unfolds the full agenda)
- Several calendars merged in one list, each with its own color and name; an event shared by several calendars (same uid) is listed once, distinct events with the same title and times are all kept
- Days with today and tomorrow labelled, all-day events, time range and location; a multi-day event is listed once with its date range
- Countdown for today's events (*in 25 min*, *in 2 h 05*), **Now** badge and progress bar for the event under way; finished events go away
- **Week view** (`view: week`): the 7 days from today side by side, each event a tile in its calendar's color (time and title); 7 columns from a 720px wide card, one day per row on a narrower one so the text stays readable; arrows (or a swipe) to the previous or next week, and **Today** to come back
- Events past `max_events` fold into a **N more events** section (chevron right folded, down unfolded, folds back on a click elsewhere)
- Click an event for its details (date and time, location, calendar, description) in a popup at the top of the card; the keyboard focus moves into the popup or the form and back to the event when it closes
- **+** button in the header: a **New event** form (title, calendar, all day, start and end date and time, location, description) adds the event to a calendar that accepts new events (local calendar, CalDAV, Google…); the end date allows overnight and multi-day events
- **Edit** and **Delete** buttons in the event details, for a calendar that allows it: edit opens the same form pre-filled, delete asks for a confirmation in the popup; for a recurring event, the change applies to this event only or to this one and the following ones
- Hide events by title with `exclude`
- **Workday badge** under the title: *Working day* or *Day off* from a [Workday](https://www.home-assistant.io/integrations/workday/) sensor, found by itself
- **School holidays**: the events of a calendar set in `school_holidays_calendar` (a [Remote Calendar](https://www.home-assistant.io/integrations/remote_calendar/) of the school holidays, for instance) mark the days they cover in the agenda and the week, and today's holiday shows under the title, without being listed as events
- **To-do lists** (`todo_entities`): the open items of [Bring!](https://www.home-assistant.io/integrations/bring/), Local To-do or any `todo` list under the agenda, with their due date (in red when late), checked off with a tap
- Refreshes when an event starts or ends and every 5 minutes
- Optional **sidebar panel** (`panel_custom`): a full-page calendar with the views of Home Assistant's calendar panel — **Month**, **Week**, **Day** and **List** — Today and the arrows (or a swipe), a toggle per calendar, the event details, new event (with a **repeat** rule), edit and delete dialogs, under the cards' illustrated header
- Visual editor in the dashboard UI
- English, French, German, Spanish, Serbian (Cyrillic and Latin), Italian, Dutch, European Portuguese, Polish, Romanian, Danish, Swedish, Bulgarian, Russian, Ukrainian, Hungarian, Slovak, Czech, Slovenian, Latvian and Greek, follows the Home Assistant language, 12 h / 24 h time format and time zone setting (the browser's or the server's)
- Light and dark theme compatible
- Single file, no dependencies, ready for the Marketplace

## Supported integrations

Any `calendar` entity works (Google Calendar, CalDAV, Local Calendar, Microsoft 365…). These integrations get more:

| Integration | What the cards show |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/images/home_assistant.png" alt="" width="16"> [Workday](https://www.home-assistant.io/integrations/workday/) (core) | *Working day* or *Day off* badge under the title, from its `binary_sensor` (the first one found, or `workday_entity`) |
| <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/images/home_assistant.png" alt="" width="16"> [Remote Calendar](https://www.home-assistant.io/integrations/remote_calendar/) (core) | With `school_holidays_calendar`, the school holidays of an iCal feed mark the days they cover and today's holiday shows under the title. Any calendar can be used the same way |
| <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/images/bring.png" alt="" width="16"> [Bring!](https://www.home-assistant.io/integrations/bring/) (core) | With `todo_entities`, the open items of the shopping lists under the agenda, checked off from the card. Any `todo` list (Local To-do, Todoist, Google Tasks…) works the same way |

## Prerequisites

- Home Assistant 2024.8 or later with at least one `calendar.*` entity

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly:

[![Add to the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-calendar-card&category=plugin)

Or manually:

1. Open **Settings → Marketplace → Add from link** (top right; this needs a GitHub account connected)
2. Add `https://github.com/juju35/ha-calendar-card` — Category: **Dashboard** (Lovelace)
3. Open **Calendar Card** and click **Install**
4. Clear your browser cache and refresh

The Marketplace registers the dashboard resource for you.

### Manual

1. Download `calendar-card.js` and the `calendar-card.i18n.*.js` translation files from the [latest release](https://github.com/juju35/ha-calendar-card/releases/latest)
2. Copy them all to `/config/www/` (without the translation files, the cards show in English)
3. Go to **Settings → Dashboards → Resources** → Add resource:
   - URL: `/local/calendar-card.js`
   - Type: **JavaScript Module**
4. Clear your browser cache and refresh
<!-- ha-marketplace:exclude-end -->

## Configuration

### Visual editor

Add the card from the dashboard (**Add card** → **Calendar Agenda Card** or **Calendar Agenda Mini Card**). The first calendars found are picked; change them with the **Calendars** field, then set the title, the number of days, the sections to show and the texts of the events to hide (`exclude`). Colors and names per calendar are set in YAML; the editor keeps them. Options left at their default are not written to the YAML.

### Minimal

```yaml
type: custom:calendar-agenda-card
entities:
  - calendar.home
  - calendar.work
```

### Mini card

```yaml
type: custom:calendar-agenda-mini-card
entities:
  - calendar.home
  - calendar.work
```

The mini card shows today's all-day events under way (school holidays, a public holiday…) on a compact line each, with the day they end, then the event under way or the next one (with its countdown), then the one after. A click (or Enter) on any of these lines opens the event's details. The detail button (top right) unfolds the full agenda; a click anywhere else on the page folds it back. It takes the same options as the full card, which apply once unfolded, plus `zoom`; they can all be set in its visual editor too (`view`, `add_button`, `edit_buttons`…).

### Full options

```yaml
type: custom:calendar-agenda-card
title: Family
entities:
  - entity: calendar.home
    color: "#039be5"
    name: Home
  - entity: calendar.work
    color: "#33b679"
  - entity: calendar.public_holidays
    color: "#8e24aa"
    name: Holidays
view: agenda
days_to_show: 7
max_events: 5
show_header: true
illustration: true
illustration_theme: auto
show_location: true
show_end_time: true
show_countdown: true
show_empty_days: false
show_past_events: false
exclude:
  - Private
workday_entity: binary_sensor.workday_sensor
school_holidays_calendar: calendar.school_holidays
todo_entities:
  - entity: todo.shopping_list
    name: Groceries
language: en
```

### Options reference

| Option | Card | Default | Description |
|---|---|---|---|
| `entities` | both | — | **Required.** Calendars: entity IDs, or objects `{ entity, color, name }` |
| `title` | both | `Agenda` (translated) | Card title |
| `show_title` | both | `true` | Show the title in the header (e.g. `false` under a section heading of your own) |
| `view` | both | `agenda` | `agenda` (list by day) or `week` (7 columns from today; `days_to_show` and `max_events` don't apply). On the mini card, once unfolded (folded, it keeps its list) |
| `days_to_show` | both | `7` | Number of days from today (1 to 62) |
| `max_events` | both | `5` | Events shown before the folded **more** section (`0` shows everything) |
| `show_header` | both | `true` | Header with today's date and the number of events today |
| `illustration` | both | `true` | Illustrated header (today's calendar on a desk, status colour and animations); `false` for the classic header |
| `animations` | both | `true` | The animations and the transitions: `false` stops everything that moves in this card, as the reduced motion setting of the system does for all of them |
| `illustration_theme` | both | `auto` | `auto` (follows the Home Assistant theme: night with a dark theme, day with a light theme), `day` or `night` |
| `show_location` | both | `true` | Show the event location |
| `show_end_time` | both | `true` | Show the end time of timed events |
| `show_countdown` | both | `true` | Countdown and **Now** badge for today's events |
| `show_empty_days` | both | `false` | List days without events |
| `show_past_events` | both | `false` | Keep today's finished events (greyed out) |
| `exclude` | both | — | Hide events whose title contains one of these texts (case-insensitive) |
| `add_button` | both | `true` | Full card and unfolded mini card: **+** button in the header that opens the new event form (shown only when a calendar accepts new events) |
| `edit_buttons` | both | `true` | Full card and unfolded mini card: **Edit** and **Delete** buttons in the event details (shown only when the event's calendar allows changing or deleting events) |
| `workday_entity` | both | Auto | `binary_sensor` of the Workday integration for the *Working day* / *Day off* badge under the title; the first one found by default, `false` to hide the badge |
| `school_holidays_calendar` | both | — | Calendar whose events are school holidays: the days they cover are marked in the agenda and the week (not listed as events), today's shows under the title |
| `todo_entities` | both | — | To-do lists (entity IDs, or objects `{ entity, name }`) whose open items show under the agenda, each checked off with a tap; the folded mini card shows a line per list with its number of open items, a tap unfolds it |
| `zoom` | mini | `true` | Detail button at the top right that unfolds the full agenda (a click elsewhere folds it back) |
| `language` | both | Auto | Force language: `en`, `fr`, `de`, `es`, `sr`, `sr-Latn`, `it`, `nl`, `pt`, `pl`, `ro`, `da`, `sv`, `bg`, `ru`, `uk`, `hu`, `sk`, `cs`, `sl`, `lv` or `el` (auto-detects from HA settings) |

Calendar options:

| Key | Default | Description |
|---|---|---|
| `entity` | — | `calendar.*` entity |
| `color` | Palette | Any CSS color, used for the bar, background and dot of its events |
| `name` | Entity name | Shown in the event details |

## Sidebar panel (optional)

The same bundle also holds a **Calendar** page for the sidebar. The cards never need it: add it only if you want it. It draws its own full-page layout (it does not embed the cards), with the views of Home Assistant's own calendar panel as text tabs under the cards' illustrated header (today's tear-off calendar, the status of the day, the refresh and **+** buttons):

- **Month**: the weeks of the month, up to three events a day (all-day and multi-day events as coloured bars, timed ones with their time) and a **+N** that opens the day; on a narrow screen, a dot per event. A click on a day's free space opens the new event form on that day, a click on its number opens the day
- **Week**: the 7 days side by side (one day per row on a narrow screen), a multi-day event on each of its days
- **Day** and **List** (the week): the cards' day rows, with times, places, countdowns and the **Now** progress bar
- **Today**, the arrows and a horizontal swipe move by month, week or day; the first day of the week follows the profile setting (or the language)
- A toggle per calendar (its colour and name) shows or hides its events, remembered by the browser
- The event details, edit and delete dialogs of the cards, at the top of the page; the new event and edit form adds a **Repeat** rule (daily, weekly, monthly, yearly, with an optional end date) — a rule the form cannot show (every 2 weeks, several weekdays…) is kept as *Custom*

The view is in the address (`/calendar-agenda/week`). Declare it in `configuration.yaml`, pointing at the file the Marketplace installed, then restart Home Assistant:

```yaml
panel_custom:
  - name: calendar-agenda-panel
    sidebar_title: Calendar
    sidebar_icon: mdi:calendar
    url_path: calendar-agenda
    module_url: /local/community/ha-calendar-card/calendar-card.js
    # require_admin: true   # to keep it for administrators
    config:                 # optional
      default_view: month   # month, week, day or list
      phone_header: tall    # normal by default; tall: 118 px on phones, the desk under the title
      entities:             # every calendar by default (by name)
        - calendar.home
        - entity: calendar.work
          color: "#33b679"
      school_holidays_calendar: calendar.school_holidays
```

`config` takes the card options that apply to a calendar page (`entities`, `title`, `exclude`, `workday_entity`, `school_holidays_calendar`, `show_location`, `show_end_time`, `show_countdown`, `add_button`, `edit_buttons`, `illustration_theme`, `language`), plus `default_view` and `phone_header`. Without `entities`, every calendar is shown (but the school holidays one). Pick a `url_path` other than `calendar`, which Home Assistant's own panel uses.

| | Light | Dark |
|---|---|---|
| Month | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/panel.png" alt="panel month view" width="480"> | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/panel-dark.png" alt="panel month view dark" width="480"> |
| Week | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/panel-week.png" alt="panel week view" width="480"> | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/panel-week-dark.png" alt="panel week view dark" width="480"> |
| Day | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/panel-day.png" alt="panel day view" width="480"> | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/panel-day-dark.png" alt="panel day view dark" width="480"> |
| List | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/panel-list.png" alt="panel list view" width="480"> | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/panel-list-dark.png" alt="panel list view dark" width="480"> |
| Event details | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/panel-details.png" alt="panel event details" width="480"> | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/panel-details-dark.png" alt="panel event details dark" width="480"> |
| New repeating event | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/panel-add.png" alt="panel new event with a repeat rule" width="480"> | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/panel-add-dark.png" alt="panel new event with a repeat rule dark" width="480"> |

On a phone, with the normal header, then the tall one (`phone_header: tall`):

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/phone.png" alt="On a phone" width="260"> | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/phone-dark.png" alt="On a phone, dark" width="260"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/phone-tall.png" alt="On a phone, tall header" width="260"> | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/phone-tall-dark.png" alt="On a phone, tall header, dark" width="260"> |

With the panel in your configuration, a round button at the top right of the cards' header opens it, whatever its `url_path`; it stays hidden for the users who cannot open the panel (`require_admin`).

## Screenshots

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/agenda.png" alt="agenda" width="334"> | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/agenda-dark.png" alt="agenda dark" width="334"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/mini.png" alt="mini card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/mini-dark.png" alt="mini card dark" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/week.png" alt="week view" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/week-dark.png" alt="week view dark" width="400"> |

| | Light | Dark |
|---|---|---|
| Folded events | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/agenda-more.png" alt="agenda with folded events" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/agenda-more-dark.png" alt="agenda with folded events dark" width="400"> |
| Event details | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/agenda-details.png" alt="event details" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/agenda-details-dark.png" alt="event details dark" width="400"> |
| New event | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/agenda-add.png" alt="new event form" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/agenda-add-dark.png" alt="new event form dark" width="400"> |
| Edit event | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/agenda-edit.png" alt="edit event form" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/agenda-edit-dark.png" alt="edit event form dark" width="400"> |
| Delete event | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/agenda-delete.png" alt="delete confirmation" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/agenda-delete-dark.png" alt="delete confirmation dark" width="400"> |
| Mini card unfolded | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/mini-zoom.png" alt="mini card unfolded" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/mini-zoom-dark.png" alt="mini card unfolded dark" width="400"> |
| To-do lists, working day, school holidays | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/agenda-extras.png" alt="to-do lists, working day badge and school holidays" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/agenda-extras-dark.png" alt="to-do lists, working day badge and school holidays dark" width="400"> |
| Week with to-do lists and school holidays | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/week-extras.png" alt="week view with to-do lists and school holidays" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/week-extras-dark.png" alt="week view with to-do lists and school holidays dark" width="400"> |
| Mini card with to-do lists | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/mini-todos.png" alt="mini card with to-do lists" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/mini-todos-dark.png" alt="mini card with to-do lists dark" width="400"> |

### Animations

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/agenda-popup.gif" alt="event details popup" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/agenda-popup-dark.gif" alt="event details popup dark" width="400"> |

Clicking an event slides its details in at the top of the card; a second click (or the cross) closes them.

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/agenda-more.gif" alt="folded events" width="323"> | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/agenda-more-dark.gif" alt="folded events dark" width="323"> |

The **more** button unfolds the events past `max_events`, and folds them back.

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/mini-zoom.gif" alt="mini card unfolding" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-calendar-card/main/screenshots/mini-zoom-dark.gif" alt="mini card unfolding dark" width="400"> |

The mini card's detail button unfolds the full agenda in place, and folds it back.

## How it works

The card asks Home Assistant for the events of each calendar between today midnight and `days_to_show` days later (the `/api/calendars/<entity>` endpoint the built-in calendar uses). It fetches again when a calendar entity changes state (an event starts or ends), when the day changes and every 5 minutes; countdowns move on every minute. A calendar that fails to load is named under the list and the others are still shown.

Times follow the **Time zone** setting of the Home Assistant user profile: the browser's zone by default, or the server's zone (`hass.config.time_zone`) when the profile is set to use it. The days, the times and the event form all use that zone.

The **+** button appears when at least one calendar supports creating events. The form needs a title, a date and, unless all day, a start and an end time. It calls the `calendar.create_event` action (all-day events end the next day, as Home Assistant expects) and the agenda fetches again once it is saved; an error from the calendar is shown in the form.

The **Edit** and **Delete** buttons appear in the details of an event that has a uid, when its calendar supports updating or deleting events. They use the `calendar/event/update` and `calendar/event/delete` WebSocket commands, like the calendar panel of Home Assistant: times are sent in UTC, all-day events as dates ending the next day, the description edited in the form like the other fields. For a recurring event, the card asks whether the change applies to this event only or to this one and the following ones (`recurrence_range: THISANDFUTURE`, the recurrence rule kept). The agenda fetches again once the event is saved or deleted; an error is shown in the form or the popup.

The sidebar panel fetches the range it shows (the whole weeks of the month, the week or the day) the same way, and today alone for its header when the range does not hold today. A new repeating event goes through the `calendar/event/create` WebSocket command with its `rrule` (a plain one through `calendar.create_event`); an edit of the series, or of an event and the following ones, sends the form's rule.

The workday badge reads the state of the Workday `binary_sensor` (`on` for a working day). The school holidays calendar is fetched over the same range as the agenda; its events are not listed. The to-do lists use the `todo/item/list` WebSocket command, fetched again when a list changes (its state is the number of open items) and every 5 minutes; checking an item calls `todo.update_item` with `status: completed`.

A multi-day event is listed once, on the first day shown (its start day, or today when it started earlier), with its date range. Today's timed events that are over are hidden unless `show_past_events` is on.

## Development

```bash
npm install
npm run build        # stamps the version of package.json into dist/calendar-card.js
npm run check        # builds and checks the card (run in CI)
npm test             # unit tests
npm run screenshots  # renders the cards with mock calendars into screenshots/ (PNGs + GIFs, Playwright + ffmpeg)
```

The source is split into ES modules under `src/calendar-card/` (entry `src/calendar-card/index.js`), `src/calendar-panel/` (entry `src/calendar-panel/index.js`); `npm run build` assembles them (`scripts/bundle.mjs`) into the single file the Marketplace serves.

`dist/` is not committed: `npm run build` creates it locally, CI builds it on every push, and the release workflow attaches the built file to the release, which is where the Marketplace installs it from.

### Releasing

1. Bump `version` in `package.json`
2. Add a `## <version>` section at the top of [CHANGELOG.md](https://github.com/juju35/ha-calendar-card/blob/main/CHANGELOG.md)
3. Merge to `main`, then run the **Release** workflow by hand (`gh workflow run release.yml`): it builds the card, creates the tag and the GitHub release with the changelog section as notes, and attaches `calendar-card.js`

## Translations

The card auto-detects the language from your Home Assistant settings. Currently supported:

| Language | Code |
|---|---|
| English | `en` |
| Français | `fr` |
| Deutsch | `de` |
| Español | `es` |
| Српски | `sr` |
| Srpski (latinica) | `sr-Latn` |
| Italiano | `it` |
| Nederlands | `nl` |
| Português (Portugal) | `pt` |
| Polski | `pl` |
| Română | `ro` |
| Dansk | `da` |
| Svenska | `sv` |
| Български | `bg` |
| Русский | `ru` |
| Українська | `uk` |
| Magyar | `hu` |
| Slovenčina | `sk` |
| Čeština | `cs` |
| Slovenščina | `sl` |
| Latviešu | `lv` |
| Ελληνικά | `el` |

Regional variants use their base language (`pt-BR` uses European Portuguese `pt`); unknown languages fall back to English.

Contributions for additional languages are welcome!

## License

[MIT](https://github.com/juju35/ha-calendar-card/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
