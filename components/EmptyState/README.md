# EmptyState

An empty state replaces content that isn't there yet: an icon tile, one heading, one sentence, and the action that fills it.

## Anatomy

Centered in the region it replaces (a grid, a pane, a card), 32px padding. A 40px `bg-tertiary` tile with a 20px icon in `text-fg-tertiary`, `radius-md`. Heading in `heading` (16/600, `text-primary`); one sentence in `text-tertiary`, max 360px. Up to two buttons: secondary, then primary.

## Kinds

| Kind | Heading | Action |
|---|---|---|
| First use | "No locations yet" | Add (primary), Import (secondary) |
| No results | "No results for “Oakvile”" | Clear filters (secondary) |
| Nothing selected | "No location selected" | none |
| Cleared | "You're all caught up" | none |
| No permission | "You don't have access to Billing" | "Ask an administrator" link |
| Error | "Couldn't load inspections" | Try again (secondary) |

## Rules

- Say what's missing and what to do; never "No data" or "Nothing here".
- Empty is not zero: a KPI with no data shows an em dash, not 0 (see MetricTile).
- No illustrations, mascots or emoji. The icon comes from the Icons asset group.
- Inside small regions (a 200px card), drop the icon and keep the sentence.
