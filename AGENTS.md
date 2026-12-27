# AGENTS.md — Read This First

This repository is a **Nuxt 4 + Vue 3 + TypeScript** marketing landing page template (sample brand: Corvus). Any AI coding agent working in this repository must follow this file before editing code, content, routes, or themes.

## Mandatory first step

Read the project skill before starting:

- **Skill:** `skills/corvus-template/SKILL.md`
- Then load the relevant reference:
  - Creating/editing a page, section, or component → `skills/corvus-template/references/page-builder.md`
  - Adapting the template to a different business/industry → `skills/corvus-template/references/business-adaptation.md`
  - Changing colors or applying a business palette → `skills/corvus-template/references/themes.md`
  - SEO, structured data, sitemap/robots/llms.txt, or local/GEO work → `skills/corvus-template/references/seo-geo.md`

## Non-negotiables

1. **Reuse before creating.** Use existing components in `app/components/` and patterns in `app/sections/` and `app/pages/`. Create a new shared component only when no existing component fits, and keep it typed and token-driven.
2. **Data-driven content.** Put page content in `app/data/<page>.ts` with exported TypeScript interfaces/helpers. Do not bury large copy blocks in templates.
3. **Design tokens only.** Use CSS variables from `app/assets/css/main.css` and theme overrides in `app/assets/css/themes.css`. Do not hard-code brand accent colors in new components.
4. **Every route is registered.** Add `prerender: true` to `routeRules` in `nuxt.config.ts` for new marketing routes. Update `SiteHeader.vue` / `SiteFooter.vue` / `app/data/landing.ts` navigation when a route should be discoverable.
5. **Every page is SEO-complete.** Use `useHead` with title, description, Open Graph, Twitter card, and relevant JSON-LD; include `<div id="top" aria-hidden="true" />` in page templates.
6. **Business adaptation touches all pages.** When the user describes a business/industry, do not rewrite only the landing page. Follow the full adaptation workflow so every route, shared nav, metadata, form, and legal page becomes coherent for that business.
7. **No secrets. Never commit `.env`.** Keep `.env.example` placeholders empty. Server-only config stays in `runtimeConfig`.
8. **Verify before finishing.** Run `./node_modules/.bin/nuxt typecheck` (or `pnpm typecheck` if pnpm is available). Check every touched route in dev, including mobile widths and `prefers-reduced-motion` expectations.

## Project quick map

```text
app/pages/          route files (14 routes, all prerendered)
app/sections/       page section components grouped by page/domain
app/components/     reusable UI, cards, tables, filters, forms, field controls
app/data/           typed content models and data for every page
app/assets/css/     main.css (tokens + utilities), themes.css (business palettes)
app/composables/    usePageSeo (metadata, canonical, OG/Twitter, JSON-LD graph)
server/api/         form endpoints: audit, report-request, subscribe
server/routes/      robots.txt, sitemap.xml, llms.txt
nuxt.config.ts      metadata, routeRules, runtimeConfig (siteUrl/siteName), data-theme
```

Default theme is set in `nuxt.config.ts`:

```ts
htmlAttrs: { lang: 'en', 'data-theme': 'cybersecurity' }
```

Change only the `data-theme` value (or add a custom preset in `app/assets/css/themes.css`) to re-skin the template.

## Useful commands

```bash
./node_modules/.bin/nuxt dev       # local dev server (or npm run dev)
./node_modules/.bin/nuxt typecheck # required validation check
./node_modules/.bin/nuxt build     # production build
./node_modules/.bin/nuxt generate  # static output in .output/public
npm run theme:create -- --name <key> --primary "#..." --secondary "#..." --tertiary "#..."
```

When a user asks for a new feature, page, business adaptation, or palette change, start by reading the skill and relevant reference files above. Do not guess the repo conventions.
