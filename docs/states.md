# States

Every screen has more states than its happy path. Design them all, in the region they affect, using the same pieces: skeletons, empty states, banners and inline messages.

## The set

| State | When | What to show | Where |
|---|---|---|---|
| **Loading** | Data is on its way | Skeletons shaped like the content (after 200ms); an indeterminate bar for large regions | In the region that's loading; the rest of the page stays usable |
| **Empty, first use** | Nothing has been created | EmptyState: what goes here and the action that adds it | In place of the grid or list |
| **Empty, no results** | Search or filters matched nothing | EmptyState naming the query, with Clear filters | In place of the rows; the toolbar stays |
| **Nothing selected** | A split view without a selection | "No location selected" | In the detail pane |
| **Partial** | Some data is missing (a location with no audit) | An em dash in `text-quaternary`, with the reason in a tooltip or the KPI note | In the cell or tile |
| **Error, region** | One request failed | EmptyState, error kind: "Couldn't load inspections" + Try again | In the failed region only |
| **Error, action** | A save, delete or import failed | Inline on the field, or a banner at the top of the form; an error toast for background actions | Next to what failed |
| **Error, page** | The page can't load at all | Full-page message with the reason and a way back (Dashboard link) | Workspace area; the rail stays |
| **No permission** | The user can't see this | "You don't have access to Billing" + who can grant it | In place of the content; hide the nav item when the whole module is off-limits |
| **Not on plan** | A feature isn't in the tenant's plan | What it does, one line, and a "See plans" link (secondary) | In place of the feature; never a disabled control without explanation |
| **Offline or reconnecting** | The Blazor circuit dropped | The reconnect banner at the top: "Reconnecting…", then "Reconnected" for 2s | Top of the page, above everything |
| **Success** | An action finished | Inline "Saved" for page forms; a toast for actions whose result isn't visible | Next to the action |
| **Read-only** | The record is locked or archived | A neutral banner ("This location is archived"), values as plain text, no edit buttons | Top of the detail pane or page |
| **Draft** | Unpublished content | A Draft badge beside the title; Publish as the primary action | Title line |

## Rules

- **Fail small.** An error in one panel never blanks the page. Each panel loads and fails on its own.
- **Keep the frame.** The rail, page header and toolbars stay in every state, so people never lose their place.
- **No dead ends.** Every empty, error and permission state offers a next step, even if it's only "Go to Dashboard".
- **No layout jumps.** Skeletons reserve the space; banners push content down only when they appear because of the user's own action.
- **Say what happened, in plain words.** "Couldn't load inspections. Check your connection and try again." No error codes in the main text (put the reference in a "Details" disclosure for support).
- **Errors stay until fixed or dismissed.** Successes go away on their own.

## Banners

A banner is a full-width message at the top of a panel, form or page: 12px padding, `radius-md`, an icon and one or two sentences, with an optional link or button on the right.

| Kind | Style | Example |
|---|---|---|
| Info | `bg-secondary`, `border-secondary`, `text-secondary`, `info` | This location is archived. |
| Warning | `bg-warning-primary`, `text-warning-primary`, `circle-alert` | Your trial ends in 3 days. Choose a plan |
| Error | `bg-error-primary`, `border-error_subtle`, `text-error-primary`, `circle-alert` | 2 fields need attention. |
| Success | `bg-success-primary`, `text-success-primary`, `circle-check` | Import finished: 240 locations added. |

One banner per region at a time; the most severe wins.
