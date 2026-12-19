# Tabs

Tabs switch views inside one module: label weight 500, inactive `text-tertiary`, active `text-brand` with a 2px `border-brand` underline.

- Underline tabs sit at the top of a workspace panel on `bg-primary` with a `border-secondary` bottom line. Each tab is 44px high with 12px side padding (`h-11 px-3`) and an 8px gap between icon and label; tabs sit side by side with no gap.
- Icons are optional but all-or-nothing within one tab bar. Directory, Users and LMS use icons; Audits and Reviews don't.
- **Sub tabs** are an attached segmented button group for a lighter switch inside a card or panel (Stores / Course gaps, Activity / Reminders, Courses / Guides):
  - **Group:** `inline-flex gap-0`, `role="tablist"`. A row of buttons joined edge to edge; no outer track, no padding around the group.
  - **Tab:** a `button` with `role="tab"` and `aria-selected`: `h-7 px-3 text-sm font-medium whitespace-nowrap` (28px, 12px sides, 14/20, 500).
  - **Borders:** every tab has a 1px `border-primary` border; tabs after the first drop their left border (`border-l-0`) so neighbours share one line.
  - **Corners:** the first tab `rounded-l-md` (6px left), the last `rounded-r-md` (6px right), middle tabs square.
  - **Unselected:** `bg-primary text-secondary shadow-xs`; hover `bg-primary_hover`.
  - **Selected:** `bg-brand-primary text-brand`, border stays `border-primary`, no shadow. Flat, like the brand badge, never a solid fill.
  - **Focus:** 2px `focus-ring`, 2px offset.
  - **Count:** optional, after the label with a 6px gap: `text-xs font-medium text-tertiary` (`text-brand` when selected).
  - **Keyboard:** ← → move between tabs; only the selected tab has `tabindex="0"`, the others `-1`.
  - **In a card header,** add `-my-1` so the 28px group doesn't grow the 44px header.

  ```html
  <div role="tablist" class="inline-flex">
    <button role="tab" aria-selected="true" class="h-7 px-3 text-sm font-medium border border-primary rounded-l-md bg-brand-primary text-brand">Stores</button>
    <button role="tab" aria-selected="false" class="h-7 px-3 text-sm font-medium border border-l-0 border-primary rounded-r-md bg-primary text-secondary shadow-xs hover:bg-primary_hover">Course gaps</button>
  </div>
  ```
- **Page-level view switch** (Manage / My learning): the same component, with `aria-pressed` on each button in place of the tab roles, because it switches the whole page rather than a panel.
- Never more than one underline tab bar on screen. A detail pane's tabs (About, Notes, User Access) are the one allowed second bar.
