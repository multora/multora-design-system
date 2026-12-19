# Voice and wording

Multora talks like a capable operations colleague: plain, specific and calm. People use it between store visits and meetings, so every word has to earn its place.

## Principles

1. **Plain.** Everyday words. "Location", not "site entity". "Couldn't save", not "Persistence failed".
2. **Specific.** Name the thing and the number: "3 locations moved to Ontario West", not "Operation successful".
3. **Short.** Labels are 1–3 words; messages are one sentence; help text is one line.
4. **Calm.** No exclamation marks, no blame, no jokes in errors. "We couldn't load inspections" not "Oops! Something went wrong!"
5. **Consistent.** The same thing has the same name on every screen.

## Grammar and style

- **Sentence case** everywhere: titles, buttons, tabs, menu items, column headers. "Manage courses", not "Manage Courses".
- **No uppercase** labels and no letter-spacing.
- **"You"** for the user, **"we"** for Multora, sparingly. Never "my" in navigation ("Profile", not "My profile"), except "My learning" where it separates personal from managed.
- **Active voice, present tense:** "Multora sends a reminder", not "A reminder will be sent".
- **Numbers as numerals:** "3 locations", "1,284 rows". Thousands separators always. Percentages without a space: "87%".
- **Contractions are fine:** "can't", "don't", "isn't".
- **No periods** in labels, buttons, headers or single-sentence help under a field. Periods in multi-sentence text and in messages.
- **Avoid:** "please", "simply", "just", "easily", "click here", "OK", "Yes/No" buttons, and Latin abbreviations (e.g., i.e.).

## Buttons and actions

- **Verb + noun:** "Add location", "Save changes", "Send invite", "Export CSV". In a context that already names the noun, the verb alone is fine ("Save" in a location dialog footer).
- **The button says what happens,** and matches the dialog title: a "Delete location?" dialog has a "Delete location" button, never "OK" or "Yes".
- **Cancel** always means "close without doing anything".
- **Destructive actions** say exactly what's lost: "Delete 3 locations", "Remove from group".

## Confirmations

Ask only when an action can't be undone. Otherwise, act and offer Undo.

| Part | Pattern | Example |
|---|---|---|
| Title | The action as a question | Delete Port Credit? |
| Body | What happens, and what doesn't | Its 14 inspections and photos are deleted too. Franchisee records aren't affected. |
| Buttons | The action, then Cancel | Delete location · Cancel |

## Messages

| Kind | Pattern | Example |
|---|---|---|
| Success | Thing + past-tense verb | Location saved · 240 rows imported |
| Error | What failed + what to do | Couldn't import 12 rows. Download the error report to fix them. |
| Empty | What's missing + how to add it | No locations yet. Add your first location or import a spreadsheet. |
| Loading | Present participle + thing, only over 1s | Importing 240 rows… |
| Permission | What + who can help | You don't have access to Billing. Ask your administrator. |

## Dates, times and numbers

- **Dates:** "Oct 23, 2026"; "Oct 23" within the current year in dense tables; "Today", "Yesterday" in activity feeds. Never numeric dates.
- **Times:** "2:30 PM"; with dates "Oct 23, 2026, 2:30 PM". Show the time zone only when it differs from the user's.
- **Relative times:** "2 hours ago" for the last 7 days, with the exact date in a tooltip.
- **Ranges:** "Sep 24 – Oct 23, 2026" with an en dash and spaces.
- **Money:** "$1,284.50", with the currency code when tenants work in several ("CA$1,284.50").
- **Scores:** one decimal ("87.2"); ratings one decimal with stars ("4.4").
- **Missing:** an em dash "—", never "N/A", "null" or 0.

## Multora's words

| Use | Not |
|---|---|
| Location | Store, site, unit (unless the tenant renames it) |
| Franchisee | Owner, operator |
| Landlord | Property owner |
| Region | Area, territory |
| Inspection (a single visit), Audit (the module and its templates) | Check, survey |
| Course, lesson | Module, chapter, training |
| People (Users module), user (an account) | Staff, employees, members |
| Tenant (internal only) | Customer, account (in the UI, use the company's name) |
| Sign in, sign out | Log in, log out, login |
| Delete (gone), Remove (taken out of a group), Archive (hidden, kept), Deactivate (a person can't sign in) | Using these interchangeably |
