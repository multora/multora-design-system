# Tooltip

A tooltip names an icon-only control or shows text that was truncated: a small dark chip, 14px, one line.

## Anatomy

`bg-primary-solid` with `text-on-brand`, `radius-md`, 4px × 8px padding, 14px body, no arrow. Placed 6px above the target, flipping below near the top edge. Max width 280px; it never wraps to more than two lines.

## Rules

- **Only for labels, never for content.** If the information matters, put it on the screen. No forms, links or buttons inside a tooltip.
- **Every icon-only button gets one,** matching its `aria-label`. Shortcuts can follow the label in a `kbd`.
- **Truncated text** (names in narrow columns) shows its full value in a tooltip.
- **Never on disabled controls.** Explain why something is disabled with helper text instead.
- **Timing:** opens after 500ms of hover, immediately on keyboard focus; once one is open, neighbors open with no delay. Enter fade + 4px, 120ms; exit fade 80ms. Escape closes it.

## Accessibility

The target references the tooltip with `aria-describedby`; the tooltip has `role="tooltip"`. It stays open while the pointer moves onto it and can be dismissed with Escape without moving focus.
