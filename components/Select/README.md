# Select

Selects pick from a list: one value or several, sized and colored like Input.

## Anatomy

Trigger: 32px, `bg-primary`, `border-primary`, `radius-md`, value in `text-primary`, placeholder in `text-placeholder`, 14px `chevron-down` in `fg-tertiary`. Popup: `bg-primary`, `border-secondary`, `radius-lg`, `shadow-md`, 4px padding, 32px options, max 8 visible rows then scroll. Hover `bg-primary_hover`; selected `text-brand` with a `check` on the right. Multi-select values are chips (`bg-tertiary`, `text-secondary`, `radius-sm`) with a remove button.

## Rules

- **Fewer than 6 options that should all be visible:** radios. **6 or more:** Select. **Over 15:** turn on filtering (`AllowFiltering="true"`).
- Label above (Input rules). Placeholder names the action: "Select regions", not "Please choose…".
- Region pickers, people pickers and anything over 50 items: a multi-select with filtering and "Select all" off.
- Show at most 3 chips, then "+4 more".
- Popup motion: fade + scale .96, 120ms in, 80ms out.
- Override only colors and radius through tokens.

## Accessibility

Give the listbox a visible label with `for`/`id` or `aria-labelledby`. Arrow keys move, Enter selects, Escape closes.
