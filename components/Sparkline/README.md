# Sparkline

A word-sized line inside a MetricTile that shows the last 12 periods behind the number. It gives the trend, not the values: no axes, no labels, no tooltip.

- **Size:** 120 × 32px, beside or under the tile's value.
- **Line:** 2px in `chart-neutral`, so it stays quieter than the number; the current point is an 8px dot in `chart-single` with a 2px `bg-primary` ring.
- **Scale:** each sparkline fits its own range (min to max of its data). Don't compare heights across tiles.
- **The delta says the direction,** in the note line: `text-success` when the change is good (a higher score, fewer follow-ups), `text-error` when it's bad, `text-tertiary` for no change. The sparkline itself is never green or red.
- Give the SVG an `aria-label` that states the period and the latest value.
- The tile's value uses proportional figures (`font-variant-numeric: normal`); tabular figures are for columns.

## Code

A small component that takes a list of numbers and draws an SVG path (a full chart library is too heavy for 12 points), with the line in the neutral chart color and an end-point marker in the primary color.
