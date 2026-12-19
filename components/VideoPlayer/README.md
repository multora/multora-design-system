# VideoPlayer

Course videos play in the browser's video element with the video.js skin and its own controls. Multora adds the frame, the completion line and the editing tools around it.

## Anatomy

| Part | Spec |
|---|---|
| Video | Full width of its column, `radius-lg`, video.js controls. Each video has a title (its file name, or "Course video 1") |
| Layout | One column, two from `md` up, 16px gap |
| Completion line | Under the video in a course: `text-xs`, 14px icon. Before: `info`, `text-tertiary`, "Watch to the end to complete this page." After: `circle-check`, `text-success-primary`, "Watched" |
| Caption note | `text-sm text-secondary` under the video, tied to it with `aria-describedby`: "Captions and transcripts are not available for this video in the current LMS data model." |

## Editing

- An uploader (drag and drop or browse; mp4, webm, ogg, mov, avi, mkv, up to 1 GB) and an "Attach existing video" link that opens a picker Dialog.
- The picker selects with a 2px `ring-brand` and a check badge; unselected videos have a 1px ring.
- Right-click a video for Delete, which asks whether to remove it from the page or delete the file.

## Rules

- A page with videos completes only when each is watched to the end.
- If saving the watched state fails, say so and ask the learner to play it to the end again.
- Never autoplay.

## Code

`Components/Shared/ContentEditor/VideoBlockEditor.razor` (`Content`, `IsEditMode`, `OnEnded`), used by `LmsCoursePlayer.razor`.
