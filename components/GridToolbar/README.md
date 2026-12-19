# GridToolbar

Every grid has the same 48px toolbar above it: find things on the left, change the view and add on the right.

## Layout

- **Left:** one search field with the Filter button attached. No filter chips: the Filter button's pressed state shows that filters are on, and its popover lists and clears them.
- **Search with filter:** a single 320px field (`w-80 max-w-full`), 30px high, flat (no shadow):
  - **Field:** `flex min-w-0 items-center gap-2 rounded-md border border-primary bg-primary pl-2.5 text-sm text-primary focus-within:ring-2 focus-within:ring-inset focus-within:ring-brand`, with a visually hidden `<label>`.
  - **Icon:** `search` at 17px (`size-4.25 flex-none text-quaternary`).
  - **Input:** `type="search"`, `block min-w-0 flex-1 border-0 bg-transparent p-0 text-sm leading-6 text-primary placeholder:text-placeholder focus:outline-none focus:ring-0`.
  - **Filter:** after a `border-l border-secondary` divider, a 28px ghost button: `h-7 px-2.5 rounded-md text-sm font-medium text-primary`, `list-filter` at 14px, label "Filter", `aria-haspopup="dialog"`. Hover `bg-secondary_hover`; open `aria-expanded:bg-quaternary`; when filters are applied `aria-pressed="true"` gives `bg-brand-primary text-brand`, and the chips beside it list them. No count badge.
- **Right** (`role="group"`), in this order, 8px apart:
  - **Add split button:** `h-7 px-2.5 rounded-md rounded-r-none border border-primary bg-primary text-sm font-medium text-primary`, `plus` at 14px, hover `bg-secondary_hover`, active `bg-quaternary`, no shadow. The chevron half is `w-6 -ml-px rounded-l-none` with a 12px chevron at 70% opacity, `aria-haspopup="menu"`. A page-level "New project" may be Primary; nothing else in the toolbar is.
  - **Divider:** a 1px `border-secondary` line, 20px high.
  - **Detail-pane switch** (`role="switch"`, `aria-label="Show detail pane"`): a 40 × 12px track (`rounded bg-quaternary border border-primary`) with a 28px knob (`rounded-md bg-primary shadow-sm`) holding the 16px `eye` in `text-quaternary`. On: the knob slides right (150ms), the eye turns `text-brand` and the track `bg-brand-secondary` with `border-brand`.
  - **Divider.**
  - **Delete:** a 32px icon button (`size-8 rounded-md text-quaternary`, `trash-2` at 16px), hover `bg-error-secondary text-error-primary_hover`. Hidden until rows are selected.
- 12px side padding, 8px between controls, `border-secondary` bottom line.

## Bulk actions

When rows are selected, a 40px bar appears under the toolbar in `bg-brand-primary`: "3 selected" in `text-secondary` 500, ghost XS actions, destructive ones in `text-error`, and Clear on the right. It never replaces the toolbar, so search and filters stay visible.

## Rules

- Search filters as you type after 250ms; it searches the visible columns and says what it searched in its placeholder when that's not obvious ("Search name or number").
- Filters open as a popover from the Filter button; applied filters show as the button's pressed state (`bg-brand-primary text-brand`), and the popover lists them with Clear all.
- Toolbar buttons are 28px (Small); the search field is 30px because the 28px Filter button sits inside its border.
- Phone width: search full width on its own row; icon buttons collapse into a "…" menu.
