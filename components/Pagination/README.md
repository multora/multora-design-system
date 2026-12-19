# Pagination

Pagination sits at the bottom of a grid panel, in a 48px bar with a `border-secondary` top line: the count on the left, page buttons in the middle, rows per page on the right.

## Rules

- **Count:** "Showing 51–100 of 1,284 locations" in `meta` (12px): numbers in `text-secondary` 500, `tabular-nums`; the rest in `text-tertiary`.
- **Pages:** 28px square buttons, `text-tertiary`; the current page `bg-brand-primary` with `text-brand` and `aria-current="page"`. Show first, last, and one either side of the current page, with an ellipsis between.
- **Page size:** 25, 50 or 100; default 50. Remember the user's choice per grid.
- Under 50 rows: no pagination, just the count.
- Grids that load as you scroll (virtual scrolling) show only the count.
- Changing page keeps filters and sort, scrolls the grid to the top, and moves focus to the first row.

## Code

A paged grid with a default page size of 50 and page sizes of 25, 50 and 100, restyled with these tokens.
