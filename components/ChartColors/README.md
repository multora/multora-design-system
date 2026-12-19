# ChartColors

The full chart palette: seven categorical hues and "Other", the single-series and structure colors, status, a sequential ramp and a diverging ramp, each with its light and dark value. Every chart in the Charts group uses only these, through the `--chart-*` variables in `bundle.css`.

## Which family

| The color says… | Family | Tokens |
|---|---|---|
| Which series or category | Categorical | `chart-1` … `chart-7`, then `chart-other` |
| There is one series | Single | `chart-single` |
| Context, not the story | Structure | `chart-comparison`, `chart-neutral` |
| Good, caution, bad | Status | `chart-positive`, `chart-warning`, `chart-critical` |
| How much | Sequential | `chart-seq-1` … `chart-seq-6` |
| Which side of a middle, and how far | Diverging | `chart-div-n3` … `chart-div-0` … `chart-div-p3` |

## Rules

- **Fixed order.** Categorical slots are assigned 1, 2, 3… and follow the entity, not its rank: filtering a series out never repaints the others.
- **Seven, then Other.** An eighth category folds into "Other" (`chart-other`, always last). Never invent a color.
- **Gray isn't a category.** Gray series carry too little chroma to tell apart, so gray only means "Other", comparison or de-emphasis.
- **One family per chart.** Status and categorical never mix in one chart.
- **Never color alone.** Every chart has a legend (two or more series), direct labels or a scale, plus a Table view.
- **Text uses text tokens,** never a series color.
- **Dark mode is chosen, not flipped:** each slot has its own dark step, checked against the dark panel (#0c0e12).
- **Validated:** the categorical set passes lightness, chroma, color-blind separation (protanopia and deuteranopia, ΔE ≥ 8 between neighbors), normal-vision separation (ΔE ≥ 15) and 3:1 contrast in both themes. Re-run the check whenever a value changes.

## What changed (Oct 2026)

The earlier order (brand-500, blue, pink, orange, green, yellow, fuchsia, gray-500) failed the color-blind check (green beside orange, ΔE 4.6) and gray had no chroma. The new order keeps brand first and blue second, moves orange third, replaces gray with "Other" and steps each hue for dark mode.
