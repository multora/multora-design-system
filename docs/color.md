# Color in use

The brand book sets the ladders: text tiers, background layers, lines, one purple accent. This section is the reference for everything else: marks that aren't text, status and category chips, and which token replaces a raw Tailwind palette class.

Every class here already exists in `theme.css`. Never write a raw palette class (`text-gray-500`, `bg-violet-100`, `border-rose-200`) in a component.

## Three families

| Family | Utilities | For |
|---|---|---|
| **Semantic** | `text-*`, `bg-*`, `border-*`, `ring-*`, `outline-*` | Text, surfaces, lines and states. Most of the app. |
| **Foreground** | `fg-*`, used as `text-fg-*` or `bg-fg-*` | Marks that aren't text: icons, dots, stars, toggles, progress fills, step lines. They don't need 4.5:1, but they do need 3:1 against their background. |
| **Utility** | `utility-<hue>-<50…900>` | Category chips, tags and chart series. Hues: brand, gray, error, warning, success, blue, violet, purple, fuchsia, pink, orange, yellow, green. |

All three switch correctly in dark mode, so a component built from them works in both themes.

## Foreground tokens

| Token | Light | Use |
|---|---|---|
| `fg-secondary` | gray-700 | Icons beside primary text |
| `fg-tertiary` | gray-600 | Default icons in toolbars and rows |
| `fg-quaternary` | gray-400 | Decorative chevrons, kebabs, neutral status dots |
| `fg-disabled_subtle` | gray-300 | Empty stars, separators, placeholder icons |
| `fg-brand-secondary` | brand-500 | Progress fills, step lines, an active dot |
| `fg-success-secondary` | success-500 | Success dots and icons |
| `fg-warning-secondary` | warning-500 | Warning dots and icons, filled rating stars |
| `fg-error-secondary` | error-500 | Error dots and icons |

## Status

Status always pairs color with words. Color alone is never the message. Every chip also has a 1px border in its own text color at 50% (`border border-current/50`), so its edge stays visible on white and in dark mode.

| State | Chip | Dot | Text only |
|---|---|---|---|
| Good (Active, Published, Completed) | `bg-success-primary text-success-primary` | `bg-fg-success-secondary` | `text-success-primary` |
| Caution (Follow-up, Trialing, Review) | `bg-warning-primary text-warning-primary` | `bg-fg-warning-secondary` | `text-warning-primary` |
| Bad (Failed, Overdue, Suspended) | `bg-error-primary text-error-primary` | `bg-fg-error-secondary` | `text-error-primary` |
| Neutral (Draft, Paused, Inactive) | `bg-tertiary text-tertiary` | `bg-fg-quaternary` | `text-tertiary` |
| In progress (the thing the user is acting on) | `bg-brand-primary text-brand` | `bg-fg-brand-secondary` | `text-brand` |

**Banners** (an error or warning across a form or page) use the same set with a line: `border border-error_subtle bg-error-primary text-error-primary`.

**Category chips** already carry a ring (below). **Halo dots** (a dot inside a soft ring) use the utility 400 at 30% for the ring and the fg token for the dot: `bg-utility-success-400/30` around `bg-fg-success-secondary`.

## Category chips

Categories (course types, tags, client segments) aren't states, so they don't use green, amber or red. They use one recipe with a utility hue:

```html
<span class="rounded-sm px-2 bg-utility-blue-50 text-utility-blue-700 ring-1 ring-inset ring-utility-blue-200">Onboarding</span>
```

- Text 700 on 50 passes 4.5:1 in light and dark.
- Pick hues in this order so neighboring categories differ: blue, pink, orange, purple, fuchsia, green, yellow, gray.
- One category keeps one hue everywhere in the app.
- Brand (violet) is reserved for "selected" and "in progress"; it isn't a category color.

## Replacing raw palette classes

When you find a raw class in old code, this is its token. Variant prefixes (`hover:`, `focus:`, `disabled:`) and opacity modifiers carry over unchanged.

| Raw class | Token |
|---|---|
| `text-gray-900`, `-800` | `text-primary` |
| `text-gray-700` | `text-secondary` |
| `text-gray-600` | `text-tertiary` |
| `text-gray-500`, `-400` | `text-quaternary` (400 fails contrast as text) |
| `text-gray-300`, `-200` | `text-fg-disabled_subtle` (marks only) |
| `placeholder:text-gray-400` | `placeholder:text-placeholder` |
| `bg-white` | `bg-primary` |
| `bg-gray-50` · `hover:bg-gray-50` | `bg-secondary` · `hover:bg-primary_hover` |
| `bg-gray-100` · `hover:bg-gray-100` | `bg-tertiary` · `hover:bg-secondary_hover` |
| `bg-gray-200`, `-300` | `bg-quaternary` |
| `bg-gray-900` | `bg-primary-solid` |
| `border-gray-100` · `-200` · `-300`, `-400` | `border-tertiary` · `border-secondary` · `border-primary` |
| `divide-gray-100` · `-200` · `-300` | `divide-border-tertiary` · `divide-border-secondary` · `divide-border-primary` |
| `ring-gray-200` · `-300` | `ring-secondary` · `ring-primary` |
| `outline-gray-200` · `-300` | `outline-secondary` · `outline-primary` |
| `zinc-*`, `slate-*`, `neutral-*` | the matching gray token above |
| `text-violet-600`, `-700`, `text-indigo-500` | `text-brand` |
| `text-violet-800` · `hover:text-indigo-700` | `text-brand-secondary_hover` |
| `text-violet-400`, `-500` | `text-fg-brand-secondary` |
| `bg-violet-50` · `-100`, `-200` | `bg-brand-primary` · `bg-brand-secondary` |
| `bg-violet-400`, `-500` | `bg-fg-brand-secondary` |
| `bg-violet-600`, `-700`, `bg-indigo-600` · hover `-700`, `-800` | `bg-brand-solid` · `hover:bg-brand-solid_hover` |
| `border-violet-200`, `-300` | `border-utility-brand-200`, `-300` |
| `border-violet-400`, `-500`, `ring-violet-*`, `ring-indigo-*`, `outline-violet-*` | `border-brand`, `ring-brand`, `outline-brand` |
| `border-violet-600`, `-700` | `border-brand_alt` |
| `text-red-*`, `text-rose-600`, `-700` · hover | `text-error-primary` · `hover:text-error-primary_hover` |
| `text-rose-500` | `text-fg-error-secondary` |
| `bg-red-50`, `bg-rose-50` · `bg-red-100`, `bg-rose-100` | `bg-error-primary` · `bg-error-secondary` |
| `bg-red-600` · hover `-700` | `bg-error-solid` · `hover:bg-error-solid_hover` |
| `border-red-*`, `border-rose-*` | `border-error_subtle` (200–300) · `border-error` (500) |
| `text-green-600`, `-700`, `-800` · `-400`, `-500` | `text-success-primary` · `text-fg-success-secondary` |
| `bg-green-50` · `-100` | `bg-success-primary` · `bg-success-secondary` |
| `text-amber-*`, `text-yellow-*` (600–800) · (400–500) | `text-warning-primary` · `text-fg-warning-secondary` |
| `bg-amber-50`, `bg-yellow-50` · `bg-amber-100`, `bg-yellow-100` | `bg-warning-primary` · `bg-warning-secondary` |
| `bg-<status>-400/30` halos | `bg-utility-<success│warning│error│gray│brand>-400/30` |
| Blue, sky, cyan · pink, rose (category) · purple · fuchsia · orange · teal, emerald, lime | `utility-blue` · `utility-pink` · `utility-purple` · `utility-fuchsia` · `utility-orange` · `utility-green`, using 50 (fill), 200 (line), 500 (mark), 700 (text) |
| `hover:text-blue-600` on links | `hover:text-brand` |

## In plain CSS

Component `<style>` blocks and any third-party overrides use the same tokens as CSS variables: `var(--color-text-secondary)`, `var(--color-bg-secondary_hover)`, `var(--color-border-brand)`. Never a hex, `rgb()` or `oklch()` value.

The one exception is chart libraries that need literal colors: they take them from the chart palette (see the Data visualization section).
