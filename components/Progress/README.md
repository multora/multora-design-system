# Progress

Progress bars show how far something has gone: an import, a course, a score against 100. 6px track in `bg-quaternary`, `radius-full`, fill in `bg-brand-solid`.

## Variants

| Variant | Use |
|---|---|
| Determinate | Imports, uploads, exports. Label above left, percentage above right in `text-tertiary`, `tabular-nums`. |
| Completion | Courses, onboarding, checklists. Show the count ("8 of 12 lessons"), not just a percentage. |
| Score bar | Inline in tables and leaderboards, 120px wide, with the number beside it. Fill turns `fg-warning` under the target (80) and `fg-error` under 60. The number carries the meaning; the bar only helps scanning. |
| Indeterminate | Unknown duration over 1 second: a 4px bar at the top of the loading panel (see Loading). |

## Rules

- Never fake progress. If you can't measure it, use indeterminate.
- The fill animates with `scaleX` 200ms ease-in-out per update; at 100% it waits 400ms, then the row resolves ("Imported 240 rows").
- One color for progress. Green fills don't mean "done"; the label does.

## Accessibility

`role="progressbar"` with `aria-valuenow`, `aria-valuemin`, `aria-valuemax` and `aria-labelledby`. Decorative score bars next to a visible number are `aria-hidden`.
