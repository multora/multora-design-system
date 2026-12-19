# Forms

Forms are where people spend effort, so they get the plainest treatment in the system: one column, labels above, help where it's needed, errors that say how to fix them.

## Structure

- **One column.** Short related fields (City / Postal code, First / Last name) may pair in two columns; nothing goes three across.
- **Max width 640px**, left-aligned in its panel or dialog.
- **Sections** of 3–7 fields with a `heading` title and an optional one-line description in `text-tertiary`; 24px between sections, `border-tertiary` between them in long forms.
- **Order** fields the way people think about the thing: name first, then contact, then settings.
- Long settings pages use Accordion sections, each with a summary.

## Fields

| Part | Rule |
|---|---|
| Label | Above the field, `caption` (12px, 500), `text-tertiary`, 6px gap. Sentence case, no colon. |
| Field | 32px Input, Select or DatePicker. Width fits the expected value: postal code 120px, phone 200px, name and email full. |
| Placeholder | An example, not the label: "+1 (905) 555-0100". Never the only label. |
| Help text | Below, `text-sm` in `text-tertiary`, one sentence. Only when the field needs explaining. |
| Error | Replaces the help text, `text-error`, with the field border in `border-error`. |
| Optional | Mark the few optional fields "(optional)" in `text-tertiary` after the label. Don't star required fields; most fields are required. |
| Read-only | Plain text in `text-secondary`, not a disabled input. |

## Validation

- **Validate when someone leaves a field** (on blur), not while they type. Clear an error as soon as the value becomes valid.
- **On submit,** validate everything, show every error inline, move focus to the first invalid field, and (in long forms) show a summary at the top: "2 fields need attention", linking to each.
- **Never clear what someone typed** because it's invalid.
- **Server errors** (duplicate name, permission) appear inline on the field they concern; a general failure appears as a banner at the top of the form (`bg-error-primary`, `border-error_subtle`, `text-error-primary`) with what to do next.
- No shaking, no red backgrounds, no error toasts for form problems.

## Error messages

Say what's wrong and how to fix it, in the field's own terms:

| Instead of | Write |
|---|---|
| Invalid input | Enter a phone number, like +1 (905) 555-0100 |
| Required | Enter a location name |
| Error 409 | A location with number 6114 already exists |
| Value out of range | Enter a score between 0 and 100 |
| Invalid date | Enter a date after the start date |

## Actions

- Primary action bottom right, named for the result: "Save changes", "Create location", "Send invite". Cancel (secondary) to its left. Delete (DestructiveGhost) far left in edit forms.
- In dialogs, the primary submits the form through `FormId`; Enter submits single-line forms.
- While saving: `Loading` on the primary, the form stays visible and editable fields are disabled. After saving: close the dialog, or show "Saved" inline for 2 seconds on a page form.
- Unsaved changes: leaving asks "Discard unsaved changes?" with Discard (destructive) and Keep editing (secondary).
- Autosave (notes, rich text) shows "Saving…" then "Saved" in `text-quaternary` beside the title. No Save button.

## Choosing a control

| Need | Control |
|---|---|
| Free text, one line | Input |
| Long text | Textarea (min 3 rows, grows), or RichTextEditor for formatted content |
| One of 2–5 visible options | Radio group |
| One of 6+ options | Select (filtering on over 15) |
| Several of a list | Checkboxes (up to 7) or multi-select |
| On/off that applies now | Toggle |
| On/off saved with the form | Checkbox |
| A date or range | DatePicker |
| A number with units | Input with the unit as a suffix in `text-tertiary` |
| Files | FileUpload |

## Code

Blazor `EditForm` with `DataAnnotationsValidator`; inputs styled with the Input tokens; `ValidationMessage` renders in `text-error`. Dialog forms set `FormId` so the dialog's primary button submits them.
