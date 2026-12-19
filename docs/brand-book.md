_Last updated: 2026-12-19_

# Multora Design System Open Source

The rules every Multora screen, component and module follows. Built from `theme.css` (Tailwind v4) and the running app. When a new component is designed, it starts here.

This is the open-source edition of the Multora Design System. Its icons are [Lucide](https://lucide.dev) (ISC); everything else (tokens, type rules, components, guidelines) matches the Multora app. See **Licence** at the end.

## The idea in one line

**A short type scale. Hierarchy comes mostly from text color, weight and background; size is reserved for headings, small print and KPIs.**

Multora reads at 14px. Headings step up to 16px, labels, badges and metadata step down to 12px, and KPI values are 24px. Everything else comes from three ladders: text tiers, weights and background layers.

## Principles

1. **Four sizes, each with one job.** Body, controls and help text are `text-sm` (14px / 20px). Headings are `text-base` (16px / 24px). Labels, badges and metadata are `text-xs` (12px / 18px). KPI values are `text-metric` (24px / 32px). No `text-lg`, `text-xl` or display sizes anywhere else in the app.
2. **Hierarchy is a color tier.** Within a size, make something matter more by moving it up the text ladder, and quieter by moving it down. Don't resize ordinary text to change its importance.
3. **Weight is the second lever.** Three weights only: 600 for headings, 500 for labels and actions, 400 for everything else.
4. **Background layers set depth.** The rail sits at the back, the page canvas in the middle, panels at the front. Nothing gets a shadow unless it floats.
5. **One accent, used sparingly.** Purple (`#6927da`) marks only what is active, selected, focused, or the single primary action in a region.
6. **Semantic color means state.** Green, amber and red only ever say good, caution and bad. They are not decoration and not a second accent.
7. **Compact by default.** 4px grid, 32px controls, 40px rows. Surface sets size; importance comes from variant.
8. **Cards are flat.** A card is content, not a container to notice: a white surface on the gray canvas with no border, no shadow and square corners, so it sits at the same level as the content around it. The background step is its only edge. Borders are for controls and panel edges; shadows are for things that float.

## Text ladder

| Tier | Token | Light | Use it for |
|---|---|---|---|
| 1 | `text-primary` | #111827 | The thing itself: page and panel titles, record names, KPI values |
| 2 | `text-secondary` | #374151 | Default reading text: cells, values, body, nav items |
| 3 | `text-tertiary` | #4b5563 | Labels and context: field labels, grid headers, KPI labels, subtitles |
| 4 | `text-quaternary` | #6b7280 | Hints, timestamps, the em dash for missing data |
| accent | `text-brand` | #6927da | Active nav, active tab, links, selected-state text |

**How to read a screen:** a KPI tile is label (`caption`, tier 3) over value (tier 1, `metric`) over note (`meta`, tier 3). A table is header (`caption`, tier 3) over cells (tier 2, 400) with the name column at tier 1, 500. A panel is title (`heading`, tier 1) over subtitle (tier 3, 400).

## Size ladder

| Style | Tailwind | Size / line | Weight | Use it for |
|---|---|---|---|---|
| `display-heading` | `font-display text-base font-semibold` | 16 / 24 | 600 | Major headings: page title, dialog title, detail-pane record name. Inter Tight. |
| `heading` | `text-base font-semibold` | 16 / 24 | 600 | Panel, section and empty-state titles. Card and chart titles are `text-sm font-medium text-secondary`. |
| `body` | `text-sm` | 14 / 20 | 400 | Cells, values, descriptions, help text, menu items, nav items, tooltips |
| `label` | `text-sm font-medium` | 14 / 20 | 500 | Buttons, tabs, active nav item, the name column |
| `caption` | `text-xs font-medium` | 12 / 18 | 500 | Field labels, grid headers, KPI labels, menu group labels, badges |
| `meta` | `text-xs` | 12 / 18 | 400 | Timestamps, counts, context lines, status lines, axis labels |
| `metric` | `text-metric font-semibold tabular-nums` | 24 / 32 | 600 | KPI values only |

## Weight ladder

| Weight | Style | Use it for |
|---|---|---|
| 600 | `heading` | Page title, panel title, dialog title, detail-pane record name |
| 500 | `label`, `caption` | Buttons, tabs, field labels, grid headers, badges, active nav item, the name column |
| 400 | `body` | Everything else |

Uppercase and letter-spacing are not used, section labels included. Grid headers are sentence case in `caption` (12px, 500) in `text-tertiary`.

## Font

**Inter for the interface, Inter Tight for major headings.** Inter covers body, labels, tables, controls and ordinary headings. Inter Tight is used only for major headings (`display-heading`: page title, dialog title, detail-pane record name), through the `font-display` utility.

- **Self-hosted** variable font in `wwwroot/fonts/inter/` (Latin and Latin Extended), loaded by `@font-face` in `app.css` with `font-display: swap`. Never load fonts from Google Fonts or Adobe Fonts.
- **Inter Tight** is to be self-hosted the same way in `wwwroot/fonts/inter-tight/`, with `--font-display` in `theme.css` pointing at it. Until then `--font-display` resolves to Inter, so `font-display` headings render in Inter.
- **Weights:** 400, 500 and 600 only. The variable file covers them in one download.
- **Stack:** `'Inter', -apple-system, 'Segoe UI', Roboto, Arial, sans-serif` (`--font-inter` in `app.css`, `--font-body` in `theme.css`).
- **Numbers:** `tabular-nums` on tables, KPI tiles, scores, money and anything in columns, so digits line up.
- **No letter-spacing tweaks** at any size. Inter's and Inter Tight's defaults are tuned for these sizes.
- **The Multora logo is an image, not type.** Use the file in the **Logos** asset group; never set the wordmark in a font.

## Logo

The Multora logo is the wordmark stacked on two lines: "mul" over "tora", in two grays. The file is `multora-logo.png` in the **Logos** asset group.

- Use it when a tenant has no logo of its own, on the login screen, and on the cover of this system.
- Light grounds only (`bg-primary`, `bg-secondary`, `bg-tertiary`). The grays disappear on dark.
- Keep clear space of at least the height of the "t" on every side. Don't recolor, stretch, outline or unstack it.

## Background ladder

| Layer | Token | Light | What sits here |
|---|---|---|---|
| 1, back | `bg-tertiary` | #f3f4f6 | Rail |
| 2, middle | `bg-secondary` | #f9fafb | Page canvas, page title, toolbar strips, dialog footers |
| 3, front | `bg-primary` | #ffffff | Panels, tables, cards, detail panes, menus, dialogs |

Forward is lighter. A panel never sits on a panel of the same color for emphasis; use a border instead. Hover moves one step back (`bg-primary_hover` on white, `bg-secondary_hover` on gray).

Selection uses the brand tint: `bg-brand-secondary` (#ece9fe) for a selected row, `bg-brand-primary` (#f5f3ff) for a selected pill tab.

## Lines before shadows

| Token | Use it for |
|---|---|
| `border-primary` | Controls: inputs, secondary buttons, checkboxes, the active rail item |
| `border-secondary` | Surfaces: panel edges, the rail edge, card header lines. Never around cards or KPI tiles |
| `border-tertiary` | Between table rows and list items |
| `border-brand` | Active tab underline (2px), focused input |

Shadows are only for floating things: `shadow-md` for menus and popovers, `shadow-xl` for dialogs and toasts.

## Where purple goes

Allowed: the active rail item's icon and label, the active tab label and 2px underline, the one primary button per region, a selected row's tint, checked checkboxes and toggles, focus rings, links, chart series 1 (`chart-1`, `chart-single`).

Not allowed: headings, icons for decoration, borders on resting panels, a second primary button in the same region, menu item fills.

## Iconography

Icons come from [Lucide](https://lucide.dev/icons/) (ISC licence): 24 × 24, 2px stroke, round caps and joins, no fill. The **Icons** asset group holds the ones Multora uses; any other Lucide icon may be added when a screen needs it. Never draw an icon, mix in another set, or use an emoji.

- **Color:** icons use `currentColor`, so they always match their text tier: `text-secondary` beside nav labels, `text-brand` when active, `text-error` in destructive items. Decorative chevrons and kebabs may drop to `fg-quaternary`.
- **Size:** 20px in the rail; 16px (`icon-md`) in tabs and section menus; 14px (`icon-sm`) in buttons, menus and inputs. Never larger in app UI.
- **Stroke:** keep Lucide's 2px. Don't thin it at small sizes.
- **One meaning, one icon.** Use the same Lucide name for the same idea everywhere.

| Meaning | Lucide icon |
|---|---|
| Dashboard | `house` |
| Overview tab, in every module | `layout-dashboard` |
| Scorecards | `gauge` |
| Audits | `file-search` |
| Reviews | `message-square-heart` |
| Financials | `coins` |
| Compliance center | `shield-check` |
| Clients | `briefcase` |
| Projects | `workflow` |
| LMS | `graduation-cap` |
| Organization (Directory, Clients, Users) | `building-2` |
| Users | `users` |
| Locations · Franchisees · Landlords tabs | `store` · `briefcase-business` · `building` |
| People · Departments · Groups · Cost Center tabs | `user` · `users-round` · `user-round-plus` · `wallet` |
| User Access tab | `key-round` |
| Person with no photo | `circle-user` |
| Star rating | `star`, filled stars in `fg-warning-secondary`, empty stars in `border-primary` |
| Date · Time | `calendar` · `clock` |
| Search · Filter | `search` · `list-filter` |
| Add · Edit · Duplicate · Delete | `plus` · `pencil` · `copy` · `trash-2` |
| More actions (row · detail pane) | `ellipsis` · `ellipsis-vertical` |
| Close | `x` |
| Selected · Expand · Submenu | `check` · `chevron-down` · `chevron-right` |
| Pick from a list (region, account) | `chevrons-up-down` |
| Show detail pane · Grid settings | `eye` · `sliders-horizontal` |
| Settings | `settings` |
| Phone · Email · Attachment · Notes · Info | `phone` · `mail` · `paperclip` · `message-square` · `info` |
| Success · Warning · Error | `circle-check` · `triangle-alert` · `circle-alert` |
| Import · Export · Sync | `upload` · `download` · `refresh-cw` |
| Switch tenants · Sign out | `arrow-left-right` · `log-out` |
| Map · Address · Globe | `map` · `map-pin` · `globe` |
| Layout · Table · List · Expand | `layout-grid` · `table` · `list` · `maximize-2` |
| Print · Video · Play | `printer` · `video` · `square-play` |
| Loading | `loader` (spinning) |
| AI action (generate, summarize, suggest) | `sparkles`, in `text-brand` |

**In Blazor, use `AppIcon`:**

```razor
<AppIcon Name="search" CSS="size-4 text-fg-quaternary" />
```

`Name` is the Lucide icon name. Size it with `size-4` (16px) or `size-3.5` (14px) through `CSS`, and color it with a text or `fg-*` token; the icon uses `currentColor`. Never paste SVG markup into a component. To add an icon, copy the child elements (`path`, `circle`, `rect`, `line`, `polyline`) from its Lucide SVG into the `Icons` dictionary in `Shared/AppIcon.razor.cs`, keyed by its Lucide name. `AppIcon` sets `stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"` on the `<svg>`, as Lucide does. In React, use `lucide-react` directly.

## Other components

This system covers tokens, the component styles and the guidelines. Heavier controls (data grids, charts, rich text editors, calendars, file managers) are not part of it: bring your own library or build them, and style them with these tokens. The cards in the Components section show what each control should look like.

## Shell

- **Rail** (`bg-tertiary`, 88px, right border `border-secondary`): tenant logo in a 56px header; Dashboard, Scorecards, Compliance; divider; Audits, Reviews, Financials, Projects, LMS; spacer; divider; Organization; account avatar. Each item is a 20px icon over a 12px label. Full spec in NavItem.
- **Rail item**: active comes forward around icon and label: `bg-primary`, `border-primary`, `shadow-xs`, `text-brand`. Hover `bg-quaternary`. Never a solid purple fill.
- **Section menu** (optional, 240px, `bg-primary`): for Organization and any module with its own sections, between the rail and the workspace.
- **Page title**: `display-heading` in `text-primary` on `bg-secondary`, 32px from the rail. The region selector and search sit on the right of the same 56px line.
- **Workspace panel**: `bg-primary`, `border-secondary`, 24px gutter, holding tabs, toolbar, grid and detail pane.
- **Data scope**: every page shows what the region selector in the page header and the user's authorization allow; page toolbars filter within that.
- **Search**: the search box sits in the page header; Ctrl K opens it from anywhere.
- **Header actions**: the right side of every page header is, in order, region selector · search · **Inbox**. Inbox is a 32px secondary icon button (`inbox`, 16px) with an unread count pill (18px, `bg-brand-solid`, `text-on-brand`, 12px/500) on its top-right corner and `aria-label="Inbox, 9 unread"`. It opens the inbox menu; it's never a rail item. On phones it stays in the header next to the menu button while search collapses to its icon.
- **Module menu**: a module with several sections gets a vertical menu inside the module, not a row of tabs. Financials: Sales, Food cost, Labour cost, Project cost, P&L submission. Workforce (schedules, timesheets, requests, labour rules) lives under Labour cost.
- **Settings**: reached from the account menu. Integrations is a page inside Settings and isn't in any menu.
- **AI chat**: a right-side overlay.
- **Actions open dialogs**: anything that needs feedback or action (edit, approve, assign, log, delete) opens in a dialog, from any view.
- **Cards and boxes inside a workspace**: `bg-primary` on the `bg-secondary` canvas, no outer border, square corners. Card titles are `text-sm font-medium text-secondary`. Card header and body padding is `px-4 py-3` (16px × 12px); the header is 44px (header buttons take `-my-1`) with a `border-secondary` line below, and the body stacks with `gap-3`. Empty states keep 32px; forms in a card use 16px all round. See Layout and spacing.

## Content rules

- Sentence case everywhere: titles, buttons, tabs, headers.
- Missing data is an em dash in `text-quaternary`, never 0 or blank.
- Numbers use `tabular-nums`; numeric columns align right.
- Name actions by what they do: "Save changes", "Delete location". Never OK or Yes.
- Status is always color plus text (a badge or a dot with a tooltip), never color alone.

## For developers

Use the semantic utilities theme.css already generates, never raw palette classes:

```html
<h1 class="font-display text-base font-semibold text-primary">Locations</h1>
<h2 class="text-base font-semibold text-primary">Recent inspections</h2>
<p class="text-sm text-tertiary">Latest activity across your authorized locations.</p>
<label class="text-xs font-medium text-tertiary">Location number</label>
<td class="text-sm text-secondary">Cochrane</td>
<span class="text-xs text-quaternary">Updated 2 hours ago</span>
<div class="bg-primary border border-secondary">…</div>
```

Avoid: `text-gray-500`, `text-lg`, `text-xl`, `bg-white`, `bg-violet-700`, `uppercase`, `tracking-*`.

The app has been moved onto these tokens (colors, icons, buttons) everywhere except Audits and Projects, which are being rebuilt. Its text is still all `text-sm` from the earlier one-size rule: moving headings to `text-base`, major headings to `font-display`, and labels, badges and metadata to `text-xs` is a follow-up. The Code section lists what changed in `theme.css` and `app.css`.

Dark mode values come straight from theme.css's `.dark-mode` block. Every token pair has been checked for contrast in both themes (see Accessibility); a screen-by-screen review is still to do.

## Components

Each component has a card with live states and its rules:

- **Actions:** Button
- **Status:** Badge
- **Feedback:** Toast, Tooltip, Progress, EmptyState
- **Forms:** Input, Select, Checkbox, Toggle, DatePicker, FileUpload
- **Navigation:** NavItem, Tabs, Breadcrumbs, WizardSteps
- **Data:** DataGrid, GridToolbar, Pagination, MetricTile, Avatar, Rating
- **Layout:** Card, DetailPane, Accordion
- **Overlays:** Menu, MenuSelect, Dialog
- **Motion:** Motion, MotionTokens, Loading
- **Charts:** ChartColors, LineChart, AreaChart, ColumnChart, BarChart, StackedBarChart, DonutChart, Heatmap, SankeyChart, WaterfallChart, Sparkline

Further sections go deeper:

- **Layout and spacing:** the frame, spacing scale, vertical rhythm, widths, breakpoints, alignment.
- **Forms:** structure, fields, validation, error messages, actions, choosing a control.
- **States:** loading, empty, partial, error, permission, plan, offline, read-only, banners.
- **Voice and wording:** principles, grammar, buttons, confirmations, messages, dates and numbers, Multora's words.
- **Accessibility:** contrast audit in both themes, keyboard, screen readers, touch, motion, a checklist.
- **Color in use:** foreground and utility tokens, status and category chips, and the token for every raw palette class.
- **Data visualization:** the chart palette and the job each color does, type, choosing a chart, tooltips, the palette. Each chart has its own card in the Charts group, with Chart and Table views.
- **Motion:** duration and easing tokens, choreography, specs for every component, loading thresholds, reduced motion, performance.
- **Code:** each component's Blazor parameters, the Tailwind animation setup and the exit-animation pattern.
- **Sample data:** the one tenant every design uses: Northstar's regions, stores, people, personas and clients.

## Compliance center, Directory, Clients and Users

- **Compliance center** brings together project completion, client compliance and LMS compliance.
- **Directory** holds the places and companies every module depends on: Locations, Franchisees, Landlords.
- **Clients** holds clients and their sites: Clients, Sites.
- **Users** holds people and access: People, Departments, Groups, Cost Center.
- Directory, Clients and Users use the same layout: tabs, grid toolbar, then the grid in reader view (detail pane beside it) or table view (detail dialog). See DetailPane.


---

## Licence

- **Icons:** [Lucide](https://lucide.dev) v1.61.0, © Lucide Contributors, ISC licence. The full notice is in the Icons group's README; keep it when you copy icons.
- **Fonts:** Inter and Inter Tight are under the SIL Open Font Licence.
- **Multora** is a trademark of its owner; the name and logo identify the product, not something to reuse for your own.
