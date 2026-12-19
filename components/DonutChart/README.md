# DonutChart

The share of one whole, at a glance, when there are 5 parts or fewer and the differences are large. For close values, or to compare shares across groups, use a BarChart or StackedBarChart.

- **Ring:** 20px thick, a 2px gap in the panel color between segments, starting at 12 o'clock and running clockwise, largest first.
- **Center:** the total in the `metric` style (24px, 600, `text-primary`) over its unit in `meta`.
- **Legend as a table** beside the ring: swatch, name in `text-secondary`, count in `text-primary` 500 and share in `meta`, right-aligned. It doubles as the direct labels; no labels on the ring itself.
- **Colors:** categorical slots in order; "Other" is always last in `chart-other`.
- Never a pie with more than 5 slices, never a 2-slice donut (that's a MetricTile), never 3D or exploded slices.

## Code

A pie with a 72% inner radius, the series palette, a 2px border in the panel color, and the legend rendered as markup beside it.
