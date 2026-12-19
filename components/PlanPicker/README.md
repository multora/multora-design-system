# PlanPicker

The plan picker is where an administrator changes the tenant's plan: Essentials, Professional or Enterprise, monthly or annual, priced per location. It sits in the billing dialog.

## Anatomy

| Part | Spec |
|---|---|
| Heading | "Plan", `text-base font-semibold text-primary` |
| Term toggle | Right of the heading: `rounded-lg border-secondary bg-secondary p-0.5`, buttons `h-6 px-2.5 text-sm font-medium`. Pressed: `bg-brand-primary text-brand`; others `text-tertiary` |
| Plan cards | Three across from `sm`, 8px gap. Each: `radius-md`, `border-secondary`, `bg-primary`, `px-3 py-2.5`, 8px gap |
| Current plan | `border-brand bg-brand-primary` and a "Current" chip (`text-xs font-medium text-brand`) |
| Name | `text-sm font-medium text-primary` |
| Price | `text-sm text-secondary tabular-nums`, in CAD, then "per location / month" (or "/ year") in `text-xs text-tertiary` |
| Action | Small default ButtonControl, "Choose Professional", on the plans that aren't current |
| Footnote | `text-sm text-tertiary`: "Annual plans are paid upfront and are 50% off. Prices exclude tax." |

## States

- **Loading:** LoadingIndicator "Loading plans...".
- **Load failed:** an error Banner with a Retry button.
- **No permission:** no buttons, and "Only a Master Administrator or Administrator can change the plan."
- **No subscription yet:** "Start the trial first, then choose a plan."
- **Paused:** a `bg-secondary` box: "Your trial ended without a payment method, so the subscription is paused. Your data is kept." with a Small primary "Resume subscription".
- **Result:** a status line, "You're on Professional.", or an error Banner when it fails.

## Rules

- Prices come from the billing catalog; never write them into a design.
- Choosing a plan moves every payer to it, so the result line says what happened, not just "Saved".

## Code

`Pages/Settings/Billing/BillingPlanPicker.razor` (`TenantId`, `CanChoose`, `OnChanged`).
