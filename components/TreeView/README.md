# TreeView

A tree view shows nested content, such as course chapters and pages or folders and files, as rows that expand and collapse. In edit mode rows can be dragged to reorder or re-parent them.

## Anatomy

| Part | Spec |
|---|---|
| Toggle | 24px button with `chevron-down` (16px, `text-primary`) that turns 180° when open. Rows without children keep a 24px blank so names line up |
| Type icon | 16px in `text-quaternary`: `folder`, `file-text` (document), `paperclip` (attachment), `video` (video) |
| Name | `text-sm text-primary`, `py-1`, in a `radius-md` row with `px-1.5` |
| Selected | `bg-tertiary` on the row |
| Children | Indented 28px (`ps-7`) with a 2px `bg-tertiary` guide line under the parent's toggle |
| Sort order | Edit mode only: the row's sort number on the right in `text-sm text-quaternary` |

## Drag and drop (edit mode)

- Drop between rows: a 1px `border-brand` line across the gap.
- Drop onto a row: the row turns `bg-brand-secondary`.
- The dragged row drops to 60% opacity.

## Rules

- `role="tree"` on the root, `role="treeitem"` with `aria-expanded` on each node, `role="group"` around children.
- Expanding and collapsing animate height; reduced motion turns it off.
- A tree is for hierarchy. A flat list with a parent column belongs in a DataGrid.

## Code

`Components/Shared/AccordionTreeView.razor` and `AccordionTreeViewItem.razor`: `Nodes`, `OnNodeSelected`, `EnableEditing` (also turns on drag and drop), `NodeChanged`.
