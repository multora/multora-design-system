# SearchPalette

The search palette is Multora's global search: a 720 × 560 dialog with a search row, type tabs, grouped results and keyboard hints. Ctrl K (⌘K) or the header search button opens it from anywhere.

## Anatomy

| Part | Spec |
|---|---|
| Dialog | Shared `Dialog`, 720 × 560 (max `100vw − 32px`), no footer buttons |
| Search row | 56px, `border-secondary` below: `search` 16px in `fg-tertiary`, the input (`body`, placeholder "Search locations, projects, people…" in `text-quaternary`), a clear button once there's text, and an `Esc` key |
| Type tabs | Underline tabs, 44px: All, then only the types with results, each with an icon and a count in `text-xs text-tertiary` |
| Group header | 32px: chevron (collapsible on All), the type in `caption` `text-tertiary`, the total; "View all n" in `text-brand` when a group is cut short |
| Result row | 40px, `radius-md`, 12px gap: a 24px tile (`bg-tertiary` icon, or initials on `bg-brand-secondary` for people), the name in `text-primary` 500 with the match underlined, the context in `text-xs text-tertiary`, an optional status badge |
| Row states | Hover `bg-primary_hover`; keyboard focus `bg-brand-primary` with a `corner-up-left` hint at the end |
| Footer | 40px hints in `text-xs text-tertiary`: ↑↓ Navigate · ↵ Open · ←→ Filters, and "Only records you can access" on the right |

Keys are 20px chips: `border-secondary`, `bg-primary`, `text-xs` 500 `text-tertiary`.

## States

- **Empty query:** nothing below the tabs.
- **Searching:** the LoadingIndicator, after 200ms.
- **No results:** 40px icon tile, "No results for “query”", one line of advice, and "Search all types" when a tab is active.
- **Failed:** "Search isn't available right now. Your text is kept." with Try again.

## Keyboard

Down from the input moves into the results; Up and Down move between rows; Enter opens; Esc goes back to the input, and Esc again closes. Left and Right switch tabs.

## Code

`MegaSearch.razor` (the header trigger) and `MegaSearchPalette.razor` in `Components/Shared/Search`. Results come from `MegaSearchService`; `MegaSearchState` debounces and drops stale responses. Only records the signed-in user can access are returned.
