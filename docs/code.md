# Code

How the design system maps to the Blazor components in `multora/Components/Shared`. All use the semantic Tailwind utilities from `theme.css`.

## ButtonControl

| Parameter | Type | Default |
|---|---|---|
| `Variant` | Primary, Secondary, Ghost, Soft, Destructive, DestructiveGhost, Link | Secondary |
| `Size` | ExtraSmall (24), Small (28), Medium (32), Large (36) | Medium |
| `Label` / `ChildContent` | string / RenderFragment | |
| `Icon`, `IconPosition` | RenderFragment, Before / After | Before |
| `IconOnly`, `AriaLabel` | bool, string. An icon-only button needs `AriaLabel`. | false |
| `OnClick` | EventCallback&lt;MouseEventArgs&gt; | |
| `Type` | Button, Submit, Reset (`AppButtonType`) | Button |
| `Disabled`, `Loading` | bool. Loading swaps the icon for a spinner and disables. | false |
| `Pressed` | bool? for toggles; null means not a toggle | null |
| `FullWidth`, `StopPropagation`, `Class`, `Visible` | bool, bool, string, bool | |
| Other attributes | forwarded to the `button` | |

`ButtonSplitControl` takes the same `Variant`, `Size`, `Label`, `Icon`, `IconPosition`, `OnClick` and `Type`, plus the menu content for the chevron half. Enums live in `ButtonEnums.cs`.

## Dialog

| Parameter | Notes |
|---|---|
| `Visible` / `VisibleChanged` | use `@bind-Visible` |
| `Header`, `Message` (or `HeaderTemplate`, `MessageTemplate`, `ContentTemplate`) | title and description |
| `Type` | Delete, Deactivate, Check, Warning, Info (`DialogType.cs`) |
| `Size` | Small 384, Medium 448, Large 512, XLarge 672 (`DialogSize.cs`) |
| `ConfirmLabel`, `OnConfirm`, `ConfirmVariant`, `PrimaryLoading`, `ConfirmDisabled` | the one primary. These are the canonical names: most dialogs use them. |
| `PrimaryLabel`, `OnPrimary` | aliases (`OnPrimary` takes `MouseEventArgs`); they win when both are set. Don't mix them with the Confirm names in one dialog. |
| `FormId` | id of an `EditForm` in the body; the primary submits it |
| `CancelLabel`, `OnCancel`, `ShowCancel` | default "Cancel" |
| `DangerLabel`, `OnDanger` | destructive ghost, far left |
| `FooterTemplate`, `AdditionalActions` | custom footers (wizards) |
| `ShowCloseIcon`, `DismissOnOverlay`, `CloseOnEscape` | close behavior |

```razor
<Dialog @bind-Visible="_show" Header="Edit location"
        ConfirmLabel="Save changes" FormId="loc-form"
        PrimaryLoading="_saving">
    <EditForm id="loc-form" Model="_model" OnValidSubmit="SaveAsync"> … </EditForm>
</Dialog>
```

Header, body and footer are each `px-4 py-3`: the header `flex items-center justify-between gap-3 min-h-12 px-4 py-3 border-b border-secondary`, the body `flex flex-col gap-3 px-4 py-3`, the footer `flex justify-end gap-2 px-4 py-3 bg-secondary border-t border-secondary`.

Mount dialogs in the page, not inside an element with `overflow-hidden` or a transform, or the fixed overlay clips.

## DropDownMenu

`DropDownMenu` (`Label`, `TriggerVariant`, `TriggerSize`, `TriggerIcon`, `TriggerIconPosition`, `IconOnly`, `AriaLabel`, `ShowChevron`, `Align` Start/End, `Side` Bottom/Top, `CloseOnSelect`, `WidthClass`, `Disabled`) holds `DropDownMenuItem` (`Label`, `Icon`, `Shortcut`, `Mode` Action/Choice/Checkbox, `Kind` Default/Destructive, `Checked`, `Disabled`, `KeepOpen`, `OnClick`), `DropDownMenuLabel`, `DropDownMenuSeparator` and `DropDownMenuSub`. Enums live in `MenuEnums.cs`.

## AppIcon

`Shared/AppIcon.razor` renders an `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">` and fills it with the icon's paths from the static `Icons` dictionary in `Shared/AppIcon.razor.cs`, keyed by file name (case-insensitive). An unknown name renders an empty icon.

| Parameter | Notes |
|---|---|
| `Name` | the icon's file name without `.svg`, e.g. `search`, `chevron-down` |
| `CSS` | classes for the `<svg>`: size and color, e.g. `size-4 text-fg-quaternary` |
| any other attribute | forwarded to the `<svg>`: `aria-label`, `role`, `width`, `height` |

```razor
<AppIcon Name="plus" CSS="size-3.5" />
<AppIcon Name="chevron-left" CSS="@($"size-4 transition-transform duration-200 {(collapsed ? "rotate-180" : "")}")" />
```

The icon is `aria-hidden` by default; give it an `aria-label` and `role="img"` only when it stands alone without text. Size with `size-4` (nav, tabs) or `size-3.5` (buttons, menus, inputs); color with `text-*` or `text-fg-*`. To add an icon: copy the `<path>` elements from its asset file into `AppIcon.Icons` (in `AppIcon.razor.cs`) under its file name. Don't paste SVG into components or import another icon library.

## Card

```razor
<div class="bg-primary">
  <div class="flex items-center justify-between gap-2 px-4 py-3 border-b border-secondary">
    <h2 class="text-sm font-medium text-secondary">Title</h2>
  </div>
  <div class="flex flex-col gap-3 px-4 py-3">…</div>
</div>
```

- Header and body both use `px-4 py-3` (16px × 12px). The header is 44px (the 20px title line plus 12px above and below) with a `border-secondary` line below; header buttons and sub tabs take `-my-1` so they sit in that height instead of stretching it. The body stacks with `gap-3`.
- Card titles are `text-sm font-medium text-secondary`, on every card. Page, dialog and full-width panel headings keep `heading` or `display-heading`.
- Use the semantic tokens (`bg-primary`, `text-secondary`). No outer border, no shadow and never `p-4` on cards; the card sits on `bg-secondary`.
- Square corners: no `rounded-*` class on cards. Empty states inside a card keep 32px; a form inside a card uses `p-4`.

## Type

| Style | Classes |
|---|---|
| Major heading (page title, dialog title, detail-pane record name) | `font-display text-base font-semibold text-primary` |
| Heading (panel, section, empty state) | `text-base font-semibold text-primary` |
| Card and chart titles | `text-sm font-medium text-secondary` |
| Body, help text | `text-sm` (`text-secondary`; help text `text-tertiary`) |
| Buttons, tabs, name column | `text-sm font-medium` |
| Field labels, grid headers, KPI labels, badges | `text-xs font-medium text-tertiary` |
| Metadata | `text-xs text-tertiary` or `text-quaternary` |
| KPI values | `text-metric font-semibold tabular-nums` (`--text-metric: 24px / 32px` in `theme.css`) |

`font-display` uses `--font-display` from `theme.css`, which resolves to Inter until Inter Tight is self-hosted in `wwwroot/fonts/inter-tight/` and `--font-display` points at it. Inputs that grow to 16px on phones keep `text-base sm:text-sm`, so iOS doesn't zoom on focus. No `uppercase` or `tracking-*`.

## Charts

The chart palette holds hex copies of the theme colors: `Primary` brand-700 for single series, `Series` (eight colors in fixed order) for categories, plus `Positive`, `Warning`, `Critical`, `Neutral`, `Comparison`, `Muted` and `Grid`. See the Data visualization section.

## Tailwind animations

The tokens and the rules for when to use each are in the Motion section.

```js
// theme, keyframes and animation
'fade-in':    { from: { opacity: 0 } },
'fade-out':   { to:   { opacity: 0 } },
'dialog-in':  { from: { opacity: 0, transform: 'translateY(8px) scale(.96)' } },
'dialog-out': { to:   { opacity: 0, transform: 'scale(.98)' } },
'menu-in':    { from: { opacity: 0, transform: 'translateY(-4px) scale(.96)' } },
'menu-out':   { to:   { opacity: 0, transform: 'scale(.97)' } },
'slide-in':   { from: { transform: 'translateX(100%)' } },
'slide-out':  { to:   { transform: 'translateX(100%)' } },
'toast-in':   { from: { opacity: 0, transform: 'translateY(8px)' } },
'row-highlight': { from: { backgroundColor: 'var(--color-bg-brand-primary)' } },

'dialog-in 200ms cubic-bezier(.16,1,.3,1) both'
'dialog-out 150ms cubic-bezier(.4,0,1,1) both'
'menu-in 120ms cubic-bezier(.16,1,.3,1) both'
'menu-out 80ms cubic-bezier(.4,0,1,1) both'
'slide-in 250ms cubic-bezier(.16,1,.3,1) both'
'slide-out 200ms cubic-bezier(.4,0,1,1) both'
'toast-in 200ms cubic-bezier(.16,1,.3,1) both'
'row-highlight 1000ms cubic-bezier(.4,0,1,1) both'

// easing for transitions (rail drawer, toggles, progress)
'ease-in-out': 'cubic-bezier(.65,0,.35,1)'
```

These are in `theme.css` as `--animate-*` variables with their `@keyframes`, in a separate `@theme static` block after the main `@theme` (added Oct 23, 2026). `static` makes Tailwind always emit them; in a plain `@theme` block it drops variables and keyframes that no class uses yet. The `--ease-*` entries replace Tailwind's default `ease-in`, `ease-out` and `ease-in-out` curves.

The `--duration-*` values are CSS variables only: Tailwind v4 has no duration namespace, so there is no `duration-fast` class. In markup use `duration-100`, `duration-150`, `duration-200`, or `duration-(--duration-fast)`.

Use the animations with data state, plus reduced motion:

```html
class="data-[state=open]:animate-dialog-in data-[state=closed]:animate-dialog-out motion-reduce:animate-none"
```

## Blazor exit animations

A component removed from the tree can't animate out. Keep it rendered with `data-state="closed"` until the exit finishes, then remove it.

**Status: not built yet.** No component uses this pattern today; the only animation class in use is `animate-menu-in` (in `LocationsPage`). `Dialog`, `DropDownMenu` and toasts should adopt it.

```csharp
private bool _render, _closing;

protected override void OnParametersSet()
{
    if (Visible) { _render = true; _closing = false; }
    else if (_render && !_closing) _ = ExitAsync();
}

private async Task ExitAsync()
{
    _closing = true;
    StateHasChanged();
    await Task.Delay(150);   // match the exit duration
    _render = false;
    _closing = false;
    StateHasChanged();
}

// markup: @if (_render) { ... }
// on overlay and panel: data-state="@(_closing ? "closed" : "open")"
```

This also covers parents that set `Visible = false` after a successful save, so the exit always plays.

## theme.css changes applied (Oct 23, 2026)

1. The brand scale holds the violet values; `bg-brand-solid`, `fg-brand-primary`, `text-brand-tertiary` and `border-brand_alt` use brand-700 (#6927da), hover brand-800.
2. The duplicate, unused first `--color-violet-*` set is removed.
3. `text-success-primary` → success-700 and `text-warning-primary` → warning-700 for 14px contrast.
4. New `text-brand` utility: brand-700 light, brand-400 dark.
5. Every color is written in `oklch()`.
6. New `--text-metric` size (24px / 32px) for KPI values.
7. Motion tokens: `--ease-out`, `--ease-in`, `--ease-in-out`, `--duration-*` and the ten `--animate-*` entries with their `@keyframes`, in a `@theme static` block, so `animate-dialog-in`, `animate-menu-out` and the rest are real utilities.
8. `--color-text-error-primary` (light) → error-700: error text is 6.0:1 on `bg-error-primary`.


## app.css changes applied (Oct 23, 2026)

- Inter self-hosted (`@font-face`, `--font-inter`); the wordmark uses `'museo'` 700.
- Tab accent → `var(--color-text-brand)`; every hex, `rgb()` and `oklch()` value → a theme variable; `font-size: 14px` → `var(--text-sm)`.
- A global `prefers-reduced-motion` rule shortens every animation and transition to near zero.

## Migration status

Raw palette classes, uppercase labels, inline SVGs and hand-styled action buttons are migrated everywhere except Audits and Projects. Text was migrated to `text-sm` under the earlier one-size rule; moving it onto the current size ladder (headings, major headings, labels, badges, metadata) is still to do. What's left on purpose: icons not yet in the library, custom drawings and spinners; about 250 plain `<button>`s that are tabs, rows, chips or links; the RichTextEditor toolbar; the Fiscal Periods color-picker swatches.
