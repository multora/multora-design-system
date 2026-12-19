# BarChart

Horizontal bars to compare named things: locations, franchisees, courses. Horizontal, so long names read without rotating.

- **Sorted largest first,** unless the categories have their own order (then use that order).
- **Bars:** 16px tall in a 32px row, at most 24px; a 4px rounded end, square on the zero line. One series is `chart-single` on every bar; never a value ramp on names.
- **Labels:** the category name left of the axis in `text-secondary`; the value just past the bar's end in `text-secondary` 500. When every bar is labelled, the value axis can go.
- **Axis:** starts at zero. Vertical gridlines in `chart-grid`.
- Up to about 15 bars; past that, show the top 10 and a "Show all" link to the table.
- To call out one bar (the selected location), draw it in `chart-single` and the rest in `chart-neutral`.

## Code

Horizontal bars with 4px right-hand corners, the data sorted before it is drawn, and value labels outside the bar.
