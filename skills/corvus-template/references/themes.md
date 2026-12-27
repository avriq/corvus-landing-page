# Theme and Palette Reference

The template ships with a token-based theme system.

## 1. How the theme system works

- `app/assets/css/main.css` defines the base token contract and default `:root` palette (`cybersecurity`).
- `app/assets/css/themes.css` defines preset overrides using `:root[data-theme="<key>"]`.
- `nuxt.config.ts` loads `themes.css` after `main.css` and sets the active key on `<html>`:

```ts
css: ['~/assets/css/main.css', '~/assets/css/themes.css'],
app: {
  head: {
    htmlAttrs: { lang: 'en', 'data-theme': 'cybersecurity' }
  }
}
```

To switch theme, change only the `data-theme` value. Example:

```ts
htmlAttrs: { lang: 'en', 'data-theme': 'health' }
```

No component changes are required when switching between presets.

## 2. Token contract

Use these variables in components and sections instead of raw brand colors:

```css
/* Core palette */
--ink-950, --ink-900, --ink-800, --ink-700, --ink-600, --ink-500
--line-dark
--neutral-600, --neutral-500, --neutral-400, --neutral-300, --neutral-200, --neutral-100
--paper-100, --paper-50

/* Accent + feedback */
--accent-500, --accent-600, --accent-700, --accent-glow
--accent-soft, --accent-soft-text, --accent-contrast
--success

/* Semantic aliases (already derived from the variables above) */
--page, --card
--surface-inverse, --surface-inverse-raised, --surface-inverse-soft
--text-primary, --text-secondary, --text-muted, --text-on-inverse, --text-on-inverse-muted, --text-accent
--border-subtle, --border-inverse, --accent
```

Usage rules:

- `--accent-soft` = light accent surface (chips/cards/highlights on light backgrounds)
- `--accent-soft-text` = readable accent text on dark surfaces
- `--accent-contrast` = text/icon color placed on `--accent-500`
- `--surface-inverse-*` + `--text-on-inverse*` = dark thematic panels
- Prefer `var(--text-secondary)` / `var(--text-muted)` over hard-coded grays.

## 3. Predefined presets

All keys below are implemented in `app/assets/css/themes.css` (default `cybersecurity` lives in `main.css`):

| Key | Best for | Palette character |
| --- | --- | --- |
| `cybersecurity` | Security, SaaS, default demo | Ink black + vivid orange |
| `saas-tech` | SaaS, developer tools, AI product | Deep navy + electric blue |
| `health` | Clinic, dental, hospital, wellness | Deep teal + fresh mint |
| `insurance` | Insurance, financial protection | Navy + trust gold |
| `real-estate` | Property, developer, agency | Warm ivory + forest green |
| `construction` | Contractor, renovation, civil works | Charcoal + safety amber |
| `non-profit` | Foundation, community, NGO | Evergreen + warm coral |
| `auto-garage` | Workshop, detailing, automotive | Graphite + racing red |
| `education` | Course, bootcamp, school | Indigo + sunflower yellow |
| `psychology` | Counseling, therapy, coaching | Calm lavender + sage gray |
| `finance-legal` | Law firm, accounting, advisory | Charcoal + muted brass |
| `hospitality` | Restaurant, hotel, cafe | Espresso + terracotta cream |
| `wellness-beauty` | Salon, spa, beauty brand | Plum + rose |
| `creative-agency` | Design/creative studio | Ink violet + lilac |
| `logistics` | Delivery, freight, supply chain | Deep navy + cobalt |
| `agriculture` | Farm, agribusiness, produce | Forest green + harvest gold |

Business-to-theme quick picks:

- health → `health`
- insurance → `insurance`
- real estate → `real-estate`
- construction → `construction`
- non-profit → `non-profit`
- auto garage → `auto-garage`
- course/education → `education`
- psychology consultation → `psychology`
- SaaS/tech → `saas-tech`
- agency → `creative-agency`
- finance/legal → `finance-legal`
- hospitality → `hospitality`
- wellness/beauty → `wellness-beauty`
- logistics → `logistics`
- agriculture → `agriculture`
- cybersecurity/default → `cybersecurity`

## 4. Generate a preset from 3 brand colors

When the user provides only a primary color plus two supporting/secondary colors, do not guess token values by hand. Use the generator:

```bash
npm run theme:create -- \
  --name my-brand \
  --primary "#0e9f8e" \
  --secondary "#0b252b" \
  --tertiary "#f4faf9"
```

Role mapping:

- `--primary` = main brand/action color → `--accent-500/600/700/glow/soft/soft-text/contrast`
- `--secondary` = dark anchor → `--ink-950…500` + `--line-dark`
- `--tertiary` = light surface color → `--paper-100/50`
- `--success` = optional semantic green override
- Neutral scale is derived automatically and subtly tinted to match the colors.
- `--accent-contrast` is picked automatically using WCAG contrast of dark vs white text on the primary color.

Step by step:

1. Run `npm run theme:create -- --name <key> --primary "#..." --secondary "#..." --tertiary "#..."` (add `--print` to preview only).
2. Inspect contrast and the generated block in `app/assets/css/themes.css`.
3. Set `htmlAttrs['data-theme'] = '<key>'` in `nuxt.config.ts` and update the `theme-color` meta.
4. If the result needs tweaking, edit the generated block directly or rerun the script (it updates the same key).

The script expects a dark secondary and a light tertiary; if the user supplies three similar/light colors, choose the darkest as `--secondary`, the lightest as `--tertiary`, and the most saturated as `--primary` before running it.

## 5. Add or customize a preset manually

1. Copy a block in `app/assets/css/themes.css`.
2. Use a new lowercase kebab-case key, e.g.:

```css
:root[data-theme='my-business'] {
  --ink-950: #...
  --ink-900: #...
  --ink-800: #...
  --ink-700: #...
  --ink-600: #...
  --ink-500: #...
  --line-dark: #...
  --neutral-600: #...
  --neutral-500: #...
  --neutral-400: #...
  --neutral-300: #...
  --neutral-200: #...
  --neutral-100: #...
  --paper-100: #...
  --paper-50: #...
  --accent-500: #...
  --accent-600: #...
  --accent-700: #...
  --accent-glow: #...
  --accent-soft: #...
  --accent-soft-text: #...
  --accent-contrast: #...
  --success: #...
}
```

3. Set `htmlAttrs['data-theme'] = 'my-business'` in `nuxt.config.ts`.
4. Update `theme-color` meta in `nuxt.config.ts` to match `--ink-800` or `--ink-900`.

### Contrast rules

- `--accent-contrast` must be readable on `--accent-500` (use dark text for yellow/amber/coral accents; white for deep navy/forest/plum accents).
- `--text-primary` (`--ink-900`) must be readable on `--paper-100`/`--paper-50`.
- `--text-on-inverse` is white and must stay readable on `--surface-inverse` (`--ink-800`). Do not make `--ink-800` too light.
- Keep `--accent-soft-text` light enough for dark sections and `--accent-soft` light enough for dark text on light sections.
- Check selection highlight (`--accent-500` + `--accent-contrast`), skip link, focus outline, buttons, chips, and status pills.

## 6. Audit hard-coded colors

Search for literal colors before finishing:

```bash
grep -rnE '#[0-9a-fA-F]{3,8}' app/components app/sections app/assets/css
```

- Replace brand-colored literals with tokens.
- Neutral `#ffffff` text on intentionally dark art or `#000` shadows can remain when intentional.
- Inline SVG illustrations (`NebulaConsole.vue`, `CaseArt.vue`, `InsightArt.vue`, etc.) may include hard-coded accent stops; replace or rework them when doing a full rebrand so artwork does not clash with the selected theme.
- Do not use raw colors for new components; use `--accent-*`, `--ink-*`, `--paper-*`, `--neutral-*`, and semantic aliases.
