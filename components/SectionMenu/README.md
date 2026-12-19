# SectionMenu

The section menu is a 240px column between the rail and the workspace, for a rail item that holds several sections: Organization, and modules such as Financials.

## Anatomy

| Part | Spec |
|---|---|
| Column | 240px (`section-menu-width`), full height, `bg-primary`, `border-secondary` right edge |
| Heading | 56px, so it lines up with the page header: the rail item's name in `heading` (16px, 600, `text-primary`), 16px side padding |
| Group label | `caption` (12px, 500, `text-tertiary`), 12px side padding, 8px above, 4px below. Never uppercase. |
| Row | 32px, 12px side padding, `radius-md`, `body` in `text-secondary`, 8px inset from the column edge |
| Hover | `bg-primary_hover` |
| Active | `bg-brand-primary`, `text-brand`, weight 500. Never a solid purple fill. |
| Focus | 2px `focus-ring`, 2px offset |

## Organization

Directory (Locations, Franchisees, Landlords) · Clients (Clients, Sites) · Users (People, Departments, Groups, Cost center).

## Rules

- One level only. A section with its own sub-views uses tabs in its workspace panel, not a second menu level.
- Hide sections the user can't access; never show them disabled.
- No icons in rows; the rail item already carries the icon.

## Code

Not built yet: Organization pages still use the old sidebar links and a tab bar. Build it as a `nav` with `aria-label` set to the rail item's name, `aria-current="page"` on the active row.
