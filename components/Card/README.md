# Card

A card groups one piece of content on a dashboard, overview or detail page: a list, a chart, a metric, notes. It is a `bg-primary` box on the `bg-secondary` page canvas, separated by the background step alone: no outer border, square corners, no shadow. It is split into a header and a body.

## Anatomy

| Part | Spec |
|---|---|
| Card | `bg-primary`: no border, square corners, no shadow. It must sit on `bg-secondary` (or `bg-tertiary`) so the white surface reads as the card's edge |
| Header | `flex items-center justify-between gap-2 px-4 py-3 border-b border-secondary`: 44px (12 + 20 + 12) |
| Title | `text-sm font-medium text-secondary`, an `h2` (or the page's next heading level), sentence case, no period |
| Header actions | on the right: ghost Small (28px) buttons ("View all", the "…" menu) or sub tabs (Chart / Table), with `-my-1` so they don't make the header taller than 44px |
| Body | `flex flex-col gap-3 px-4 py-3` |

## Rules

- **Every card title is `text-sm font-medium text-secondary`.** The content is the point; the title labels it. Page titles, dialog titles and full-width panel headings keep `display-heading` / `heading`.
- **Padding is `px-4 py-3`** for header and body. Never `p-4` on a card. Exceptions: an empty state inside a card keeps its 32px padding; a form inside a card uses `p-4`.
- **Rows inside a card** (lists, grid rows, review rows) run edge to edge of the body's 16px inset, 12px apart vertically, split by `border-tertiary` lines. Two-line rows use the DataGrid two-line cell (name `text-primary` 500 over `meta` in `text-tertiary`).
- **One primary action per page, not per card.** Card actions are ghost or secondary.
- **No title?** Drop the header entirely (a KPI tile is a card without a header); never leave an empty header band.
- **Grids of cards:** `grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))`, 16px gap for content cards; dashboards with charts use 2 columns and 24px. See Layout and spacing.
- **Never put a card directly on another white surface.** With no border, a card on `bg-primary` disappears; on a white panel, use rows or a section heading instead.
- **Clickable cards:** the whole card is one link (`a` wrapping the card) with `hover:bg-primary_hover`; no nested buttons inside a clickable card.

## Code

```razor
<section class="bg-primary" aria-labelledby="card-inspections">
  <div class="flex items-center justify-between gap-2 px-4 py-3 border-b border-secondary">
    <h2 id="card-inspections" class="text-sm font-medium text-secondary">Recent inspections</h2>
    <ButtonControl Variant="ButtonVariant.Ghost" Size="ButtonSize.Small" Label="View all" Class="-my-1" />
  </div>
  <div class="flex flex-col gap-3 px-4 py-3">…</div>
</section>
```
