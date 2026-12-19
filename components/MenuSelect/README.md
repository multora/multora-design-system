# MenuSelect

A choice menu whose options each carry an icon, for picking one value where the icon helps people scan: a module, a sort order, a view. It is a `DropDownMenu` with `DropDownMenuItem Mode="Choice"` and an `Icon` on every item (an `AppIcon`).

## Trigger

- Secondary button showing the picked option: its 14px icon in `fg-tertiary`, its label, then a `chevron-down` in `fg-quaternary`.
- Open: the trigger holds the pressed fill (`bg-quaternary`) and `aria-expanded="true"`.
- When the context needs it, prefix the label ("Sort: Recently updated"); otherwise a group label inside the menu names the choice.

## Options

| Part | Spec |
|---|---|
| Panel | As Menu: `bg-primary`, `border-secondary`, `radius-lg`, 4px padding, `shadow-md`, 200–280px |
| Group label | `caption` (12px, 500), `text-tertiary`, naming the choice ("Module", "Sort by") |
| Item | 32px, 8px padding, 8px gap, `radius-md`; 14px icon in `fg-tertiary`, label `body` in `text-secondary` |
| Picked | check at the right in `text-brand`; label `text-primary` at 500; icon `fg-secondary`. Never a purple fill. |
| Hover / focus | `bg-primary_hover` |

## Rules

- All options in a group have an icon, or none do. Use the icon that means the same thing elsewhere (the Iconography table): a module's sidebar icon, `clock` for recent, `calendar` for dates.
- One pick per group; picking closes the menu and updates the trigger.
- Up to about 7 options; more than that is a Select with filtering.
- Keyboard: focus starts on the picked option; ↑ ↓ move, Enter or Space picks, Esc closes.
- Roles: `menuitemradio` with `aria-checked` on each option.

## Code

```razor
<DropDownMenu Label="@_sort.Label" ShowChevron="true"
              TriggerIcon="@(@<AppIcon Name="@_sort.Icon" class="size-3.5" />)">
    <DropDownMenuLabel>Sort by</DropDownMenuLabel>
    @foreach (var s in Sorts)
    {
        <DropDownMenuItem Mode="Choice" Label="@s.Label"
                          Icon="@(@<AppIcon Name="@s.Icon" class="size-3.5" />)"
                          Checked="@(s == _sort)" OnClick="@(() => _sort = s)" />
    }
</DropDownMenu>
```
