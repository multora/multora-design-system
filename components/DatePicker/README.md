# DatePicker

Date fields use a date picker styled like Input: a 32px field with a 14px `calendar` icon, opening a calendar popup. A date range picker follows the same rules.

## Anatomy

Popup: `bg-primary`, `border-secondary`, `radius-lg`, `shadow-md`, 12px padding. Header: month and year in `heading` with ghost previous and next buttons. Days: 32px cells, `text-secondary`; other months in `text-quaternary`; today with a 1px `border-primary` ring; selected day `bg-brand-solid` with `text-on-brand`; a range's inner days `bg-brand-primary`. Weekday initials in `text-tertiary` 500.

## Rules

- **Format:** "Oct 23, 2026" in fields and tables; "Oct 23" when the year is obvious; "Oct 23, 2026, 2:30 PM" with time. Never 10/23/26.
- Typing is always allowed; the calendar is a helper. Invalid dates get an inline error, never a silent fix.
- **Ranges:** offer presets first (Last 30 days, This quarter, Year to date, Custom) as pill tabs, then the field. Ranges include both ends; say so in help text.
- Weeks start on Sunday unless the tenant's locale says otherwise.
- Relative times ("2 hours ago") only for activity within the last 7 days; the full date is in the tooltip.
- Popup motion follows Menu: 120ms in, 80ms out.
