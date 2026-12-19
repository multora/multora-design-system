_Last updated: 2026-12-19_

# Use the Multora design system with AI

This design system is plain CSS, HTML and Markdown, so any AI assistant that can read text can design with it. Give the assistant the starter prompt below and the files that hold the rules, then describe what you want.

## What the AI needs

Give it these files, in this order of importance:

| File | What it holds |
|---|---|
| `docs/brand-book.md` | The rules: type scale, text colour tiers, background layers, icons, content rules |
| `css/tokens.css` | Every colour, size, radius and shadow as a CSS variable, with light and dark themes |
| `css/components.css` | The component styles (`m-btn`, `m-card` and so on) |
| `components/<Name>/README.md` | The rules for one component. Add the ones your screen needs |
| `components/<Name>/preview.html` | A working example of the component in plain HTML |
| `docs/forms.md`, `docs/states.md`, `docs/voice.md` | Forms, empty and error states, and wording |

You can point the AI at the repository, `https://github.com/multora/multora-design-system`, if it can browse the web. If it cannot, attach the files or paste them.

## The starter prompt

Copy this, then add what you want built:

```text
You are designing with the Multora design system: https://github.com/multora/multora-design-system

Read docs/brand-book.md, css/tokens.css and css/components.css first. Follow them exactly:
- Use the CSS variables in tokens.css. Never write a raw hex value, and never use another icon set: icons are Lucide.
- Type has four sizes: 14px body, 16px headings, 12px labels and metadata, 24px for KPI values. Weights are 400, 500 and 600 only. Hierarchy comes from text colour tier and weight, not from larger sizes.
- Purple is the only accent. It marks what is active, selected, focused, or the one primary action in a region. Green, amber and red mean good, caution and bad, never decoration.
- Compact by default: a 4px grid, 32px controls, 40px table rows. Cards are flat: a white surface on the grey canvas, no border and no shadow. Shadows are only for menus, popovers, dialogs and toasts.
- Sentence case everywhere. Missing data is an em dash. Name buttons by what they do ("Save changes"), never "OK".
- Support light and dark themes through data-theme.
- Where a component has a README in components/, follow it.

Task: <describe the screen, component or chart you want>
```

## Claude

1. Open the design system in Claude: https://claude.ai/artifact/31H1A8ye2aJd3AYgyP7gbv. Ask Claude to design with it, or start a new chat and paste the starter prompt.
2. For repeated work, create a Claude Project, add `docs/brand-book.md`, `css/tokens.css` and `css/components.css` to the project knowledge, and put the starter prompt in the project instructions.
3. In Claude Code, clone the repository next to your app and tell Claude Code to read `AGENTS.md` in it, or copy `AGENTS.md` into your own project.

## ChatGPT

1. Start a new chat and paste the starter prompt.
2. Attach `docs/brand-book.md`, `css/tokens.css` and `css/components.css`, or paste the repository link if your plan lets ChatGPT browse or connect to GitHub.
3. For repeated work, create a ChatGPT Project, upload the same files and put the starter prompt in its instructions.

## Gemini

1. Start a new chat and paste the starter prompt.
2. Upload the same three files. Gemini works best when the rules are in the files you give it, so do not rely on it fetching the repository by itself.
3. For repeated work, save the starter prompt and files in a Gem.

## Grok

1. Start a new chat and paste the starter prompt.
2. Attach the same three files, or paste the repository link and ask Grok to read the three files first.

## Coding assistants (Claude Code, Cursor, GitHub Copilot and others)

Copy `AGENTS.md` from this repository into your project, or add this repository as a folder next to it. `AGENTS.md` holds the short rules, so the assistant follows the design system when it writes your markup and styles. Ask it to import `css/tokens.css` and `css/components.css` instead of copying values.

## Tips for better results

- Name the components. "Use the Dialog and the Button from the design system" works better than "make a popup".
- Attach the README of each component you need, and its `preview.html` if you want the exact markup.
- Ask for both themes. Dark mode comes from `data-theme="dark"`, not from separate styles.
- Ask the AI to check its own work: "Check this screen against the design system: type sizes, text colour tiers, and one primary button per region."
- Heavier controls (data grids, charts, rich text editors) are not part of the system. Ask the AI to use your own library and style it with the tokens.
