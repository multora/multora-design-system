# Input

Inputs are 32px, `bg-primary`, `border-primary`, `radius-md`, with the value in `text-primary` so what the user typed outranks the label.

- Label above in `caption` (12px, 500, `text-tertiary`). Hint below in `text-sm` `text-tertiary`.
- Placeholder in `text-placeholder` and written as a real example.
- Focus: `border-brand` plus the 2px `focus-ring`.
- Error: `border-error` and a hint in `text-error` that says how to fix it.
- Search + Filter: the search input and a secondary Filter button attach (shared edge, square inner corners). This pair opens every grid toolbar.
- Selects use the same box with a native `select` or the menu component.
- Region selector and other searchable multi-pickers: a multi-select with filtering, styled like Input.
- **Textarea** for long plain text (descriptions, notes): the same box and states, 3 rows minimum, growing with its content. `body` at a 20px line height, 8px × 10px padding. A character count under it in `text-tertiary` only when there's a limit. Formatted content uses the RichTextEditor.
