# MotionTokens

Six durations and three curves cover every animation in Multora: 100, 120, 150, 200, 250 and 300ms, with ease-out to enter, ease-in to leave and ease-in-out for things already on screen.

| Token | Value | Use |
|---|---|---|
| `duration-fast` | 100ms | Hover, press, focus color, toggles, checkboxes |
| `duration-quick` | 120ms | Menus, popovers, tooltips, tab content |
| `duration-base` | 150ms | Backdrops, most exits, inline messages, crossfades |
| `duration-moderate` | 200ms | Dialogs, toasts, collapse, sidebar collapse |
| `duration-slow` | 250ms | Slide panels entering |
| `duration-slower` | 300ms | The ceiling; full-height panels only |
| `ease-out` | `cubic-bezier(.16, 1, .3, 1)` | Entering |
| `ease-in` | `cubic-bezier(.4, 0, 1, 1)` | Leaving |
| `ease-in-out` | `cubic-bezier(.65, 0, .35, 1)` | Moving or resizing on screen |
| `linear` | `linear` | Spinners and indeterminate bars only |

Distances: 4px (`shift-xs`) for menus and tooltips, 8px (`shift-sm`) for dialogs and toasts, 100% (`shift-full`) for edge panels. Scale: .96 → 1 entering, 1 → .98 leaving.

In code these are CSS variables in `theme.css` (`--duration-fast`, `--ease-out` and so on). Tailwind v4 makes no `duration-fast` class: use `duration-100`, `duration-150`, `duration-200` or `duration-(--duration-fast)`. The `ease-out`, `ease-in` and `ease-in-out` classes use the curves above.

The full rules, component specs and code are in the **Motion** section of the brand book.
