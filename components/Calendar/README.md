# Calendar

The month calendar shows dated items (sessions, audits, deadlines) on a grid of days. Clicking an item raises an event, usually to open its detail in a Dialog.

## Anatomy

| Part | Spec |
|---|---|
| Header | `min-h-12`, `border-b border-secondary`, `px-4 py-2`. Month and year as `text-base font-semibold text-primary` ("March 2027"). On the right: any header actions, a Small secondary Today button, then Ghost icon buttons for the previous and next month |
| Weekday row | `text-xs font-medium text-tertiary`, centered, `py-2`. The first day of the week follows the culture |
| Day cell | `min-h-32`, `p-1.5`, `border-b border-r border-tertiary`. `bg-primary` for weekdays, `bg-secondary_subtle` for weekends, `bg-secondary` for days outside the month |
| Day number | 24px circle, `text-xs tabular-nums`. `text-secondary` in the month, `text-quaternary` outside it. Today is `bg-brand-solid font-semibold text-primary_on-brand` |
| Event chip | Full width, `radius-md`, `px-1.5 py-0.5`, `text-xs font-medium`, truncated. Neutral by default (`bg-tertiary text-secondary`), or the item's status colors. Hover adds a 1px inset brand ring |
| More | After 3 chips (`MaxEventsPerDay`), "+2 more" in `text-xs text-tertiary` opens the day list |
| Day list | Under the grid, `border-t border-secondary`: the date as `text-sm font-medium` ("Wednesday, Mar 10"), a Ghost close button, then the day's items with their time on the right. An empty day says "Nothing scheduled." |

## Narrow screens

Below `sm` the cells are 48px tall and show only the day number and a 6px `bg-brand-solid` dot when the day has items. Tapping a day opens the day list; the selected day is `bg-brand-secondary`.

## Rules

- The grid is for scanning. Details open in a Dialog, never inline.
- Day buttons carry the full label for screen readers: "Wednesday, March 10, 2 items".
- Status colors on chips follow Color in use; a neutral chip is the default.

## Code

`Components/Shared/Calendar.razor` (`Calendar<TItem>`): `Items`, `DateSelector`, `TitleSelector`, optional `MetaSelector`, `EventClass`, `EventTemplate`, `OnEventClick`, `Month`, `MaxEventsPerDay`, `HeaderActions`, `EmptyDayText`.
