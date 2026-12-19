# Badge

Badges show state as a tinted chip with a border and text: `caption` (12px / 18px, weight 500, `text-xs font-medium`), `radius-sm`, 8px side padding, 1px border in the text color at 50% (`border border-current/50`). The border keeps the chip's edge visible where the tint alone is too faint to see, so every badge has one.

- Success: `bg-success-primary` + `text-success` (Active, Published, Completed).
- Warning: `bg-warning-primary` + `text-warning` (Follow-up, Review).
- Error: `bg-error-primary` + `text-error` (Failed, Overdue).
- Neutral: `bg-tertiary` + `text-secondary` (Draft, Paused).
- Brand: `bg-brand-primary` + `text-brand`, only for a state the user is acting on.
- Outline: `border-primary` + `text-secondary`, no fill, for a value inside a detail pane (Status: Active).

In code: `<span class="inline-flex items-center gap-1 rounded-sm border border-current/50 px-2 text-xs font-medium bg-success-primary text-success-primary">Active</span>`. The border takes the badge's own text color, so it is right in light and dark mode without a separate token.
- Status dots are 8px circles in `fg-success`, `bg-brand-solid` or `fg-error`, always with a label or tooltip.
- Priority (Medium, High) is plain text in `text-warning` or `text-error`, no chip.
- Never pick a badge color for looks. Color means state.

## Category chips

Categories (tags, course types, segments) aren't states, so they never use green, amber or red. One recipe, any utility hue:

`bg-utility-<hue>-50 text-utility-<hue>-700 ring-1 ring-inset ring-utility-<hue>-200`

Hues in order: blue, pink, orange, purple, fuchsia, green, yellow, gray. One category keeps one hue everywhere. The full status and category tables are in the Color in use section.
