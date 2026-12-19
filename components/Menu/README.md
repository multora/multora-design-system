# Menu

A dropdown menu is a floating `bg-primary` panel with `border-secondary`, `radius-lg`, `shadow-md` and 4px padding.

## Triggers

A normal button, never primary, because it opens choices instead of committing.

- **Value picker:** secondary button, label is the current value, down chevron after it.
- **Row actions:** ghost icon button with "…", `aria-label` required.
- **Open state:** the trigger holds the pressed fill (`bg-quaternary`) while the menu is open.
- **Split:** the main action on the left half, more options on the chevron half.

## Panel and items

| Part | Spec |
|---|---|
| Panel | `bg-primary`, `border-secondary`, `radius-lg`, 4px padding, `shadow-md`, 200–280px wide |
| Item | 32px, 8px padding, 8px gap, `radius-md`, 14px body in `text-secondary`, 14px icon in `fg-tertiary` |
| Hover / keyboard focus | `bg-primary_hover`, the same for both |
| Group label | `caption` (12px, 500), `text-tertiary`. Never uppercase. |
| Shortcut | right-aligned, `text-quaternary` |
| Selected | check at the right in `text-brand`. Radio groups use the same check. Never a purple fill. |
| Destructive | `text-error`, last, below a separator |
| Disabled | `text-disabled`, skipped by the keyboard |
| Submenu | right chevron at the end, opens to the side on hover or →. |
| Offset | 4px below the trigger, left-aligned (right-aligned for icon triggers) |

## Rules

- Options with icons and a single pick (a module, a sort order) follow MenuSelect: the trigger shows the picked icon and label.
- Past about 7 items, add group labels or a submenu.
- No primary-styled items inside a menu. Items are labels, not buttons with chrome.
- Choice menus close on pick; checkbox menus stay open (`KeepOpen`).
- Keyboard: ↑ ↓ move, Enter or Space picks, → opens a submenu, Esc closes and returns focus to the trigger.
- Motion: in 120ms ease-out (fade, scale .96 to 1, 4px toward the trigger), out 80ms.

## Code

`DropDownMenu` (`Label`, `TriggerVariant`, `TriggerSize`, `TriggerIcon`, `IconOnly` + `AriaLabel`, `ShowChevron`, `Align`, `Side`, `CloseOnSelect`, `WidthClass`) with `DropDownMenuItem` (`Mode` = Action | Choice | Checkbox, `Kind` = Default | Destructive, `Icon`, `Shortcut`, `Checked`, `Disabled`, `KeepOpen`), `DropDownMenuLabel`, `DropDownMenuSeparator` and `DropDownMenuSub`.
