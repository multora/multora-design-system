# ChartStates

Every chart card has four states: ready, loading, empty and error. The card, its title and its height stay the same in all four, so the page never jumps when data arrives.

| State | Plot area | Header | Rules |
|---|---|---|---|
| Ready | The chart, then its legend or note | Chart and Table sub tabs | The normal case |
| Loading | Axes and gridlines, no tick values; gray marks shaped like the chart (`bg-quaternary`, 1.5s pulse); a skeleton line where the legend goes | Table disabled | Show after 200ms, keep at least 400ms. `aria-busy="true"` on the card, and "Loading chart" for screen readers |
| Empty | Axes and gridlines stay; one centered message on `bg-primary`: what's missing in `text-secondary` 500, what to do in `meta` `text-tertiary` | Table disabled | Name the missing thing ("No audits in this period"), never "No data". A zero is data: plot it |
| Error | The plot is replaced by a centered `circle-alert` (20px, `fg-error`), what failed in `text-secondary` 500, the next step in `meta`, and a small secondary Try again | Table disabled | `role="alert"`. Never auto-retry in a loop; Try again reloads only this card |

- Pulse stops under `prefers-reduced-motion`; the gray marks stay.
- One failed chart never blanks the dashboard: each card loads and fails on its own.
- When data arrives, crossfade into the chart (150ms). The 500ms series animation runs only on the first ready render.

## Code

Every chart wrapper takes the same state parameters: `IsLoading`, `ErrorMessage` (shows the error state when set), `EmptyMessage` and `OnRetry`. See the chart API in the Data visualization section.
