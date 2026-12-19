# ActivityFeed

An activity feed lists everything that happened to one record, newest first: calls, meetings, emails, notes, stage changes and system entries. It sits in a record's Timeline tab, under the summary of where things stand.

## Anatomy

| Part | Spec |
|---|---|
| Filter | Segmented buttons, `h-7`, one per kind: All, Emails, Calls, Meetings, Notes. Each shows its count in `text-xs` `tabular-nums`. The pressed one is `bg-brand-primary text-brand`, the others `bg-primary text-secondary shadow-xs` |
| Actions | Small secondary buttons on the right of the filter row, e.g. Add note, Log communication |
| Marker | 32px circle, `border-secondary`, `bg-primary`, 16px icon in `fg-tertiary`. A 1px `border-secondary` line joins it to the next entry |
| Title | `font-medium text-primary`. System entries (stage changes, system) use `text-tertiary` and no weight |
| Author chip | "Logged by …", `h-5`, `bg-tertiary`, `text-xs font-medium text-tertiary`. Not on system entries |
| Time | Right-aligned, `text-xs tabular-nums text-quaternary`: "Mar 9, 2:30 PM · 25 min" |
| Body | Optional box under the title: `border-secondary`, `radius-md`, `px-3 py-2.5`, `text-secondary`, line breaks kept. "Ended with:" leads in `font-medium text-primary` |

## Icons by kind

| Kind | Icon |
|---|---|
| Call | `phone` |
| Meeting | `calendar` |
| Email | `mail` |
| Note | `message-square` |
| Stage change | `refresh-ccw` |
| System | `info` |

## Rules

- Newest first. The filter never hides the summary above the feed.
- An empty filter says "Nothing of this kind yet." in `text-tertiary`.
- The feed is an ordered list (`<ol>`); the marker line is decorative (`aria-hidden`).
- Logging and notes open a Dialog; the saved entry confirms with a Toast.

## Code

`Pages/Crm/CrmRecordTimeline.razor` is the reference today. Planned: a shared `Components/Shared/ActivityFeed.razor` (PEY-372), which the CRM timeline and other record pages will use.
