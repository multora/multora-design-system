# MetricTile

A KPI tile: label in `caption` (12px, 500, `text-tertiary`), value in the `metric` style (24px / 600, `text-primary`, tabular; Tailwind `text-metric font-semibold tabular-nums`), note in `meta` (12px, `text-tertiary`). This is the largest text in Multora; headings stop at 16px.

- Tiles sit in a row on a `bg-tertiary` band, 8px apart. A tile is a flat card without a header: `bg-primary`, no border, square corners, no shadow; the band is its edge.
- Tile padding is the card padding: 12px 16px (`px-4 py-3`).
- 3 to 5 tiles per row. They wrap to two columns on narrow screens.
- Missing value: an em dash in the `metric` style, with the note saying why ("0 locations reporting").
- Ratings add 14px stars after the value, the same solid stars as the Rating component: filled stars solid `fg-warning-secondary` (fill and stroke), empty stars an outline in `border-primary`, 1px apart, with `aria-label="4.4 out of 5 stars"`. Never the duotone `star` icon here: its 12% fill reads as empty.
- Deltas (+1.4) go in the note line as `text-success` or `text-error`, never as a second large number.

- In code: `<p class="text-metric font-semibold tabular-nums text-primary">@Value</p>`. `text-metric` is defined once in `theme.css`; never use `text-2xl` or `text-xl` for a KPI.
