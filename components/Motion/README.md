# Motion

Motion confirms what happened and where things came from: fast (100–250ms), small (4–8px, scale .96), interruptible, and only opacity and transform. It never decorates.

## The five rules

1. **Explain a change of state, or don't move.** Opened, closed, added, removed, saved, loading.
2. **Enter with ease-out, leave with ease-in, and leave faster.** Menu 120 → 80ms, dialog 200 → 150ms, panel 250 → 200ms, toast 200 → 150ms.
3. **Move from the source.** Menus grow from their trigger, panels slide from their edge, toasts rise from their corner.
4. **Opacity and transform only.** The one exception is collapsible sections (via grid rows).
5. **Never block input, and honor reduced motion.** A second click reverses; reduced motion keeps short fades and drops movement.

## Patterns at a glance

| Element | Enter | Exit |
|---|---|---|
| Hover, press | background 100ms; press scale .98 | same |
| Toggle | knob 150ms ease-in-out, track 100ms | same |
| Tooltip | after 500ms: fade + 4px, 120ms | fade, 80ms |
| Menu, popover | fade + scale .96 + 4px toward trigger, 120ms | fade + scale .97, 80ms |
| Dialog | backdrop fade 150ms; panel fade + rise 8px + scale .96, 200ms | fade + scale .98, 150ms. Never slides. |
| Slide panel | translateX 100% → 0, 250ms | back out, 200ms |
| Toast | fade + rise 8px, 200ms; dismiss after 4s (errors stay) | fade, 150ms |
| Tabs | content fade 120ms; underline instant | none |
| Collapse | grid rows 0fr → 1fr, 200ms; chevron 90°, 150ms | 150ms |
| Rail drawer (under 768px) | as Slide panel, from the left | as Slide panel |
| Loading → content | skeleton pulse 1.5s; crossfade 150ms | |
| New row / removed row | brand tint fades over 1s / fade 150ms then remove | |

## Don'ts

Bounce, spring or overshoot. Slides on dialogs. Staggered list entrances. Count-up numbers. Shimmer skeletons. Shaking inputs. Route transitions. `transition-all`. Spinners for anything under 200ms. Exits slower than enters.

The full system (duration and easing tokens, choreography, specs for every component, loading thresholds, reduced motion, accessibility, and performance) is the **Motion** section of the brand book. Durations and curves are compared live on the **MotionTokens** card.
