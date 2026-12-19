# Motion

Motion in Multora has one job: to show what changed and where it came from. It is never decoration. Every animation should be fast enough that nobody waits for it, small enough that nobody notices it as an effect, and interruptible, so a click is never held hostage by a transition.

The live demos are on the **Motion** card (Components › Motion). The Blazor exit pattern and the Tailwind setup are in **Code**.

## Principles

1. **Motion explains a change of state.** Something opened, closed, was added, removed, saved or is loading. If nothing changed, nothing moves.
2. **Quick and quiet.** Most motion lasts 100–200ms. Nothing the user waits on goes past 300ms.
3. **Enter gently, leave quickly.** Things arrive with ease-out and leave with ease-in, and the exit is always shorter than the enter.
4. **Move from the source.** A menu grows out of its trigger, a panel slides in from the edge it lives on, and a toast rises from the corner it sits in.
5. **Only opacity and transform.** They're cheap for the browser and never push the layout around. The one exception is listed under Performance.
6. **Never block input.** Clicks, typing and keyboard work during every animation. A second click interrupts and reverses; it does not queue.
7. **One thing at a time.** One element moves per interaction. Backdrop and panel count as one. No staggered lists, no parallax, no choreography for its own sake.
8. **Respect reduced motion.** With the OS setting on, movement goes away and short fades stay.

## Tokens

Motion values are design tokens like colors. Use the names; don't type raw numbers into components.

In code, `theme.css` defines `--duration-fast` through `--duration-slower`, `--ease-out`, `--ease-in`, `--ease-in-out` and the `--animate-*` entries. The durations are CSS variables only: Tailwind v4 makes no `duration-fast` class, so use `duration-100`, `duration-150`, `duration-200` or `duration-(--duration-fast)`. `duration-instant`, `ease-standard` and the distance, scale, delay and threshold names below are design names, not variables in `theme.css`.

### Duration

| Token | Value | Use |
|---|---|---|
| `duration-instant` | 0ms | Selection, checked state, sort changes, anything driven by typing |
| `duration-fast` | 100ms | Hover, press, focus color, icon color, toggles, checkboxes |
| `duration-quick` | 120ms | Menus, popovers, tooltips, tab content |
| `duration-base` | 150ms | Backdrops, most exits, inline messages, crossfades |
| `duration-moderate` | 200ms | Dialogs, toasts, collapse, the rail drawer |
| `duration-slow` | 250ms | Slide panels and drawers entering |
| `duration-slower` | 300ms | The ceiling. Full-height panels on large screens only. |

**Exit durations** step down one or two rungs from the enter: menu 120 → 80ms, dialog 200 → 150ms, panel 250 → 200ms, toast 200 → 150ms.

**Size sets duration.** Small things that travel a few pixels are fast; big things that travel far are slower. If an animation feels sluggish, shorten it before you change its curve.

### Easing

| Token | Curve | Use |
|---|---|---|
| `ease-out` | `cubic-bezier(.16, 1, .3, 1)` | Everything entering: menus, dialogs, panels, toasts, expanding sections |
| `ease-in` | `cubic-bezier(.4, 0, 1, 1)` | Everything leaving |
| `ease-in-out` | `cubic-bezier(.65, 0, .35, 1)` | Things already on screen that move or resize: drag settle, progress bars |
| `ease-standard` | `ease` | Color, background and border transitions (hover, focus) |
| `linear` | `linear` | Spinners and indeterminate bars only |

No bounce, spring, elastic or overshoot curves anywhere.

### Distance, scale and opacity

| Token | Value | Use |
|---|---|---|
| `shift-xs` | 4px | Menus, popovers, tooltips: the short hop toward the trigger |
| `shift-sm` | 8px | Dialogs and toasts rising into place |
| `shift-full` | 100% | Slide panels and drawers, from their edge |
| `scale-enter` | .96 → 1 | Menus, popovers, dialogs entering |
| `scale-exit` | 1 → .98 (dialogs), 1 → .97 (menus) | Leaving, barely shrinking |
| `scale-press` | .98 | Pressed buttons (optional, via `active:`) |
| Opacity | 0 → 1 enter, 1 → 0 exit | Always paired with any movement |
| Backdrop | `bg-overlay` at 20% (`bg-overlay/20`) | Faded in on its own 150ms curve |

### Delays and thresholds

| Token | Value | Use |
|---|---|---|
| `delay-tooltip` | 500ms open, 0ms close | Tooltips. Once one is open, moving to a neighbor opens it immediately. |
| `delay-loading` | 200ms | Wait this long before showing any loading indicator |
| `min-loading` | 400ms | Once shown, keep a loading indicator at least this long, so it never flickers |
| `toast-dismiss` | 4s (info, success), never (error) | Auto-dismiss, paused while hovered or focused |
| `highlight-fade` | 1,000ms | New or updated rows fade their brand tint out |

## How to choose

| If the change is… | Use |
|---|---|
| A color, border or background reacting to the pointer | `duration-fast`, `ease-standard`, no movement |
| A small surface appearing next to its trigger (menu, popover, tooltip, date picker) | `duration-quick`, `ease-out`, fade + `scale-enter` + `shift-xs` toward the trigger |
| A modal surface in the center (dialog, confirm) | Backdrop `duration-base` fade; panel `duration-moderate`, `ease-out`, fade + `shift-sm` up + `scale-enter` |
| A surface attached to an edge (detail pane, drawer, filter panel) | `duration-slow`, `ease-out`, `shift-full` from that edge, no fade on the panel |
| Feedback that doesn't need a reply (saved, copied, imported) | Toast: `duration-moderate`, `ease-out`, fade + `shift-sm` up |
| Content swapping in the same place (tabs, filters, loaded data) | Crossfade `duration-quick`–`duration-base`, no movement |
| Something opening in place (accordion, expandable row, "show more") | Collapse: `duration-moderate`, `ease-out`, height via grid rows |
| Something already visible changing size (a collapsible section) | `duration-moderate`, `ease-in-out` |
| The user selected, sorted, checked or typed | `duration-instant`. Don't animate it. |

## Choreography

**Enter:** the backdrop starts fading, and the panel starts with it, not after it. Both finish together or the panel finishes last. Focus moves into the new surface when it is rendered, not when the animation ends.

**Exit:** both start together; the exit uses `ease-in` and the shorter duration. Focus returns to the element that opened the surface.

**Origin:** set `transform-origin` on the edge nearest the trigger. A menu below its button scales from the top; a menu aligned right scales from the top right; a menu above its trigger scales from the bottom.

**Interruption:** if a closing menu is clicked again, it reverses from where it is. Never wait for an exit to finish before an enter starts. In Blazor this means the `data-state` flip happens at once and only the final removal from the tree waits.

**Nested surfaces:** a submenu opens with the same 120ms menu motion, offset 4px sideways instead of down. A dialog opened from a menu closes the menu instantly (no exit) so only one thing moves.

**No stagger.** Rows, cards and tiles appear together. Staggering 20 rows makes the last one late, and on a data app that reads as slow.

## Component specs

| Component | Enter | Exit | Notes |
|---|---|---|---|
| Button hover | background one step darker, 100ms `ease-standard` | same | Ghost buttons fade their fill in |
| Button press | `scale-press` .98, 100ms | release 100ms | Optional; never on icon buttons inside rows |
| Button loading | spinner replaces the leading icon instantly; label and width stay | spinner swaps back | Show only after `delay-loading` |
| Focus ring | instant | instant | Never animate the focus ring, so keyboard users see it at once |
| Checkbox, radio | check mark appears, 100ms fade | 100ms fade | Fill color changes instantly |
| Toggle (switch) | knob slides, 150ms `ease-in-out`; track color 100ms | same | Track uses `bg-brand-solid` when on |
| Tabs | content crossfades, 120ms | none | The underline moves instantly with the active tab. No sliding indicator, no content slide. |
| Rail item | background 100ms | 100ms | Active state changes instantly |
| Rail drawer (under 768px) | as Slide panel, from the left edge | as Slide panel | The rail itself never animates its width |
| Accordion, expandable row | `grid-template-rows: 0fr → 1fr`, 200ms `ease-out`, chevron rotates 90° in 150ms | reverse, 150ms `ease-in` | The second allowed layout animation |
| Dropdown menu, popover, date picker | fade + `scale-enter` + `shift-xs`, 120ms `ease-out` | fade + `scale-exit`, 80ms `ease-in` | Origin at the trigger edge |
| Submenu | same as menu, shifted sideways | same | Opens after 100ms of hover, closes after 300ms off it, so diagonal moves don't snap it shut |
| Select, multiselect | Popup animation, kept short | | Set popup animation to fade-zoom at 120ms where the component allows it |
| Tooltip | fade + `shift-xs`, 120ms after `delay-tooltip` | fade, 80ms | Never on disabled controls; use helper text instead |
| Dialog | backdrop fade 150ms; panel fade + `shift-sm` up + `scale-enter`, 200ms | panel fade + `scale-exit`, 150ms; backdrop fade 150ms | Dialogs never slide |
| Confirm (delete, deactivate) | same as dialog | same | No shake, no pulse on the danger button |
| Slide panel, detail pane | `translateX(100%) → 0`, 250ms `ease-out`, `shadow-xl` | back out, 200ms `ease-in` | A pane that's part of the page layout (split view) doesn't animate at all |
| Toast | fade + `shift-sm` up, 200ms | fade, 150ms | Stack upward; others move up 150ms `ease-in-out` when one leaves |
| Inline validation | message fades in, 120ms; border color instant | fade 120ms | No shake |
| Inline success ("Saved") | text fades in, 150ms; fades out after 2s | 150ms | Prefer this to a toast for autosave |
| New or updated row | `bg-brand-primary` tint, fading out over `highlight-fade` | | Scroll it into view first if needed |
| Removed row | fade out, 150ms, then remove; rows below close the gap instantly | | Never slide rows up |
| Drag to reorder | lifted item gets `shadow-md` in 150ms; others move 150ms `ease-in-out` | drop settles 150ms | The dragged item follows the pointer without easing |
| Skeleton | `bg-quaternary` pulse to 50% opacity, 1.5s `ease-in-out`, infinite | crossfade to content, 150ms | Same shape and size as the content, so nothing jumps |
| Indeterminate bar | 4px `bg-brand-solid` segment sweeps, 1.2s `ease-in-out`, infinite | fade 150ms | Top of the panel that's loading |
| Determinate progress | width via `scaleX`, 200ms `ease-in-out` per update | fade at 100% after 400ms | Show the percentage in text |
| Spinner | `loader` icon rotating, 700ms `linear` | instant | Only inside buttons or beside "Loading…" |
| Page navigation | none | none | The new page renders in place. No route transitions. |
| Chart, first load | Series animation, 500ms | | Off on refresh, filter change and resize |
| KPI value change | none | | No count-up. The number simply changes. |
| Count badge (notifications) | fade + scale .8 → 1, 150ms when it first appears | fade 100ms | No pulse or ping |

## Loading and feedback timing

| The response takes… | Show |
|---|---|
| Under 100ms | Nothing. It feels instant. |
| 100–200ms | Nothing yet. Pressed and hover states already acknowledge the click. |
| 200ms–1s | The lightest indicator: spinner in the button, or a skeleton for content. Keep it for `min-loading`. |
| 1–10s | Skeletons or the indeterminate bar, plus text if it helps ("Importing 240 rows…") |
| Over 10s | Determinate progress with a percentage, and let the user leave the screen while it runs |

When content arrives it crossfades from the skeleton in 150ms. It never pushes other content down; the skeleton reserves the space.

## Reduced motion

With `prefers-reduced-motion: reduce`:

- Movement goes: no slides, scales or rises, and the rail drawer appears without sliding. Surfaces appear in place.
- Fades stay but shorten to 100ms, so the change is still visible.
- Spinners keep spinning (they're status, not decoration); skeletons stop pulsing and stay a flat `bg-quaternary`.
- Highlights for new rows stay, without the fade.
- Charts render without their entry animation.

In Tailwind add `motion-reduce:animate-none` or `motion-reduce:transition-none` to every animated element; in CSS, the global `@media (prefers-reduced-motion: reduce)` rule in the Code section covers the rest.

## Accessibility

- Nothing flashes more than 3 times a second.
- Auto-dismissing toasts pause while hovered or focused, and errors never auto-dismiss.
- Focus moves into a dialog or panel as soon as it renders, and returns to the trigger when it closes.
- Animations never change reading order or hide content from screen readers mid-transition; use `aria-busy="true"` on a region while its skeleton shows.
- Nothing important appears only through motion. A pulsing dot without a label is not a status.

## Performance

- Animate `opacity` and `transform` only. Don't animate `box-shadow`, `filter`, `blur`, `width`, `height`, `top` or `left`.
- **The one exception** is collapsible sections (via `grid-template-rows`): short and contained. Edge panels, the small-screen rail drawer included, move with transform.
- Use `will-change` only while an animation runs, never as a resting style.
- Don't use `transition-all`. Name the properties: `transition-colors`, `transition-opacity`, `transition-transform`.
- Long lists and grids don't animate their rows on scroll or render.

## Implementation

### CSS variables

```css
:root {
  --duration-fast: 100ms;
  --duration-quick: 120ms;
  --duration-base: 150ms;
  --duration-moderate: 200ms;
  --duration-slow: 250ms;
  --duration-slower: 300ms;
  --ease-out: cubic-bezier(.16, 1, .3, 1);
  --ease-in: cubic-bezier(.4, 0, 1, 1);
  --ease-in-out: cubic-bezier(.65, 0, .35, 1);
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
  }
}
```

### Tailwind v4 (`theme.css`, in a `@theme static` block)

```css
--ease-out: cubic-bezier(.16, 1, .3, 1);
--ease-in: cubic-bezier(.4, 0, 1, 1);
--ease-in-out: cubic-bezier(.65, 0, .35, 1);

--animate-fade-in: fade-in 150ms var(--ease-out) both;
--animate-fade-out: fade-out 150ms var(--ease-in) both;
--animate-menu-in: menu-in 120ms var(--ease-out) both;
--animate-menu-out: menu-out 80ms var(--ease-in) both;
--animate-dialog-in: dialog-in 200ms var(--ease-out) both;
--animate-dialog-out: dialog-out 150ms var(--ease-in) both;
--animate-slide-in: slide-in 250ms var(--ease-out) both;
--animate-slide-out: slide-out 200ms var(--ease-in) both;
--animate-toast-in: toast-in 200ms var(--ease-out) both;
--animate-row-highlight: row-highlight 1000ms var(--ease-in) both;
```

These are live in `theme.css`, with the `--duration-*` variables, in a separate `@theme static` block after the main `@theme`, so Tailwind emits them even before a class uses them. The reduced-motion rule is in `app.css`. The `@keyframes` for each are in the Code section. The `--ease-*` entries replace Tailwind's default `ease-out`, `ease-in` and `ease-in-out` curves, so those utilities now use the Multora curves, with `duration-100` / `duration-150` / `duration-200`.

Use them with data state:

```html
<div data-state="@(_closing ? "closed" : "open")"
     class="data-[state=open]:animate-menu-in data-[state=closed]:animate-menu-out
            origin-top motion-reduce:animate-none">
```

### Blazor

- Keep a closing element rendered with `data-state="closed"` until its exit finishes, then remove it (the pattern is in Code). `Dialog`, `DropDownMenu` and toasts should use it; none does yet.
- Start the exit at once, and only delay the removal, so a re-open can cancel it.
- Match the C# delay to the exit token (`Task.Delay(150)` for a dialog, `80` for a menu).

## Don'ts

- Bounce, spring, elastic or overshoot.
- Slides on dialogs (only edge panels slide).
- Animating layout properties beyond the one exception.
- Staggered list or card entrances.
- Count-up numbers, shimmering skeletons, pulsing badges.
- Spinners for responses under 200ms, or spinners that cover the page for a normal save.
- Exits slower than enters, or animations a click has to wait for.
- Shaking fields on validation errors.
- Route or page transitions.
- `transition-all`.

## Review checklist

1. Does this animation explain a change of state? If not, remove it.
2. Only opacity and transform (or the one exception)?
3. Enter `ease-out`, exit `ease-in`, exit shorter than enter?
4. Within the token durations, and under 300ms?
5. Does it start from the trigger or the edge the thing lives on?
6. Can it be interrupted, and can the user click straight through it?
7. Reduced motion handled?
8. Does focus land in the right place before the animation ends?
