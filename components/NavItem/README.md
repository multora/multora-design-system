# NavItem

The rail: Multora's main navigation. An 88px column on `bg-tertiary` with a `border-secondary` right edge, one item per module, each a 20px icon over a 12px label.

## Rail item

| Part | Spec |
|---|---|
| Item | 72px wide, `padding: 2px 0 4px`, `rounded-lg` (8px), 1px transparent border, icon over label with a 2px gap; items 4px apart |
| Icon | 20px in a 32px square, `currentColor` |
| Label | `text-xs` 12/16, weight 500, one word where possible ("Compliance", full name in the tooltip and page title) |
| Default | `text-secondary` icon and label |
| Hover | `bg-quaternary` fill on the whole item |
| Active | comes forward one layer around icon **and** label: `bg-primary`, `border-primary`, `shadow-xs`, `text-brand` icon and label. Never a solid purple fill. |
| Focus | 2px `focus-ring`, 2px offset |

## Order

Tenant logo (32px tile in a 56px header) · **Dashboard, Scorecards, Compliance** · divider · **Audits, Reviews, Financials, Projects, LMS** · spacer · divider · **Organization** · account avatar.

- The top group answers "how are my stores doing?"; the middle group is where the work happens.
- **Modules are products, not topics.** Hide the ones an account didn't buy (hidden, not disabled), so most tenants see fewer items.
- **Organization** folds Directory, Clients and Users into one item. It opens a 240px section menu (`bg-primary`, `border-secondary` right edge, 56px heading) grouped as Directory (Locations, Franchisees, Landlords) · Clients (Clients, Sites) · Users (People, Departments, Groups, Cost center). Active row: `bg-brand-primary`, `text-brand`, weight 500.
- A module that needs its own sections (Financials › Food cost, Labour cost) uses the same 240px section menu, giving three columns: rail, section menu, workspace.
- Dividers: 48px wide, `border-secondary`, 6px above and below.

## Icons

| Item | Icon |
|---|---|
| Dashboard | `house` |
| Scorecards | `gauge` |
| Compliance | `shield-check` (the only checkmark in the rail) |
| Audits | `file-search` |
| Reviews | `message-square-heart` |
| Financials | `coins` |
| Projects | `workflow` |
| LMS | `graduation-cap` |
| Organization | `building-2` |

## Screen sizes

| Width or height | Rail |
|---|---|
| 1024px and up | Labels on |
| 768–1023px | Labels hidden; the module name is the tooltip and `aria-label` |
| Under 768px | Rail hidden; a menu button in the page header opens it as a drawer, labels on |
| Under 620px tall | Labels hidden, tooltips take over |

## Header and account

- The rail header and the page title band are both 56px, so one line runs across.
- The **region selector moves to the page header**, before search: a secondary 32px button ("All regions" + `chevrons-up-down`). The header's right side is always region selector · search · Inbox (see the Shell section).
- Account avatar at the bottom: 32px, initials on `bg-brand-secondary` in `text-brand`. It opens the account menu: Settings · Switch tenants, Import wizard · Sign out (destructive, last).
- Integrations is a page inside Settings, not a rail item.

## Staff console

Multora staff use the same rail and item spec with their own items (Tenants, CRM, Billing, Platform users).

## Don'ts

- No `text-quaternary` in the rail: it fails contrast on `bg-tertiary`.
- No badges or counts on rail items unless they mean work waiting for this user.
- No second level of items inside the rail; sections go in the section menu.
