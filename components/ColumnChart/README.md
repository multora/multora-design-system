# ColumnChart

Vertical bars for an amount per period when there are few periods (up to about 12) and each one is a separate count: reviews per month, inspections per quarter.

- **Columns:** at most 24px wide, never filling the slot; a 4px rounded top and a square base on the zero line. One series is `chart-single` for every column. Never color columns by their value.
- **Axis:** starts at zero, always. Horizontal gridlines in `chart-grid`, the zero line in `chart-axis`.
- **Labels:** the latest value (or the one the story is about) on its cap in `text-secondary` 500. Not a number on every column.
- **Hover:** the whole slot is the hit target, not just the column; the tooltip names the period and the value.
- Two series side by side (this year, last year): the comparison in `chart-comparison`, 2px gap between the pair.
- Many periods or a trend: use a LineChart.

## Code

Columns at 60% width, 24px at most, with 4px top corners, filled with the primary chart color.
