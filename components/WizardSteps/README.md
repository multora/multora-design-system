# WizardSteps

Wizards break a long setup (imports, onboarding, a new tenant) into 3–6 steps, listed vertically on the left with the current step's form on the right.

## Anatomy

A 240px step list on `bg-secondary` with `border-secondary` on the right. Each step: a 24px marker (a dot, or `circle-check` once done), the step name in `label` weight, and one line of status in `meta` (12px, `text-tertiary`). A 2px line joins the dots.

| State | Dot | Name | Line below |
|---|---|---|---|
| Done | the `circle-check` icon at 24px in `text-brand` (2px stroke) | `text-secondary` | `fg-brand-secondary` |
| Current | `bg-primary`, 2px `border-brand` ring | `text-brand` | `bg-quaternary` |
| Upcoming | `bg-primary`, 1px `border-primary` | `text-tertiary` | `bg-quaternary` |

## Rules

- **Step content (right side):** `px-4 py-3` (16px × 12px), stacking with `gap-3`; the footer is its own `px-4 py-3` row with a `border-secondary` line above.
- Footer: Back (ghost, left); Save and exit (secondary) and Continue (primary) on the right. The last step's primary names the result ("Import 240 rows").
- Done steps are links back; upcoming steps aren't clickable until reached.
- Each step's status line says what was decided ("9 of 9 matched"), so the list doubles as a summary.
- On phones the list collapses to "Step 3 of 4 · Review rows" above the form.
- The line fill animates 500ms ease-in-out when a step completes; nothing else moves.

## Code

`WizardStepsSidebar.razor` and `ImportWizardPage.razor`. Done steps render `<AppIcon Name="circle-check" class="size-6 text-brand" />`. The list is an `ol` with `aria-current="step"` on the current item.
