# DetailPane

Every list section has two views, and the user switches between them with a toggle in the grid toolbar. **Reader view** shows the grid on the left and the detail pane on the right, always visible. **Table view** shows the grid at full width; a row click opens the record in a detail dialog. Both show the same header, tabs and body. Anything that needs feedback or action (edit, approve, assign, log, delete) opens in a dialog, from either view.

## The two views

| | Reader view | Table view |
|---|---|---|
| Layout | Grid left, detail pane right (360px, 320–480 when resized), no dim | Grid at full width |
| Row click | Shows that record in the pane | Opens the detail dialog over `bg-overlay` |
| Use it for | Working through records one after another | Scanning, sorting and comparing many columns |
| Selection | Row in `bg-brand-secondary`; the first row is selected on load, so the pane is never empty | Row in `bg-brand-secondary` while its dialog is open |

The toggle is the "Show detail pane" button (`eye`) in the grid toolbar, with `aria-pressed`. The choice is remembered per section.

## Anatomy (pane and dialog)

- **Header:** 64px, `px-4 py-3`: a 40px avatar or icon tile, the record name in `display-heading` with one line of context in `meta` (12px, `text-tertiary`) ("#1053 · Peel · Open"), then ghost icon buttons: "…" (`ellipsis-vertical`). The dialog adds previous, next and close (`x`).
- **Tabs:** underline Tabs (About, Notes, Gallery, Inspections…), 44px, directly under the header with a `border-secondary` line. Optional: a record with one view has no tabs.
- **Body:** `px-4 py-3`, a definition list: labels in `caption` (12px, 500, `text-tertiary`), values in `text-secondary`, a 120px label column, 12px between pairs, missing values as an em dash in `text-quaternary`. Sections separate with a `border-tertiary` line and a `label` (14px, 500, `text-primary`) heading.
- **Pane:** `bg-primary` with a `border-secondary` line on its left edge, inside the workspace panel; the body scrolls, header and tabs stay fixed. Actions sit in the header's "…" menu and as a secondary button ("Edit location"); each opens a dialog.
- **Dialog:** Large (512px), or XLarge (672px) when the record has a table. Standard dialog footer: Close (secondary) and the record's main action (primary, "Edit location"). A read-only record has Close only.

## Behavior

- **Reader view:** click a row, or move with the arrow keys, and the pane follows. The pane never closes; with no rows it shows the list's empty state.
- **Table view:** click a row or press Enter to open the dialog (Dialog motion, 200ms). Esc, X, Close or a click on the dim close it, and focus returns to the row. Previous and next (also J and K) move through the list's current sort and filter without closing.
- **Actions:** Edit, approve, assign, log and delete always open a dialog. From the detail dialog, the action dialog replaces it and returns to it when done; never stack dialogs.
- **Deep link:** the URL carries the record (`/directory/locations/1053`): reader view selects it, table view opens its dialog.
- **Narrow screens:** under 1024px the pane becomes a slide panel over the grid; on phones both views open the record full screen.

## Code

Reader view: the grid and a `DetailPane` side by side in the workspace panel, bound to the selected record. Table view: `Dialog` with `Size="DialogSize.Large"`, `HeaderTemplate` for the avatar, name, context line and previous/next/menu buttons, `ContentTemplate` for the tabs and body, `DismissOnOverlay="true"`. Share one record template between the pane and the dialog so they never drift.
