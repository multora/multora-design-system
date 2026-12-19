# InboxMenu

The Inbox menu drops from the Inbox button in the page header: work assigned to this user from Audits, Projects and LMS, newest first, with Unread and All tabs.

## Anatomy

| Part | Spec |
|---|---|
| Panel | 400 × 560 (max viewport − 96px), the Menu surface: `bg-primary`, `border-secondary`, `radius-lg`, `shadow-md`, right-aligned under the trigger |
| Header | 52px: "Inbox" in `heading`, then Mark all as read (ghost, `check`) and a settings icon button |
| Tabs | Underline tabs, 40px: Unread with a count pill (18px, `bg-brand-primary text-brand` when selected, `bg-tertiary text-secondary` otherwise) and All |
| Row | Unread dot (8px `bg-brand-solid`), a 28px module tile (`bg-tertiary`, `fg-tertiary` icon), then three lines: the title (`text-primary` 500 when unread, `text-secondary` when read), what happened (`text-xs text-secondary`), the context (`text-xs text-tertiary`). Time on the right in `text-xs text-tertiary`. |
| Row hover | `bg-primary_hover`; the time swaps for a small Mark as read / Mark as unread icon button |
| Footer | 44px, `bg-secondary`, `border-secondary` above: "View all" in `text-brand` with `chevron-right`, opens the Inbox page |

## States

- **Loading:** LoadingIndicator "Loading inbox…".
- **Empty:** 40px round tile with `check`, "You're all caught up" (Unread) or "Nothing here yet" (All), and one line: "New assignments from Audits, Projects and LMS show up here."
- **Error:** "The inbox couldn't be loaded." in `text-error` with Try again.

## Rules

- Opening a row marks it read and goes to the record.
- Rows read while the menu is open stay on the Unread tab until it closes, so nothing jumps under the pointer.
- The trigger's `aria-label` carries the count: "Inbox, 9 unread". No pulsing badge.

## Code

`Components/Shared/Inbox/InboxMenu.razor`, built on `DropDownMenu` with `InteractiveContent`. The count refreshes when the menu opens and on every page change; there's no timer.
