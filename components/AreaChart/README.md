# AreaChart

A line with a 10% wash below it, for one series over time where the volume matters (inspections completed, reviews received). It is a LineChart with a fill; everything in LineChart applies.

- **One series only.** The wash is `chart-single` at 10% opacity; the line is 2px `chart-single` on top.
- **The value axis starts at zero.** An area implies an amount, so a cut axis misleads.
- Label the latest value at the end of the line; the tooltip carries the rest.
- Never stack areas. For parts of a total over time, use a StackedBarChart by period, or small multiples of lines.

## Code

An area at 10% opacity with a 2px border in the primary chart color, or a line series over an area series with the same data.
