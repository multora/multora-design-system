# Breadcrumbs

Breadcrumbs show the path to a record two or more levels deep: Directory › Locations › Port Credit. They replace the page title line, never sit above it.

## Rules

- Use them only for depth of 3 or more (module › list › record). A module's top page has a plain title.
- Ancestors: links in `text-tertiary`, hover `text-secondary` with underline. Current: `text-primary` 500, `aria-current="page"`, not a link.
- Separator: 14px `chevron-right` in `fg-quaternary`, 4px either side, hidden from screen readers.
- More than four levels: collapse the middle into a "…" menu.
- Truncate long record names at 240px with a tooltip.
- Wrap in `nav aria-label="Breadcrumb"` with an ordered list.

## Code

`Breadcrumps.razor` in Shared (the file name keeps its historical spelling).
