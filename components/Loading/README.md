# Loading

Loading states show that work is happening without hiding the page or moving the layout.

- **Delay the indicator 200ms.** Fast responses never flash a spinner. Once shown, keep it at least 400ms.
- **Button actions:** spinner in the button, disabled, same width. Never replace the label with only a spinner. `ButtonControl Loading="true"` does this.
- **Lists, tables, cards:** skeletons shaped like the real content, `bg-quaternary`, 1.5s soft pulse, no shimmer sweep.
- **Whole page or a large region:** a thin 4px indeterminate bar in `bg-brand-solid` at the top of the panel. A centered spinner only when nothing else can render, with "Loading…" beside it in `text-tertiary`.
- **Known progress** (import, upload) gets a determinate bar with a percentage. Never fake it.
- **Never block** the whole screen with a spinner overlay for a normal save.

`LoadingIndicator` uses `text-brand` for the spinner and `text-quaternary` for its label. Timing, skeleton pulse and the crossfade into content follow the Motion section.
