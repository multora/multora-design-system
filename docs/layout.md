# Layout and spacing

Multora is a dense data app on a 4px grid. Every screen is the same frame: rail, page title, one workspace panel. Spacing comes from six steps, and surfaces, not margins, separate things.

## The frame

| Zone | Size | Surface |
|---|---|---|
| Rail | 88px, full height (see NavItem) | `bg-tertiary`, `border-secondary` right edge |
| Section menu | 240px, only for Organization and modules with sections | `bg-primary`, `border-secondary` right edge |
| Header band | 56px: the rail header and the page title line up | `bg-secondary` |
| Page title | `display-heading`, `text-primary`, 32px from the rail | `bg-secondary` |
| Workspace | Fills the rest; 24px gutter on the left and right, 24px below | `bg-secondary` behind panels |
| Panel | Tabs, toolbar, grid, detail pane | `bg-primary`, `border-secondary`, `radius-none` for full-width workspaces; cards have no border at all |

The content never sits directly on the canvas: every table, form and chart lives in a panel.

## Spacing scale

| Token | Value | Use |
|---|---|---|
| `space-1` | 4px | Icon to text in badges; between rail items |
| `space-2` | 8px | Icon to label; between toolbar controls; between KPI tiles and cards in a row |
| `space-3` | 12px | Control padding; grid cell padding; panel header padding |
| `space-4` | 16px | Panel padding; space between form fields |
| `space-6` | 24px | Page gutters; space between panels; between form sections |
| `space-8` | 32px | Page title inset; empty-state padding |
| Card padding | `px-4 py-3` (16px × 12px) | Card headers and bodies |

Use only these. A value between steps (10px, 14px, 20px) is a sign that the alignment is off somewhere else.

## Cards

A card is a `bg-primary` box with no border and square corners, set on the `bg-secondary` canvas so the background step is its edge, used for dashboard and overview content: charts, metric groups, lists, a grid inside a card.

| Part | Padding | Rules |
|---|---|---|
| Header | `px-4 py-3` (16px × 12px) | 44px: 12px, the 20px title line, 12px. Title (`text-sm font-medium text-secondary`) on the left, actions on the right with `-my-1` so a 28px button doesn't grow the header; `border-secondary` line below |
| Body | `px-4 py-3` (16px × 12px) | Stacks its contents with `gap-3` (12px) |

- **Dialogs** use the same padding: header, body and footer are `px-4 py-3`, the header at least 48px with a `border-secondary` line below.
- **Exceptions:** empty states keep their 32px padding (EmptyState), and a form inside a card uses 16px all round (`p-4`).
- Rows inside a card (grid rows, file lists, accordion headers, review lists) line up with the card's 16px edge.
- Every card title is `text-sm font-medium text-secondary`. Page titles, dialog titles and full-width panel headings keep `display-heading` / `heading`. The Card component has the full spec.
- Never `p-4` on a card itself: 16px top and bottom makes dense dashboards feel loose.

## Vertical rhythm

- Controls: 24 / 28 / 32px (`control-xs`, `-sm`, `-md`). Rows: 40px (`row-md`). Toolbars and pane headers: 48px. Header band: 56px. Detail pane header: 64px.
- Body text (`text-sm`) has a 20px line height, so a single line in a 40px row has 10px above and below. `text-xs` lines are 18px and `text-base` lines 24px.
- A panel's header, toolbar and grid header stack without gaps; lines between them are `border-secondary`.

## Grids of cards and tiles

| Content | Columns | Gap |
|---|---|---|
| KPI tiles | 3–5, `minmax(200px, 1fr)` | 8px, on a `bg-tertiary` band |
| Charts and panels on a dashboard | 2, `minmax(380px, 1fr)` | 24px |
| Project and course cards | `minmax(280px, 1fr)` | 16px |
| Settings and forms | 1 column, max 640px; field pairs in 2 columns | 16px rows, 24px between sections |

## Widths

- Reading text (descriptions, help, empty states): max 560px.
- Forms: max 640px, left-aligned in their panel. Never stretch an input across a 1400px panel.
- Dialogs: 384 / 448 / 512 / 672px (`DialogSize`).
- Detail pane: 360px (320–480 when resized).
- Tables use the full panel width; columns size by content, numbers right-aligned.

## Breakpoints

| Width | Behavior |
|---|---|
| 1280px and up | The default design width. Rail with labels, detail pane beside the grid. |
| 1024–1279px | Rail with labels; the detail pane narrows to 320px. |
| 768–1023px | Rail labels hidden; names become tooltips. The detail pane becomes a slide panel over the grid. KPI tiles wrap to 2 columns. |
| Under 768px | Rail becomes a drawer behind a menu button. Page title and actions stack. Toolbars wrap: search on its own row, icon buttons into a "…" menu. Grids scroll horizontally inside their panel with the name column sticky. KPI tiles 2 across, charts 1. Dialogs go full width with 16px margins. |

Test every screen at 390px wide. Nothing scrolls the whole page sideways.

## Alignment

- Left edges line up: page title, panel, tab labels and the first grid column share one edge where possible.
- Numbers right-align in columns; their headers right-align too.
- Icons sit on the text's center line, not its baseline.
- One primary action per region, at the end of the reading order: bottom right in dialogs and forms, top right in toolbars.
