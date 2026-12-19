# DataGrid

Tables carry most of Multora, so they use all three ladders: header `caption` (12px, 500) in `text-tertiary`, cells `text-secondary` 400, the name column `text-primary` 500.

- Rows 40px. Header line `border-secondary`; row lines `border-tertiary`.
- Hover `bg-primary_hover`. Selected `bg-brand-secondary`, no left bar.
- Headers are sentence case in `caption` (12px, 500). No uppercase, no letter-spacing.
- Numbers right-aligned with `tabular-nums`. Missing data is an em dash in `text-quaternary`.
- Multi-sort shows a numbered chip and an arrow next to the header label. Column menus are a ghost kebab in `fg-quaternary`.
- Status column: an 8px dot with a tooltip, or a badge. Never color alone.
- Toolbar above every grid: Search + Filter on the left; Add (split), detail-pane toggle and grid settings on the right.
- **Two-line cell:** table cells inside cards that show a two-line name (a name over its subheading, such as a location over its city) use `px-4 py-3`. The name is `text-sm font-medium text-primary`, the subheading `text-sm text-tertiary`, stacked with `gap-0`.

  ```razor
  <td class="px-4 py-3"><div class="flex flex-col gap-0"><span class="text-sm font-medium text-primary">Port Credit</span><span class="text-sm text-tertiary">Mississauga</span></div></td>
  ```
- **Row click opens a detail dialog** over the dimmed grid (see DetailPane); the row stays `bg-brand-secondary` behind it. The split view with a side pane is kept only for working through many records in a row.
