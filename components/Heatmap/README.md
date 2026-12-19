# Heatmap

A grid of cells colored by amount, for patterns across two dimensions: inspections by day and hour, audit scores by location and month, course completion by department and week.

## Color

- **Sequential, one hue:** the brand ramp `chart-seq-1` … `chart-seq-6` (light to dark in light mode). More is darker. Never a rainbow, never categorical colors.
- **Dark mode flips the anchor:** `chart-seq-1` is the darkest step and more is lighter, so busy cells still stand out against the dark panel.
- **Binned, not continuous:** 5 or 6 bins with round edges (0–2, 3–6, 7–10…). Past about 7 classes neighbors blur.
- **Scores against a target** (above or below 80) are diverging: use `chart-div-*` (blue below, orange above, gray at the target) instead.

## Anatomy

- **Cells:** a 2px gap in the panel color, `radius` 2px, no borders. Rows and columns keep their natural order (Mon to Sun, 8 AM to 8 PM); never sort a time axis.
- **Scale legend** below the grid, left-aligned with the row labels: "Fewer", the bin swatches with their ranges, "More". It is required; color alone isn't readable.
- **Labels:** row and column labels in `meta`. Values inside cells only when the grid is small (under about 40 cells), in `chart-ink-on-light` on steps 1–3 and white on 4–6.
- **Hover and focus:** the tooltip names the row, the column and the exact value.
- **Missing data:** an empty cell in `bg-secondary`, explained in the note; never 0.

## Code

Build it from the sequential bins in the chart palette: one color per bin, a 2px border in the panel color between cells, and a legend at the bottom.
