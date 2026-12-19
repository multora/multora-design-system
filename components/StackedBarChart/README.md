# StackedBarChart

Horizontal bars split into parts, to compare how a whole divides across several categories: outcomes by region, course status by department. Use 100% stacks when the mix matters and plain stacks when the totals matter too.

- **Segments:** a 2px gap in the panel color between them, never a stroke. The data end is rounded 4px; segment joins are square.
- **Colors:** status tokens (`chart-positive`, `chart-warning`, `chart-critical`) when the parts mean good, caution and bad, as here; otherwise categorical slots in order. Never both in one chart.
- **Labels:** a percentage inside a segment only when it fits with 8px padding (in `chart-seg-ink`: white in light mode, near-black in dark); otherwise the tooltip and the Table view carry it. Never clip a label.
- **Order:** the same part order in every bar and in the legend; good first.
- Up to 5 parts. Past that, fold the smallest into "Other" in `chart-other`.
- **Legend** below the plot. Hovering a segment shows its count, share and the bar's total.

## Code

Stacked bars (or 100% stacked), one series per part, filled with the positive, warning and critical colors, with a 2px border in the panel color for the gap.
