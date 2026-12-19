# LineChart

Change over time. The default chart for trends: monthly scores, weekly volumes, anything with a time axis.

## Anatomy

- **Lines:** 2px, smooth, round joins and caps, series colors in fixed order (`chart-1`, `chart-2`, `chart-3`…). One series uses `chart-single`.
- **Smoothing:** a monotone curve. It passes through every data point and never bends above or below them, so a line can't show a peak that isn't in the data (no 104% on a 100% scale). Never a loose spline that overshoots. Smoothing changes only the path: width, markers and dashes stay as they are.
- **End labels:** the last value in `text-secondary` 500 and the series name in `meta`, beside an 8px end dot with a 2px `bg-primary` ring. Use them when the lines separate at the right edge; when they converge, drop them and rely on the legend and tooltip.
- **Axes:** horizontal gridlines only, 1px `chart-grid`; tick labels `meta` in `text-tertiary`. The value axis may start above zero when change is the point (scores 70–100).
- **Legend:** below the plot, left-aligned, short line keys. A single series has no legend; the title names it.
- **Hover:** a crosshair column per period: a 1px `chart-axis` line, dots on every series, and a tooltip listing each value. Keyboard focus shows the same.

## Rules

- Up to 4 series. Past that, highlight one in `chart-single` and draw the rest in `chart-neutral`, or use small multiples.
- Never two value axes. Two measures with different units are two charts.
- Every chart has a Table view (the sub tabs in the card header) with the same numbers.
- Gaps in data break the line; never draw through a missing month.

## Code

A monotone spline, 2px wide, with the color from the chart palette series; a marker only on the last point, a shared tooltip and a vertical crosshair.
