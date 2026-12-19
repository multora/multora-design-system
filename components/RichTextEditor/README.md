# RichTextEditor

The rich text editor is for formatted content people write and others read: course lessons, announcements, notes with structure. Plain descriptions use a Textarea.

## Anatomy

| Part | Spec |
|---|---|
| Toolbar | 8px padding, 8px between groups, `border-secondary` on top and sides; tools are 32px ghost icon buttons (`radius-md`, icon in `text-quaternary`, hover `bg-primary_hover` and `text-primary`), each with a tooltip and `aria-label`. Overflowing tools scroll sideways behind arrow buttons. |
| Groups | Text format and font size · bold, italic, underline, text color · alignment · bullet and numbered lists, indent · link, table · undo, redo · full screen · Generate (`sparkles`) when the field allows AI. |
| Editor | `border-primary`, `bg-primary`, 16px × 20px padding, `body` at a 28px line height for reading, min 400px high, resizable vertically. Focus: `border-brand` with a 1px brand ring. |
| Placeholder | `text-quaternary`, an example of what to write |
| Count | Under the editor, `text-tertiary`: "840 characters left", only when there's a limit |

## Content

- One family: Inter. Content headings may run larger than the app's ladder (rich content is exempt), but keep to Heading 2–4 in practice.
- Links in `text-brand`, underlined. Tables use `border-primary` cells with a `bg-secondary` header row.
- Text color picks from a fixed palette of the text tiers and utility 700 hues, never free hex.

## Rules

- Use it only where formatting changes meaning. Most fields are plain Textareas.
- Full screen is for long writing; Esc leaves it.

## Code

`Components/Shared/RichTextEditor.razor` (`Value`, `ValueChanged`, `MaxLength` default 1000, `Height`, `EnableResize`, `FullWidth`, `Disabled`, `Placeholder`, `AriaLabel`, `GenerateRequested`). **Drift to fix:** the font list still offers Comic Sans MS, serif, monospace and cursive; popover buttons use raw `text-white` and `rounded` instead of `ButtonControl`.
