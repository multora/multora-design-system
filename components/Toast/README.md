# Toast

A toast confirms that something finished: a white card with an icon, one line of text and an optional action, bottom right, gone after 4 seconds.

## Anatomy

`bg-primary`, `border-secondary`, `radius-lg`, `shadow-xl`, 12px padding, 360px max width. Icon 16px in its state color (`text-fg-success-secondary`, `text-fg-error-secondary`, `text-fg-tertiary` for info). Title in `text-primary` 500; optional second line in `text-tertiary`; optional action as a Link button; a ghost close button.

## Rules

- **Use it for results the user didn't wait on the screen for:** saved, moved, copied, exported, imported. If the change is visible right where they clicked, skip the toast (or use an inline "Saved").
- **One sentence, past tense, names the thing:** "Location saved", "3 locations moved to Ontario West". Never "Success!".
- **Undo beats confirm.** For reversible bulk actions, act immediately and offer Undo in the toast.
- **Errors are the exception:** use `role="alert"`, never auto-dismiss, say what failed and what to do next. A failed form save is an inline error on the form, not a toast.
- **Timing:** success and info 4s, paused while hovered or focused; errors stay. Enter fade + rise 8px, 200ms; exit fade 150ms. Up to three stack upward; older ones leave first.
- No colored backgrounds, no left color bar, no progress timer line.

## Accessibility

Success and info toasts use `role="status"` (polite); errors `role="alert"`. Focus never jumps to a toast. Every action in a toast is also reachable elsewhere, so a missed toast never loses a function.
