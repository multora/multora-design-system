# Dialog

A dialog is the top layer: `bg-primary`, `border-secondary`, `radius-xl`, `shadow-xl`, over `bg-overlay`. The title is a major heading (`display-heading`: Inter Tight, `text-base`, 600, `text-primary`) over a `text-sm` body in `text-tertiary`.

## Pick the type

| Need | Pattern | Footer |
|---|---|---|
| Show a record's details from table view | Detail (see DetailPane): Large or XLarge, header with avatar, previous/next, tabs | Close, Edit |
| Collect or edit data | Standard | Cancel, primary |
| Confirm a delete or irreversible step | Destructive | Cancel, red |
| Tell the user something | Alert | Done |
| Multi-step flow | Wizard (custom footer) | Cancel (ghost) far left, Back, Next |
| Unsaved changes | Standard + danger action | Discard far left, Keep editing, Save |

Don't use a dialog for undoable things (toast with Undo), long forms (a page), or short messages that need no decision (inline text). Record details are the exception to the last one: in table view they open in a detail dialog; in reader view they show in the detail pane. Anything that needs feedback or action opens in a dialog from either view.

## Anatomy

- **Padding:** header, body and footer all use the card padding, `px-4 py-3` (16px × 12px). The header is at least 48px with a `border-secondary` line below; the body stacks with `gap-3` (12px), forms included.
- **Title:** says what the dialog does. Sentence case, no period. "Edit location", "Delete Oakville?"
- **Description:** one line of context or consequence. Skip it if the title is enough.
- **Body:** fields or detail only. Don't repeat the title.
- **Footer:** `bg-secondary` strip, `border-secondary` top line, `px-4 py-3`, right-aligned, 8px gap, 32px text-only buttons.
- **Close X:** ghost small icon button, top right, Standard only.

## Buttons

- One primary, right-most. Cancel sits directly left of it.
- Name the action: "Save changes", "Delete location". Never OK, Yes, No. "Done" for alerts.
- Match the trigger: clicked "Delete location", the confirm says "Delete location".
- Destructive confirm: solid red replaces purple. Never both in one dialog.
- Delete inside an edit dialog: destructive ghost, far left, away from Save.
- A wizard's last step is named for the result ("Import"), not "Next".

## Behavior

- Esc, X, Cancel and backdrop close the same way, and are blocked while saving.
- Enter triggers the primary. In form dialogs set `FormId` so validation runs.
- The dialog never closes itself on primary. Close after success; on failure stay open and show the error.
- Loading: the primary shows a spinner and disables. Cancel stays active.
- Validation: keep the primary enabled; errors show inline on submit.
- Backdrop click closes Standard and Detail dialogs only. Turn it off (`DismissOnOverlay="false"`) when the user has typed something.
- Dirty form + Cancel or Esc: show the unsaved-changes dialog.
- Never stack dialogs. Replace the content or close first.
- Narrow screens: buttons stack full width, primary on top.

## Size

| Size | Width | Use |
|---|---|---|
| Small | 384 | Destructive confirms, alerts |
| Medium | 448 | Most forms (default) |
| Large | 512 | Two-column forms, wizards |
| XLarge | 672 | Tables, previews. Wider than that is a page. |

The body scrolls; header and footer stay fixed.

## Writing

- Say what happens: "This removes the location and its audit history. It can't be undone." Not "Are you sure?"
- Name the thing in the title. One sentence per message. No exclamation marks, no "please".
- Errors say what went wrong and what to do next.

## Accessibility

- Alerts use `alertdialog`, others `dialog`. Title and description linked by id.
- Focus moves into the dialog on open and returns to the trigger on close. Destructive dialogs focus Cancel first.
- Known gaps from the earlier review: focus trap, body scroll lock and Cancel-first focus need a small JS interop.

## Checklist

Title names the action? Exactly one primary, right-most? Label matches the trigger? Esc, Enter and backdrop right for this type? A failed save keeps the dialog open with an error? No icons in footer buttons?

## Code

`Dialog` with `Type` (Delete, Deactivate, Check, Warning, Info), `Size` (Small, Medium, Large, XLarge), `Header`, `Message`, `ConfirmLabel` + `OnConfirm` (canonical; `PrimaryLabel` + `OnPrimary` are aliases), `ConfirmVariant`, `PrimaryLoading`, `FormId`, `DangerLabel` + `OnDanger`, `CancelLabel`, `ShowCloseIcon`, `DismissOnOverlay`, `CloseOnEscape`, `FooterTemplate`. Full reference in the Code section.
