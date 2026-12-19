# WaterfallChart

Columns that walk from a starting total to an ending total through the changes in between: revenue month to month, headcount start to end, a score's change by section. Use it to answer "what moved the number?"

## Anatomy

- **Totals** (first and last, and any subtotals: a starting amount and the result, or this month and last month) are full columns from zero in `chart-single`, rounded 4px on top, labelled with the amount in `text-tertiary` 500 (12px).
- **Changes** float between the running totals: increases in `chart-positive`, decreases in `chart-critical`, square ends, labelled with a signed amount ("+$46K", "−$168K", a real minus sign) in `text-tertiary` 500 above the column. Labels never take the column's color.
- **Connectors:** a 1px `chart-axis` line from each column's end to the next column's start, so the eye follows the running total. Solid, never dashed.
- **Axis** starts at zero, because the totals are amounts. Category labels under each column in `meta`.
- **Order:** the changes in a meaningful order (biggest first, or the business's own order), increases before decreases when there's no other logic.
- **Colors:** green and red only when up is good. When a rise is bad (costs, overdue items), use `chart-critical` for increases and `chart-positive` for decreases, and say so in the legend.
- Up to about 8 changes; group the small ones as "Other changes".
- Every column has a tooltip with the change and the running total, and the Table view lists both.

## Code

Positive steps use the positive color, negative steps the critical color, totals the primary color, with a 1px connector in the muted color.
