# AiSuggestion

An AI suggestion is a draft Multora writes from the record's own data, shown for the person to check, keep or discard. Nothing is saved until they keep it.

## Anatomy

| Part | Spec |
|---|---|
| Trigger | Small secondary button with `sparkles` in `text-brand`: "Generate", "Generating" while it runs, "Regenerate" once there's a suggestion. Disabled while it runs |
| Loading | LoadingIndicator with what it's doing: "Reading the timeline…" |
| Suggestion | `bg-brand-primary`, `radius-md`, `px-3 py-2.5`, 8px gap |
| Source line | `text-xs font-medium text-brand` with `sparkles`: "AI suggestion from 6 entries. Check it before you save it." |
| Text | `text-secondary`, line breaks kept |
| Actions | Small secondary button to keep it, named for where it goes ("Save as where it ended"), and a Small ghost "Discard" |
| Error | `text-error-primary`, `role="alert"`: "The summary couldn't be generated. Try again later." |

## Rules

- Show the trigger only when AI is available for the tenant and there's data to read.
- Say how much it read (entries, pages) so the person can judge it.
- Keeping it saves through the normal save path and confirms with a Toast.

## Code

The "Where it ended" card in `Pages/Crm/CrmRecordTimeline.razor`. Not a shared component yet. `sparkles` is the AI icon everywhere (see Button).
