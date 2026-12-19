# PageHeader

The page header is the 56px band at the top of every page: the page title on the left and, on the right, always in this order, region selector · search · Inbox.

## Anatomy

| Part | Spec |
|---|---|
| Band | 56px (`header-height`), `bg-secondary`, no border. Lines up with the rail header so one line runs across. |
| Title | `display-heading` in `text-primary`, 32px from the rail (or the section menu). One `h1` per page. A breadcrumb trail, when there is one, replaces the plain title. |
| Region selector | Secondary 32px button: the current scope ("All regions") + `chevrons-up-down`. Opens a searchable multi-pick multi-select. |
| Search | 240px field-style button: `search`, "Search", and `Ctrl` `K` keys in `text-tertiary`. Opens the SearchPalette. Collapses to a 32px icon button on narrow screens. |
| Inbox | 32px secondary icon button (`inbox`) with an 8px `bg-brand-solid` dot on its top-right corner while anything is unread. Opens the InboxMenu. |
| Page actions | Primary page-level actions ("New project") sit below the header, in the workspace toolbar, never in the band. |

Items on the right are 8px apart.

## Rules

- The right side is the same on every page, so people always know where scope, search and Inbox live.
- The region selector sets the data scope for the whole page; toolbars filter within it.
- Under 768px: the menu button opens the rail as a drawer, the title stays, search collapses to its icon, Inbox stays.

## Code

`MainLayout.razor`: the title comes from each page through `<SectionContent SectionId="TopBar">`; the right side is `MegaSearch` and `InboxMenu`. **Not yet in code:** the region selector still sits in the old 208px sidebar; it moves to the header before search.
