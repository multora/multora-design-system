_Last updated: 2026-12-19_

# Multora Design System

The design system behind [Multora](https://www.multora.com): design tokens, component styles and guidelines, in plain CSS and HTML. It works with any stack.

- **Tokens:** `tokens/tokens.json` is the source. `npm run build` turns it into `css/tokens.css`, with light and dark themes (`data-theme="light"` and `data-theme="dark"`).
- **Components:** `css/components.css` holds the component styles. Each component in `components/<Name>/` has a `README.md` with its rules and a `preview.html` you can open in a browser.
- **Guidelines:** `docs/brand-book.md` is the place to start. It covers the type scale, colour, background layers, icons and content rules. The other pages in `docs/` go deeper: accessibility, charts, colour, forms, layout, motion, states and voice.

## Use it

```html
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/components.css">
```

Load Inter and Inter Tight yourself (both are open source, SIL OFL). The system does not ship font files.

## Use it with AI

The system is plain text, so any AI assistant can design with it. [docs/use-with-ai.md](docs/use-with-ai.md) has a starter prompt and steps for Claude, ChatGPT, Gemini, Grok and coding assistants. `AGENTS.md` holds the short rules for assistants working in your project.

## What is not included

- **No component library.** There are no framework components here (React, Blazor and so on). Heavier controls such as data grids, rich text editors and chart libraries are left to you: style them with the tokens.
- **No Multora logo.** The name and logo are trademarks of Multora and are not covered by the licence.
- **`docs/code.md`** describes how the Multora app maps the system onto Blazor components. It is a reference, not part of the CSS.

## Licence

- Code, tokens and CSS: [MIT](LICENSE).
- Documentation (`docs/` and the component READMEs): [CC BY 4.0](LICENSE-DOCS.txt).
- Icons are [Lucide](https://lucide.dev) and fonts are Inter. See [NOTICE.md](NOTICE.md) for their licences.
- The Multora name and logo are not licensed for reuse.

## Contributing

Issues and pull requests are welcome. Run `npm run build` after changing `tokens/tokens.json`, and commit the regenerated `css/tokens.css`. Keep tokens semantic (use `text-secondary`, not a hex value) and check contrast in both themes.
