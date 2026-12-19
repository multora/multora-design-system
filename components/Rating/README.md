# Rating

Ratings show review scores as 14px stars next to the number: filled stars in `fg-warning-secondary`, empty stars outlined in `border-primary`.

## Rules

- **The number leads, the stars support.** "4.4" in `text-primary` (or the `metric` style in a KPI tile), then five stars. Never stars alone.
- Round the stars to the nearest half; show the number to one decimal.
- Each star group is one image with an `aria-label` ("4.4 out of 5 stars"); the individual stars are hidden from screen readers.
- Stars share `fg-warning-secondary` with warning marks, so never put stars beside a warning status.
- **Input** (rating a course): five 20px buttons in a fieldset, each with a label ("4 stars"); hover previews the fill, click sets it.

## Code

`Rating.razor` (`FilledClass`, `EmptyClass`). Filled: `text-fg-warning-secondary`; empty: `text-fg-disabled_subtle`. Use the `star` icon.
