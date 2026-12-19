# FilterPopover

The filter popover opens from the Filter button in a grid toolbar. It holds every filter for that grid; the toolbar only shows that filters are on.

## Anatomy

| Part | Spec |
|---|---|
| Panel | 320px, the Menu surface: `bg-primary`, `border-secondary`, `radius-lg`, `shadow-md`, 4px below the Filter button, left-aligned |
| Header | 44px, `px-4`: "Filters" in `label` (14px, 500, `text-primary`) and, once anything is set, "Clear all" as a Link button on the right |
| Rows | `p-4`, stacked 12px apart: a `caption` label above a 32px Select, multi-select or DatePicker, the same as form fields |
| Footer | None. Filters apply as they change. |

## Rules

- Filters apply immediately; the grid updates behind the popover, and the count in the toolbar changes with it.
- When any filter is set, the Filter button shows its pressed state (`bg-brand-primary text-brand`, `aria-pressed="true"`). No count badge, no chips.
- Clear all resets every filter in this popover, not the search text.
- Order filters by how often they're used: status and region first.
- Esc or a click outside closes it; focus returns to the Filter button.

## Code

Open with `aria-haspopup="dialog"` and `aria-expanded` on the Filter button (see GridToolbar). The panel is a `role="dialog"` with the label "Filters". Not built as a shared component yet; `AdvancedSearchBox.razor` holds the current search-and-filter field.
