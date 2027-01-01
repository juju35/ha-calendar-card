# Changelog

## 1.18.0 - 2027-01-01

### Features
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

### Performance
- The JavaScript files of the release are minified: they are about a quarter smaller, so dashboards download and read them faster. Nothing else changes.

## 1.17.2 - 2026-12-27

### Fixes
- **Panel**: the page is updated in place when it is drawn again, every minute, instead of being rewritten whole: icons, animations, scroll and focus stay as they are.

## 1.17.1 - 2026-12-26

### Fixes
- **Panel**: on a phone, the page no longer moves by a few lines when the calendar is drawn again while its bottom is shown.

## 1.17.0 - 2026-12-25

### Features
- **Cards**: with the sidebar panel in the configuration, a round button at the top right of the header opens it.

## 1.16.0 - 2026-12-22

### Features
- Add `phone_header: tall` to the panel's configuration: a 118 px header on phones, with the scene under the title and the buttons.
- Draw the header, the tabs and the folded bar up to the edges of the screen on phones with a status bar, a camera or a status capsule, their content staying clear of it.

## 1.15.0 - 2026-12-22

### Features
- Add detail to the calendar binding in the illustrated header.

## 1.14.8 - 2026-12-12

### Fixes
- Translations: a card drawn while its language file was loading is redrawn in that language once it is in, even when it is not on the page then (masonry view, a view kept in cache, a cold start of the Home Assistant app), as is its visual editor. A language file that fails to load is fetched again a few times, and the language picked in Home Assistant is fetched at once, before the cards are drawn.
- Buttons: outlined on a see-through face, as on the other ha-* cards (no filled button); the main action keeps an accent outline and icon.
- Folded top bar: the tab pills and the round buttons look as in the other ha-* panels — a thin grey outline at rest, the selected tab and the active button outlined in the accent (1.5 px) with the icon in the accent, without a tinted fill.

## 1.14.7 - 2026-12-10

### Fixes
- Status pill: placed again whenever the card's width changes, even by a fraction of a pixel. The width was rounded, so a card crossing a CSS breakpoint by a quarter of a pixel kept the old placement, the title cut beside the label.
- Status pill: a title cut by less than half a pixel is now seen — its whole width was allowed half a pixel over the room beside the pill; the margin is now a twentieth of a pixel.

## 1.14.6 - 2026-12-09

### Fixes
- The page background a theme sets behind every page (`ha-panel-background`, e.g. the ha-christmas scenery) now really shows behind the panel: Home Assistant paints the custom panel's wrapper with the page color, which hid it; the panel makes that wrapper transparent.

## 1.14.5 - 2026-12-09

### Fixes
- The panel page is transparent, so the background a theme sets behind every page (`ha-panel-background`, Home Assistant 2026.12+, e.g. the ha-christmas scenery) shows behind the panel instead of being hidden by a flat color. Unchanged with themes that set no such background.

## 1.14.4 - 2026-11-29

### Fixes
- Contrast: the panel's cards stand out from the page with a deeper soft shadow (raised cards with a thin edge in a dark theme) and their rows from the cards, as in the other ha-* panels.

## 1.14.3 - 2026-11-24

### Maintenance
- The card source is split into ES modules: `src/calendar-card/` (entry `src/calendar-card/index.js`), `src/calendar-panel/` (entry `src/calendar-panel/index.js`), cut at its sections, with the translations in one file per language (`i18n/<lang>.js`). `scripts/bundle.mjs` concatenates them back, in their original order, into the same single file and per-language files as before; the tests evaluate that bundle.

## 1.14.2 - 2026-11-22

### Performance
- Card picker: the previews are back (`preview: true`), and light. Each card's preview is drawn only once it scrolls into view of Home Assistant's card picker, which otherwise builds the preview of every card at once: until then it holds Home Assistant's state (no render, no history request, no animation). On a dashboard or in the card editor the card is drawn as before.

## 1.14.1 - 2026-11-22

### Performance
- Card picker: the cards no longer ask Home Assistant for a live preview (`preview: false` in `window.customCards`). The picker drew every card at once (history requests, animations), which made the list slow to open; it now shows each card's description instead.

## 1.14.0 - 2026-11-21

### Features
- Panel: past 24 px of scroll the top bar folds into one sticky bar, as on the dashboards' illustrated headers (ha-dashboard-header) — the icon, title and line, the tabs as round icon pills with their counts, the status pill and the round buttons; back at the top it unfolds. The content does not move. On a narrow panel the pills get a row of their own under the bar, the status turns to a dot and only the first round button is kept. Today, the arrows and the range follow into the folded bar.

## 1.13.1 - 2026-11-20

### Fixes
- Folding back on a tap elsewhere now works on iOS (Safari and the companion app): a tap on something that is not clickable sent no click to the page, so the event details, the **more** section and the mini card's detail view stayed open. The press and the release are caught instead; a scroll does not fold anything, and keyboard clicks still work.
- Leaving the page (another dashboard view, a conditional card hidden) closes the event details and folds the card back, so that it does not come back open; a new event being typed is kept.
- The page no longer jumps by itself: every minute tick and every fetch of the events rebuilt the card's whole shadow DOM (123 nodes replaced on the agenda card, 86 on the mini card); the markup is now patched in place (0 nodes replaced), so nothing shows anew for a frame, the animations and the open popup's scroll are kept.

### Maintenance
- The commit-msg hook works again (the commitlint config is an ES module, as `package.json` declares).
- The pending status pill frame is cancelled when the card leaves the page.
- README: the options reference has a **Card** column (`both` / `mini`), like the other ha-* cards, instead of *Required* (`entities` says it is required).

## 1.13.0 - 2026-11-19

### Features
- **Sidebar panel** (optional, `panel_custom` on the same file): a full-page calendar with the views of Home Assistant's calendar panel as text tabs — **Month** (up to three events a day, all-day and multi-day bars, **+N** to the day, dots on a narrow screen, a click on a free day opens the new event form), **Week** (7 columns, a multi-day event on each of its days), **Day** and **List** (the cards' day rows) — with **Today**, the arrows and a swipe, the first weekday from the profile, a toggle per calendar remembered by the browser, and the view in the address. The cards' illustrated header runs across the top (today's tear-off calendar, the status of the day, refresh and **+** buttons); the details, edit and delete dialogs open at the top of the page.
- **Repeat rule** in the panel's event form: daily, weekly, monthly or yearly, with an optional end date (`calendar/event/create` for a new repeating event); a rule the form cannot show is kept as *Custom*.
- Translations of the new texts in the 22 languages.

## 1.12.1 - 2026-11-18

### Fixes
- Illustrated header: `auto` now follows the Home Assistant theme alone — a light theme keeps the day picture after sunset, a dark theme still shows the night one.

## 1.12.0 - 2026-11-17

### Features
- **Illustrated header** on the full and mini cards (90px): today's tear-off wall calendar (month, day number, weekday) and a wall clock over a 10px desk strip, the title and today's counter on the left. The round calendar icon and the desk tell the status: an event under way (HA's calendar *on* colour, a video call on a laptop), another event still ahead today (the card's accent, an alarm clock ringing now and then), the rest of the day free (grey, a steaming mug), a calendar that failed to load (error colour).
- **Status pill**: the day's counter (5 events today, Nothing today…) is a pill right after the title again, in the icon's status colour, with or without the illustration, as long as the title stays whole and the pill keeps its whole label beside it (measured by the card in every language, no fixed width threshold); otherwise it takes its own line under the day's chips, kept to one line, and shows its dot alone when even that does not fit the banner, and below 200 px. The add and expand / collapse buttons are 24 px frosted discs on the banner's top-right line, the detail button in the corner.
- Night picture when `sun.sun` is below the horizon or with a dark theme, forced with `illustration_theme: day | night`; `illustration: false` keeps the classic header. Animations stop with *reduce motion*. Both options are in the visual editor of both cards.
- **Night picture with the dark theme even while the sun is up**: in `auto`, the banner shows the night picture when the sun is below the horizon or Home Assistant's theme is dark.

### Fixes
- **Readable week view**: the 7 columns only from a 720px wide card (one day per row below, as on a narrow card), event tiles in 12px with a 11px time, titles cut with an ellipsis after three lines (two in rows) and whole in their tooltip; in the agenda the countdown goes under an event rather than squeeze its time and place, and the banner's workday and holiday chips stay on one line (ellipsis, full text in a tooltip) instead of pushing the title out of the banner on a narrow card.

## 1.11.1 - 2026-11-14

### Fixes
- Visual editor: **Hidden events** (`exclude`) is now offered on both cards, as a list of texts (a YAML string is shown as a one-item list).
- Visual editor of the mini card: the full card options its unfolded view uses — **View** (`view`), **Add button** (`add_button`), **Edit and delete buttons** (`edit_buttons`) — are now offered.

## 1.11.0 - 2026-11-14

### Features
- Folded **mini card**: a line per to-do list (`todo_entities`) under the events, with the list's name and its number of open items; a tap unfolds the card to the lists.

## 1.10.1 - 2026-11-13

### Fixes
- Visual editor of the mini card: the **To-do lists** field (`todo_entities`) is now offered; the lists show once the mini card is unfolded.

## 1.10.0 - 2026-11-13

### Features
- **Workday badge**: *Working day* or *Day off* under the title, from the Workday integration's `binary_sensor` (found by itself, or `workday_entity`; `false` hides it).
- **School holidays**: `school_holidays_calendar` (a Remote Calendar of the school holidays, or any calendar) marks the days its events cover in the agenda and the week, and shows today's holiday under the title; its events are not listed.
- **To-do lists**: `todo_entities` lists the open items of Bring!, Local To-do or any `todo` list under the agenda, with their due date (red when late), each checked off with a tap (`todo.update_item`).
- The three options in the visual editor, and their texts in the 22 languages.
## 1.9.0 - 2026-11-12

### Features
- `show_title` option (also in the visual editor) hides the header's title, keeping its date and today's count, for a card placed under a section heading of its own (asked in juju35/ha-vehicle-card#72).

## 1.8.2 - 2026-11-09

### Improvements
- Week view: arrows to show the previous or the next week, its dates between them, and **Today** to come back; a horizontal swipe over the days does the same on a phone. A past week shows its past events.

## 1.8.1 - 2026-11-09

### Maintenance
- No code change: released again to check the installation from the Marketplace.

## 1.8.0 - 2026-11-09

### Features
- **Week view** (`view: week`, *View* in the editor): the full card lays the 7 days from today side by side, today highlighted, each event a tile in its calendar's color with its start time (or *All day*) and title; a click opens its details as in the list. Under 504 px wide, one day per row. The mini card keeps its list. 22 languages.

## 1.7.1 - 2026-11-09

### Fixes
- Translations: the cards are defined once the page's language file has arrived (at most 1.5 s; Home Assistant builds a card when its element gets defined), so the first render is already translated instead of English then redrawn; until a language file is in, a missing text reads the English one wherever the card has no fallback of its own.

## 1.7.0 - 2026-11-09

### Performance
- **Translations load on demand**: the bundle keeps English only (133 KB → 82 KB) and each other language is its own `calendar-card.i18n.<lang>.js` file next to it, fetched the first time a card needs it. Home Assistant loads every dashboard resource on every dashboard, so each page used to download and parse all 22 languages to use one. Until a language file has arrived (a few milliseconds), texts fall back to English, and the cards redraw once it is there.

### Maintenance
- Build: `scripts/i18n-split.mjs` splits the built bundle and rebuilds every table from the split files to check them (the build fails on any difference); `src/` keeps every language as before.
- Release: every file of `dist/` is attached. Manual installation copies the translation files too.

## 1.6.0 - 2026-11-08

### Features
- Mini card: the "Next" line opens the event's details, by click or with the keyboard (Enter or Space), like the other lines.
- Times follow the server time zone when the Home Assistant user profile is set to use it: the days, the event times and the event form use the server's zone instead of the browser's.

### Fixes
- Reopening an event after closing its details no longer shows the old delete confirmation or its error.
- A delete still pending when its popup is closed cannot be sent twice, and its outcome no longer closes or shows an error in another event's popup.
- Event form: an empty date or time is refused with a message, instead of an "Invalid time value" error from the browser.

## 1.5.0 - 2026-11-07

### Features
- Event form: a **Description** field, sent when the event is created or saved.
- Keyboard: the details popup and the event form are modal dialogs; the focus moves into them when they open and back to the event row (or the **+** button) when they close.

### Fixes
- Events with the same title and times in different calendars are no longer merged into one: only the same event (same uid) shared by several calendars is listed once, and edit or delete acts on the right calendar.

## 1.4.0 - 2026-11-07

### Features
- Event details: **Edit** and **Delete** buttons for an event of a calendar that allows it. Edit opens the event form pre-filled and saves through `calendar/event/update`; delete asks for a confirmation in the popup and uses `calendar/event/delete`. A recurring event can be changed or deleted for this event only, or for this one and the following ones. `edit_buttons: false` hides them (also in the visual editor).
- Event form: an end date, for overnight and multi-day events; it follows the start date and must not end before the start.

## 1.3.1 - 2026-11-07

### Fixes
- New event form: opened between 22:00 and 22:59, the default end is 23:59 instead of 00:00, which the form refused as before the start.
- New event form: start and end times are sent with their time zone (in UTC), so the event lands at the time entered even when the Home Assistant server is in another time zone than the browser.

## 1.3.0 - 2026-11-07

### Features
- Full card: a **+** button in the header opens a **New event** form (title, calendar, date, all day or start and end time, location) that adds the event through `calendar.create_event`. Shown when a calendar accepts new events; `add_button: false` hides it (also in the visual editor).

## 1.2.11 - 2026-11-04

### Documentation
- README: images and links use absolute URLs, so the screenshots, icons, badges and links display in HACS (relative paths broke there).
- README: screenshots get a display size, so cards no longer show oversized in HACS and on GitHub.

## 1.2.10 - 2026-11-04

### Features
- Added Romanian, Danish, Swedish, Bulgarian, Russian, Ukrainian, Hungarian, Slovak, Czech, Slovenian, Latvian and Greek translations (`ro`, `da`, `sv`, `bg`, `ru`, `uk`, `hu`, `sk`, `cs`, `sl`, `lv`, `el`), also offered in the editor's language list. Dates and weekdays follow these languages through `Intl`.

### Fixes
- The abbreviated month under each day stays a word in languages where `Intl` gives a number for it (Bulgarian).
- Upper-cased weekdays follow the card language (Greek drops its accents).

## 1.2.9 - 2026-11-02

### Fixes
- Mini card: the header icon keeps its full size (40 px) in the compact view, like the full card.

## 1.2.8 - 2026-11-01

### Fixes
- On a narrow card (a mini card at 6 columns of a section), the title stays visible and the fold button no longer slides out of the card: the "N events today" badge shows only its colored dot on the narrowest cards (the full text stays in its tooltip and is still read by screen readers).
- The "N events today" badge keeps its whole text at normal widths: the title gives way first, and on a phone-sized card the header's calendar logo makes room for it.
- In the mini card, the all-day lines and the "Next" line keep the event name visible on a narrow card; the date after it is shortened instead.
- On a narrow card, an event's countdown moves under the event instead of squeezing its title and time, the time keeps its place before the location (which ends with an ellipsis), and a long all-day range wraps instead of being cut.
- The full agenda card now asks for at least 8 columns in the sections view; an unfolded mini card left at 6 columns puts its events under their date instead of cutting them.
- The card no longer collapses to a sliver inside a container sized by its content (a layout-card, a button-card or a grid with an `auto` column), and still shrinks to its share of a grid of cards side by side instead of overflowing it.
- Restoring the keyboard focus after an update no longer scrolls the page to the card.
- Serbian: 21, 31… events now use the singular ("21 догађај"), and the Cyrillic countdown abbreviates hours as "ч".
- Italian: the "1 more event" button reads "Ancora 1 evento".

## 1.2.7 - 2026-11-01

### Features
- Added Italian, Dutch, European Portuguese and Polish translations (`it`, `nl`, `pt`, `pl`), also offered in the editor's language list. Brazilian Portuguese (`pt-BR`) uses the European Portuguese strings.

## 1.2.6 - 2026-11-01

### Features
- Serbian translations in Cyrillic (`sr`) and Latin (`sr-Latn`) script, also offered in the editor's language list. Serbian translations by @cpmarexel2f (#12).

### Fixes
- A Home Assistant set to a language variant that has its own translation (`sr-Latn`) now uses it instead of the base language; other regional tags (`fr-FR`, `de-CH`) still use their base language, and unknown ones fall back to English.

## 1.2.5

### Fixes
- Text on a calendar's color is readable again: the live countdown badge, today's date and the logo's weekday switch to black text on light calendar colors (green, light blue, yellow, salmon, orange…), where white text was hard to read.
- The "N events today" badge and today's weekday are drawn in a darker (light theme) or lighter (dark theme) shade of the calendar color, so they stay readable in both themes.
- A mini card set to `show_header: false` keeps its fold button once unfolded, so it can be folded back without clicking elsewhere on the page.
- The close button of the event details popup shows a focus ring when reached with the keyboard.
- A calendar `color` that is not a valid CSS color is ignored (the palette color is used instead) and can no longer inject markup into the card.

## 1.2.4

### Fixes
- A single calendar or exclude text written as plain text instead of a list (`entities: calendar.home`, `exclude: Private`) now works like a one-item list, instead of leaving an empty card.

## 1.2.3

### Fixes
- A brief network drop (Wi-Fi change on the mobile app, Home Assistant restarting) during the periodic refresh no longer empties the agenda: a calendar that cannot be reached keeps its events, with the "Calendar not loaded" warning, and the card tries again a minute later instead of five.
- When no calendar could be loaded, the card shows only the error, no longer also "No upcoming events".

## 1.2.2

### Fixes
- An event details popup opened from the keyboard while another one was scrolled now starts at the top instead of inheriting the previous popup's scroll position.

## 1.2.1

### Fixes
- The event details popup no longer switches to another event when an earlier event ends or the calendars refresh; it closes if its event is gone, and keyboard focus stays on the right event.
- The open details popup keeps its scroll position: it was still reset about once a minute and on each refresh.
- A language or time format change in the Home Assistant profile is applied at once instead of at the next minute.
- German and Spanish countdowns read "in 2 Std. 5 Min." / "en 2 h 5 min" (no leading zero on the minutes).
- Visual editor: a YAML config with a single `entity:` is shown in the calendar list and no longer replaced by an empty list ("No calendar found").
- An invalid `language` tag no longer slows down every date and time format.

## 1.2.0

### Changes
- German and Spanish translations (card and visual editor), with `de` and `es` in the editor language selector.

## 1.1.0

### Changes
- Full card: the count of today's events is now a status badge at the right of the header, like the mini card and the other ha-* cards, instead of a subtitle under the title.
- Dates and times follow the full Home Assistant locale (en-GB 26/10 vs en-US 10/26), not just the language.
- Lighter updates: the card no longer re-renders on unrelated Home Assistant state changes, and the open details popup keeps its scroll position (no more minute refresh underneath it); keyboard focus stays on the same event after a refresh.
- README: animated GIFs of the details popup, the **more** section and the mini card unfolding; screenshot captions fixed.

### Fixes
- Enter and Space on a focused event now close its details when they are open, like a click.
- No more duplicate calendar API calls while a first fetch is still pending.
- With `show_empty_days`, empty days after the `max_events` cut no longer vanish when no event is hidden.
- Changing the calendar list no longer briefly shows the previous events with the wrong calendar color and name.

## 1.0.3
### Changes
- The agenda starts 8px under the header (it was 10px), like the other ha-* cards.
- Code: the unused `day` parameter of the event renderer is gone (Biome warning).

## 1.0.2

### Fixes
- Mini card: all-day events under way today (school holidays, a public holiday…) were never shown as soon as there were timed events. They now get a compact line each on top (up to three), with the day they end, before the next timed event.

## 1.0.1

### Changes
- A multi-day event is listed once, on its first day shown (its start day, or today when it started earlier), with its date range, instead of on every day it covers.

## 1.0.0

### Changes
- First release: `calendar-agenda-card`, an agenda of one or more Home Assistant calendars grouped by day, each calendar in its own color, with countdowns, the event under way and its progress, locations, a folded **more** section and event details in a popup.
- `calendar-agenda-mini-card`: the next event and the one after; its detail button unfolds the full agenda and a click elsewhere folds it back.
- Visual editor, English and French.
