// Builds css/tokens.css from tokens/tokens.json. Run: npm run build
import fs from 'node:fs';
const t = JSON.parse(fs.readFileSync(new URL('../tokens/tokens.json', import.meta.url), 'utf8'));
const alias = v => String(v).replace(/^\{([^}]+)\}$/, 'var(--$1)');
const light = [], dark = [];
const [first, second] = t.color.themes.map(x => x.id);
for (const c of t.color.tokens) {
  if (typeof c.value === 'string') { light.push(`  --${c.name}: ${alias(c.value)};`); continue; }
  light.push(`  --${c.name}: ${alias(c.value[first])};`);
  if (c.value[second] && c.value[second] !== c.value[first]) dark.push(`  --${c.name}: ${alias(c.value[second])};`);
}
const plain = k => (t[k]?.tokens ?? []).map(x => `  --${x.name}: ${x.value};`);
const fonts = Object.entries(t.type.families).map(([k, v]) => `  --font-${k}: ${v};`);
// Motion tokens and the rail width are not in tokens.json; they are fixed here (see docs/motion.md).
const extras = `  --duration-fast: 100ms;
  --duration-quick: 120ms;
  --duration-base: 150ms;
  --duration-moderate: 200ms;
  --duration-slow: 250ms;
  --duration-slower: 300ms;
  --ease-out: cubic-bezier(.16, 1, .3, 1);
  --ease-in: cubic-bezier(.4, 0, 1, 1);
  --ease-in-out: cubic-bezier(.65, 0, .35, 1);
  --sidebar-width: 88px;`;
const out = `/* Generated from tokens/tokens.json by scripts/build-tokens.mjs. Do not edit by hand. */
:root,
[data-theme="${first}"] {
${[...light, ...fonts, ...plain('spacing'), ...plain('radius'), ...plain('size'), ...plain('shadow')].join('\n')}
${extras}
}

[data-theme="${second}"] {
${dark.join('\n')}
}
`;
fs.writeFileSync(new URL('../css/tokens.css', import.meta.url), out);
console.log('css/tokens.css written');
