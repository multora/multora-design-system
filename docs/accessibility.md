# Accessibility

Multora targets WCAG 2.2 AA. Most of it comes free from using the components as specified; this section gathers the rules that cut across them.

## Contrast

- Text: 4.5:1 against its background (3:1 for the 24px `metric` style).
- Icons that carry meaning, focus rings, chart marks and control states: 3:1.
- Decorative icons (`fg-quaternary` chevrons, kebabs) may be lower, but never the only cue.

### Token audit (light and dark)

Every text token passes 4.5:1 on `bg-primary` and `bg-secondary` in both themes, and every chart series color passes 3:1 on the panel. `chart-other` is the exception: light #d1d5dc is 1.47:1 on white, so "Other" always carries a direct label or legend text, and the Table view has the values. Error text was moved to error-700 (6.0:1 on its pink tint). These pairs still fall short, so avoid them:

| Pair | Light | Dark | Rule |
|---|---|---|---|
| `text-quaternary`, `text-placeholder`, `text-disabled` on `bg-tertiary` | 4.4:1 | 4.3:1 | Don't put tier-4 text in the rail or on gray bands; use `text-tertiary` there |
| `border-primary` around inputs | 1.5:1 | 1.7:1 | Below the 3:1 for control boundaries. Inputs always have a visible label, `shadow-xs` and a strong focus state; consider gray-400 borders for inputs in a later pass |
| `fg-quaternary` icons | 2.5:1 | passes | Decoration only |

Dark mode was reviewed at the token level (above), not yet screen by screen.

## Keyboard

- Everything clickable is reachable with Tab, in reading order: rail, section menu, page header actions, tabs, toolbar, grid, detail pane.
- Use real elements: `button` for actions, `a href` for navigation, `input` with `label`. Never a clickable `div` or `span`.
- **Focus ring:** 2px `focus-ring`, 2px offset, on every focusable element, shown for keyboard focus (`:focus-visible`). Never removed, never animated.
- **Menus and selects:** arrow keys move, Enter or Space selects, Escape closes and returns focus to the trigger.
- **Dialogs and slide panels:** focus moves to the first field (or the dialog title) when they open, stays inside while open, and returns to the trigger when they close. Escape closes unless there are unsaved changes.
- **Grids:** arrow keys move between cells; Enter opens the row's detail; Space toggles the row checkbox.
- **Tabs:** arrow keys move between tabs; Tab moves into the panel.
- A "Skip to content" link is the first focusable element on every page.

## Screen readers

- Icon-only buttons have an `aria-label` that matches their tooltip.
- Icons next to text are `aria-hidden="true"` (`AppIcon` does this by default).
- Status is text, not color: badges have words; dots have a label or `title`; rating stars have `aria-label="4.4 out of 5 stars"`.
- Live updates: toasts are `role="status"` (errors `role="alert"`); a region loading its data has `aria-busy="true"`; counts that change after filtering are announced through a polite live region ("42 locations").
- Tables use `th` with `scope`; sortable headers expose `aria-sort`.
- Every page has one `h1` (the page title); panel titles are `h2`.
- Form errors are tied to their fields with `aria-describedby`, and invalid fields have `aria-invalid="true"`.

## Pointer and touch

- Click targets are at least 24 × 24px (row actions) and 32px for everything else; on touch screens, 44px.
- Nothing depends on hover alone: anything shown on hover (row actions, tooltips) is also reachable by focus or always visible on touch.
- Drag (reordering, resizing the pane) always has a keyboard or menu alternative ("Move up", "Move down").

## Motion and time

- Respect `prefers-reduced-motion` (see Motion).
- No content auto-advances; toasts that dismiss themselves pause on hover and focus, and errors never auto-dismiss.
- Session timeouts warn 2 minutes before and let people extend.

## Content

- Link and button text makes sense alone: "Download error report", not "Click here".
- Don't use color words in instructions ("click the purple button").
- Language is set on the page (`lang`); names and addresses aren't truncated without a tooltip.

## Checklist for a new screen

1. Tab through it: is the order right, is focus always visible, can you reach and leave everything?
2. Use it at 200% zoom and at 390px wide.
3. Turn on reduced motion.
4. Check every text color against its actual background.
5. Read it with a screen reader: does every control say what it is and what it does?
