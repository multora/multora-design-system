# Banner

A banner is a full-width message at the top of a panel, form or page: an icon, one or two sentences, and an optional action on the right.

## Kinds

| Kind | Look | Icon | Example |
|---|---|---|---|
| Info | `bg-secondary`, `border-secondary`, `text-secondary` | `info` in `fg-tertiary` | This location is archived. |
| Warning | `bg-warning-primary`, `text-warning-primary` | `circle-alert` | Your trial ends in 3 days. |
| Error | `bg-error-primary`, `border-error_subtle`, `text-error-primary` | `circle-alert` | 2 fields need attention. |
| Success | `bg-success-primary`, `text-success-primary` | `circle-check` | Import finished: 240 locations added. |

## Anatomy

- **In a panel or form:** 12px padding, `radius-md`, 16px icon, `body` text, 12px gap. The action is a Link or a Small secondary button, right-aligned.
- **Across the shell** (View as, a staff-access problem, reconnecting): square corners, a `border-secondary` line below, `px-4 py-2`, above the page header. It stays while the condition lasts.

## Rules

- One banner per region; the most severe wins.
- Say what happened and what to do next, in plain words. No error codes in the text.
- Errors use `role="alert"`; the others `role="status"`.
- Errors stay until fixed or dismissed. Successes go away on their own.
- A banner pushes content down only when it appears because of the user's own action.
- Not for results the user didn't wait for: that's a Toast.

## Code

No shared component yet. The shell banners in `MainLayout.razor` (View as, staff-access problem) follow the shell pattern: `flex items-center gap-x-3 border-b border-secondary px-4 py-2 text-sm` with the kind's ground and text. Panel banners: `flex items-start gap-3 rounded-md p-3 text-sm` plus the kind's classes.
