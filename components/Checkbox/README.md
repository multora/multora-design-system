# Checkbox

Checkboxes pick any number of options; radios pick exactly one. Both are 16px, `border-primary` on `bg-primary`, and fill with `bg-brand-solid` and a white mark when selected.

## Rules

- **Checkbox** for independent options and for selecting rows. **Radio** for 2–5 mutually exclusive options that should all be visible; more than five, use a Select. **Toggle** for a setting that takes effect immediately.
- The label sits to the right, 8px away, and the whole label is the click target. Optional help text goes under the label in `text-tertiary`.
- Group related options in a `fieldset` with a `legend` (`caption`, `text-tertiary`), stacked with 10px between rows. Never more than one column of radios.
- Write labels as positive statements ("Send weekly summary"), never double negatives ("Don't skip summary").
- Indeterminate (a dash) only on a parent "select all" whose children are partly selected.
- Disabled: `bg-disabled`, `border-secondary`, label in `text-disabled`, with a reason nearby.
- Checked state changes instantly; the mark fades in over 100ms.

## Code

Use a native `input type="checkbox"` or radio group styled with these tokens, or the checkbox and radio of your component library in grids. Focus ring: 2px `focus-ring`, 2px offset.
