# Button

Buttons rank by fill, not size: solid purple, then white with a border, then nothing. Pick the lowest tier that still does the job.

## The ladder

| Variant | Look | Use |
|---|---|---|
| Primary | `bg-brand-solid`, `text-on-brand` | The one action a region exists for. At most one per dialog, pane or page footer. |
| Secondary | `bg-primary`, `border-primary`, `shadow-xs` | Real actions that aren't the main one. Cancel. Dropdown triggers. Toolbar Add. |
| Ghost | no fill until hover | Toolbars, pane headers, row actions, icon buttons. |
| Soft | `bg-brand-primary`, `text-brand` | A contextual Add inside a pane, where solid would compete. Pressed state of a toolbar toggle. |
| Destructive | `bg-error-solid` | Confirm steps only. |
| DestructiveGhost | `text-error`, `bg-error-primary` on hover | Delete inside an edit dialog, far left. |
| Link | `text-brand`, underline on hover | Inline navigation. Never for actions that change data. |

## Choosing a variant

Ask in this order and stop at the first yes:

1. Is it the one thing this dialog, pane or page exists to do (Save, Create, Publish, Import)? **Primary.**
2. Does it destroy data and is this the confirm step? **Destructive.** Inside an edit dialog: **DestructiveGhost**, far left.
3. Is it a real action next to the primary (Cancel, Save draft, Export, Details) or a dropdown trigger? **Secondary.**
4. Is it an Add inside a pane, or the pressed state of a toolbar toggle? **Soft.**
5. Is it in a toolbar, a pane header or a table row, or is it icon-only? **Ghost.**
6. Does it only navigate? **Link.**

Hand-styled `<button>`s with a purple fill, a white bordered look or a brand tint are migrated to `ButtonControl` with Primary, Secondary or Soft. Tabs, list rows, chips and menu rows stay plain buttons: they aren't actions.

## AI actions

Actions that ask Multora's AI to write or suggest something (draft a description, summarize reviews, suggest a corrective action) use one pattern, so people always know when AI is involved.

- **Look:** a Secondary button with the `sparkles` icon before the label. The icon is `text-brand`; the label stays `text-secondary`. Never a solid purple fill: an AI action is rarely the one main action, and the icon already marks it.
- **Label:** "Generate" when the result is obvious from where the button sits (beside an empty description field); otherwise name it ("Generate summary", "Suggest actions").
- **Loading:** the spinner replaces `sparkles` and the label reads "Generating…"; the result appears in place, as a draft the person can edit or discard. Never save AI output without a person accepting it.
- **Disabled:** the icon goes `text-disabled` with the label.
- `sparkles` means AI everywhere. Don't use it for favorites, ratings or "new".

```razor
<ButtonControl Variant="ButtonVariant.Secondary" Label="Generate"
               Icon="@(@<AppIcon Name="sparkles" class="size-3.5 text-brand" />)"
               Loading="_generating" OnClick="GenerateAsync" />
```

## Sizes

Surface sets size; variant sets importance. Never enlarge a button to make it matter more. Every size uses the same 14px / 500 label.

| Size | Height | Use |
|---|---|---|
| Medium | 32 | Default: forms, dialogs, page footers, next to inputs |
| Small | 28 | Toolbars, pane headers, card headers |
| ExtraSmall | 24 | Row actions in tables and lists |
| Large | 36 | Avoid; only touch targets or empty states |

One size per row. Match the neighboring input height. Icon-only buttons are square and match the text buttons beside them.

## Where each goes

| Surface | Pattern |
|---|---|
| Dialog footer | Cancel (secondary), primary right-most, 32px |
| Page footer | Cancel (secondary), Save (primary), 32px |
| Page action bar | Discard (ghost), Save draft (secondary), Publish (primary), 28px |
| Grid toolbar | Add as a secondary split button, ghost icon buttons (detail pane, settings), 28–32px. Primary only for a page-level "New" like New Project. |
| Pane header | Ghost icon buttons, 24px. A soft Add at the bottom of the pane. |
| Card header action | Secondary, 28px, with an icon if it starts a process (Sync from Google). |
| Form submit in a card | Primary, 32px, bottom right, text only |
| Table row | Ghost XS text or a ghost "…" icon that opens a menu |

## Icons

Add one: creating (`+` Add), process actions (sync, export, download), icon-only buttons (with `aria-label`), menu triggers (chevron after the label).

Skip it: footer buttons (Save, Cancel, Delete, Next, Done), icons that repeat the label, primary form submits.

Icon before the label except chevrons and external-link arrows. One icon max. Icons come from the Icons asset group only, at 14px (`icon-sm`) in the label's color. Don't mix icon and no-icon buttons in one group.

## States

Hover one step darker (`bg-brand-solid_hover`, `bg-primary_hover`, `bg-error-solid_hover` for Destructive). Focus: 2px `focus-ring`, 2px offset. Disabled: `bg-disabled`, `text-disabled`. Loading: spinner replaces the leading icon, label stays, width stays, disabled. Pressed (toggles): `aria-pressed`.

## Code

`ButtonControl` (`Variant`, `Size`, `Label` or `ChildContent`, `Icon`, `IconPosition`, `IconOnly` + `AriaLabel`, `OnClick`, `Type`, `Disabled`, `Loading`, `Pressed`, `FullWidth`, `StopPropagation`, `Class`, `Visible`). Split buttons: `ButtonSplitControl`. Full reference in the Code section.

Name the action ("Save changes", "Delete location"). Never OK or Yes.
