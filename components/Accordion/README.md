# Accordion

Accordions group long forms and detail panes into sections that open in place: a 40px header with a chevron, the section name and a short summary.

## Anatomy

Header: a full-width button, 14px `chevron-right` in `fg-quaternary` (rotates 90° when open), the name in `label` weight `text-primary`, and a summary right-aligned in `text-tertiary` ("4 fields", "Expires Jun 2028"). Body: 12px padding, `text-secondary`. Sections divide with `border-tertiary`.

## Rules

- Use for 3–8 sections where people need one at a time (location settings, course lessons, tree views). Under 3 sections, show them open.
- Several can be open at once; don't auto-close the others.
- The first section, or the one with an error, opens by default. A section containing a validation error opens and shows the error.
- Summaries make closed sections useful; write what's inside, not "Click to expand".
- Motion: height via `grid-template-rows` 0fr → 1fr, 200ms ease-out open, 150ms ease-in close; chevron 150ms.

## Code

`AccordionTreeView` and `AccordionTreeViewItem` in Shared. Each header is a `button` inside a heading with `aria-expanded` and `aria-controls`.
