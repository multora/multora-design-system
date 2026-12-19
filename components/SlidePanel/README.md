# SlidePanel

A slide panel is a full-height surface that slides in from the right edge over the page, for work that needs more room than a menu but should keep the page in view: the detail pane on narrow screens, the AI chat, long filter sets.

## Anatomy

| Part | Spec |
|---|---|
| Panel | Right edge, full height, 360px (`pane-width`), 320–480px when resized; `bg-primary`, `border-secondary` left edge, `shadow-xl`, square corners |
| Backdrop | `bg-overlay` at 20%, over the page. Clicking it closes the panel unless the user has typed something. |
| Header | 64px, `px-4 py-3`, `border-secondary` below: the title in `display-heading`, optional context in `meta`, a ghost close button (`x`) on the right |
| Body | `px-4 py-3`, scrolls on its own; header and footer stay fixed |
| Footer | Optional. The Dialog footer: `bg-secondary`, `border-secondary` above, `px-4 py-3`, buttons right-aligned, one primary |

## Rules

- Use a dialog for a short decision, a slide panel for something people work in while still seeing the page.
- Never stack a dialog on a panel or a panel on a panel; replace the content instead.
- A pane that's part of the page layout (reader view) doesn't slide and has no backdrop or shadow.
- Under 768px the panel goes full width.

## Motion

In: `translateX(100%) → 0`, 250ms `ease-out`, no fade on the panel. Out: 200ms `ease-in`. Backdrop fades 150ms. Reduced motion: it appears in place.

## Accessibility

`role="dialog"` with `aria-modal="true"` and the title as its label. Focus moves into the panel when it opens and returns to the trigger when it closes. Esc closes it unless there are unsaved changes.

## Code

Not built as a shared component yet. Build it on the shared `Dialog` behavior (focus, Esc, backdrop) with the slide-in animation: `animate-slide-in` / `animate-slide-out`.
