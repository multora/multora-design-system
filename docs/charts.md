# Data visualization

Charts follow the same quiet rules as the rest of Multora: the same type scale, gray structure, and color only where it carries meaning.

## Color

The full palette, with light and dark values and the reasons behind it, is the **ChartColors** card in the Charts group. Each color does one job:

| Job | Tokens | Use |
|---|---|---|
| One series | `chart-single` (brand-700 light, brand-600 dark) | Every chart with one series: one color for every bar, never a value ramp |
| Categories | `chart-1` … `chart-7`: brand, blue, orange, pink, green, fuchsia, yellow; then `chart-other` | Which series or category. Always in this order |
| Context | `chart-comparison` (last period, target), `chart-neutral` (the rest, beside one highlighted series) | Grays that step back |
| Good · caution · bad | `chart-positive` · `chart-warning` · `chart-critical` | Only when the value really is good or bad, always with a label |
| How much | `chart-seq-1` … `chart-seq-6` (brand ramp) | Heatmaps and other magnitude scales; more is darker (lighter in dark mode) |
| Which side of a middle | `chart-div-n3` … `chart-div-0` … `chart-div-p3` (blue, gray, orange) | Score against target, change against last period |
| Structure | `chart-grid` (gridlines), `chart-axis` (zero line, connectors, crosshair) | Hairlines, 1px, solid |

- **Order is fixed.** Slot 1 is always brand and slot 2 always blue. Color follows the entity, not its rank: filtering a series out never repaints the others.
- **Seven, then Other.** More than seven categories: show the top six or seven and fold the rest into "Other" in `chart-other`, always last. Never invent an eighth color, and gray is never a category.
- **Validated, not eyeballed.** The categorical order passes color-blind separation between neighbors (protanopia and deuteranopia ΔE ≥ 8: 14.2 light, 10.0 dark), normal-vision separation (ΔE ≥ 15) and 3:1 on the panel in both themes. Charts where any two marks can touch (scatter, small multiples) use the first three slots only.
- **One family per chart.** Status and categorical never mix: `chart-5` green and `chart-positive` are nearly the same color.
- **Dark mode is chosen, not flipped.** Each slot has its own dark step, checked against the dark panel; sequential ramps reverse so high values stay bright.
- **Never color alone.** Two or more series have a legend; scales have a scale legend; every chart has a Table view.
- **Text never wears a series color.** Labels, values and legends use the text tiers; the colored swatch beside them carries identity. Inside a filled segment, use `chart-seg-ink` (white in light mode, near-black in dark).
- **No gradients, shadows, 3D or patterned fills.** Segments are separated by a 2px gap in the panel color and dots by a 2px `bg-primary` ring, never a stroke.

## Type and layout

- Chart titles are the card title: `text-sm font-medium text-secondary`. Axis labels, legends and data labels use `meta` (12px, `text-tertiary`). Tooltips use `body` (14px).
- Numbers use `tabular-nums` and the app's formatters (`ChartFormatter`: integer, decimal, percentage, currency, compact number, compact currency). Date axes set the locale and time zone explicitly.
- Default plot height is 256px (`ChartOptions.Height`). Use the same height for charts that sit side by side.
- The value axis starts at zero for bars and columns. Lines may start elsewhere when the change is the point.
- Lines are smooth: a 2px monotone curve through every point that never overshoots it. See LineChart.
- Legends and scales sit below the plot, left-aligned, 12px under the axis labels. A single series has no legend.
- Charts live in cards: `bg-primary` on the `bg-secondary` canvas, no border, square corners (see Card). The chart itself has no border or background.
- Chart cards use the card padding, `px-4 py-3`. The chart has no extra inner padding.
- Every chart has four states: ready, loading, empty and error, with the same card and height in all of them. The **ChartStates** card shows each one.

## Choosing a chart

Every chart is a card in the **Charts** group, with its own guidelines.

| Question | Chart |
|---|---|
| What's one number right now? | Not a chart: a `MetricTile`, with a `Sparkline` for its trend |
| How does this change over time? | `LineChart` (up to 4 series), `AreaChart` for one series where the volume matters |
| How much in each of a few periods? | `ColumnChart` |
| How do these compare? | `BarChart`, horizontal, sorted largest first |
| How does each whole split into parts? | `StackedBarChart` (100% when the mix matters) |
| What's the share of one whole, five parts or fewer? | `DonutChart` with the total in the middle |
| Where are the busy (or weak) spots across two dimensions? | `Heatmap` (day × hour, location × month) |
| How does a total flow from sources to outcomes? | `SankeyChart` (region → outcome, source → stage) |
| What moved a total from one value to another? | `WaterfallChart` (royalties → net income, this month → next) |

Avoid pie charts with more than five slices, stacked areas, radar, gauges and dual-axis charts. Two measures with different units are two charts.

Every chart card has the same frame: the card header (title in `text-sm font-medium`, Chart and Table sub tabs on the right), the plot, the legend or scale below it, and an optional note in `meta` `text-quaternary`.

## States

| State | Shows |
|---|---|
| Loading | Axes and gridlines with pulsing gray marks shaped like the chart, after a 200ms delay. `aria-busy="true"` |
| Empty | Axes stay; a centered message naming what's missing ("No audits in this period") and what to do |
| Error | A centered alert icon, what failed, the next step and a Try again button. `role="alert"` |

The Table tab is disabled until there is data. One failing card never blanks the rest of the dashboard.

## Tooltips

`bg-primary`, `border-secondary`, `radius-md`, `shadow-md`, 14px. The series name in `text-tertiary`, the value in `text-primary` at 500. They appear without delay and follow the motion rules for popovers (120ms fade in, 80ms out).

## Motion

Series animate in once, 500ms, on first render. Refreshing, filtering or resizing redraws without animation. No count-up numbers anywhere.

## Code

### Chart API

Every chart wrapper (`LineChart`, `AreaChart`, `ColumnChart`, `BarChart`, `StackedBarChart`, `DonutChart`, `Heatmap`, `SankeyChart`, `WaterfallChart`, `Sparkline`) takes the same parameters:

| Parameter | Purpose |
|---|---|
| `Title`, `Subtitle`, `Description` | The card title; an optional subtitle; the summary read by screen readers |
| `Data`, `Series` | The rows and the series to draw (name, value field, color slot) |
| `XAxis`, `YAxis` | Field, label, format and range. Value axes start at zero for bars and columns |
| `Options` | `ChartOptions`: height (256px default), tooltip (on), legend, markers and animation (off unless the wrapper turns them on) |
| `IsLoading`, `ErrorMessage`, `EmptyMessage`, `OnRetry` | The loading, error and empty states (see ChartStates) |
| `AriaLabel` | The accessible name of the plot; the Table view carries the data |

Line, column, bar and donut (through `PieChart`) wrappers exist today. Area, stacked bar, heatmap, Sankey, waterfall and sparkline still need shared wrappers in code.

### Palette

The chart palette holds the hex values, because chart libraries that draw to canvas or SVG need literal colors. These are the values it should hold (light theme; dark values are in ChartColors):

| Member | Value | Token |
|---|---|---|
| `Primary` | #6927DA | `chart-single` |
| `Series` | #6927DA, #2E90FA, #EF6820, #EE46BC, #099250, #D444F1, #CA8504 | `chart-1` … `chart-7` |
| `Positive` · `Warning` · `Critical` | #079455 · #DC6803 · #D92D20 | `chart-positive` · `chart-warning` · `chart-critical` |
| `Comparison` · `Neutral` · `Muted` · `Grid` | #364153 · #99A1AF · #D1D5DC · #E5E7EB | `chart-comparison` · `chart-neutral` · `chart-other` · `chart-grid` |
| `Sequential` | #ECE9FE, #C3B5FD, #A48AFB, #875BF7, #6927DA, #491C96 | `chart-seq-1` … `chart-seq-6` |
| `Diverging` | #175CD3, #2E90FA, #84CAFF, #E5E7EB, #F7B27A, #EF6820, #B93815 | `chart-div-n3` … `chart-div-p3` |


Pie and donut charts use the series palette by default. When a color in the theme changes, update the palette and the `--chart-*` variables in `bundle.css` to match.
