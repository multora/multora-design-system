# FileUpload

File upload is a dashed drop zone that is also a button, followed by a list of files with their size, progress or error.

## Anatomy

Drop zone: `bg-primary`, 1px dashed `border-primary`, `radius-lg`, 24px padding, centered: a 40px icon tile, "Drop files here or browse" (`browse` in `text-brand`), and the limits in `text-tertiary`. On drag-over: `border-brand` and `bg-brand-primary`. File rows: 48px, file-type icon in `fg-tertiary`, name in `text-primary` 500, size in `text-tertiary`, a ghost remove button.

## Rules

- State the allowed types and size limit before upload, in the zone.
- Validate at once on drop: an unsupported or oversized file shows an inline error in its row in `text-error`; others keep uploading.
- Progress per file (a 6px bar and percentage). Over 10 seconds total, allow leaving the page and toast when done.
- Images show a 40px thumbnail instead of the icon once uploaded.
- In detail panes and notes, use the compact form: a secondary "Attach" button with `paperclip`, then the list.
- Deleting an uploaded file asks for confirmation only if it is already shared or referenced elsewhere.

## Code

A file upload control. The whole zone is a `label` for a hidden `input type="file"`, so it works with keyboard and screen readers.
