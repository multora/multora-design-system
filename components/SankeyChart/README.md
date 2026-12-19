# SankeyChart

Bands that show how a total splits and flows from one set of groups to another: inspections from region to outcome, leads from source to stage, revenue from stream to cost. Use it when the reader needs both the split and where it goes; for one split alone, a StackedBarChart is clearer.

## Anatomy

- **Nodes:** 10px bars, `radius` 2px, 12px apart, their height proportional to the amount. Two or three columns at most.
- **Links:** curved bands between nodes in their color at 28% opacity (40% in dark mode), ordered so they cross as little as possible (the same order as the target nodes).
- **Color has one job.** Either the target means good/caution/bad (as here: status tokens on outcome nodes and their links, source nodes in `chart-comparison`), or the sources are categories (categorical slots on source nodes, links take the source color, targets neutral). Never both.
- **Labels:** every node is labelled outside its bar: name in `text-secondary`, amount (and share on the final column) in `text-secondary` 500 below it. Links are not labelled.
- **Hover and focus:** a link brightens and the others fade to 35%; the tooltip names the flow, its amount and its share of the source.
- Up to about 12 links. More than that is a table.

## Code

Most chart libraries have no Sankey: draw it as an SVG component that takes nodes and links and computes the bands like the preview. Colors come from the chart palette; the link opacity is 0.28.
