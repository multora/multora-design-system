# Instructions for AI assistants

This repository is the Multora design system: tokens, component styles and guidelines in plain CSS and HTML. When you write markup or styles that should follow it:

1. Read `docs/brand-book.md`, then use `css/tokens.css` and `css/components.css`. Import them; do not copy values.
2. Use CSS variables for every colour, size, radius and shadow. Never write a raw hex value.
3. Type has four sizes (14px body, 16px headings, 12px labels and metadata, 24px KPI values) and three weights (400, 500, 600). Hierarchy comes from the text colour tier and weight.
4. Purple is the one accent: active, selected, focused, or the single primary action in a region. Green, amber and red only mean good, caution and bad.
5. Compact by default: 4px grid, 32px controls, 40px rows. Cards are flat (no border, no shadow). Shadows are only for floating things.
6. Icons are Lucide, 2px stroke, `currentColor`. Do not draw icons or mix in another set.
7. Sentence case. Missing data is an em dash. Buttons say what they do.
8. Support light and dark themes with `data-theme`.
9. For a component, read `components/<Name>/README.md` and copy the markup in its `preview.html`.
10. Data grids, charts and rich text editors are not included. Use your own library and style it with the tokens.

The full guide, with prompts for Claude, ChatGPT, Gemini and Grok, is in `docs/use-with-ai.md`.
