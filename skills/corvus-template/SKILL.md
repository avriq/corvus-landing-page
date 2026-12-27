---
name: corvus-template
description: Build new pages, adapt this Nuxt landing page template to any business or industry, and switch or add color palettes. Use when adding pages/sections/components, rebranding the template for a new business, editing copy across all pages, or changing theme colors.
---

# Corvus Template Skill

Use this skill for any change that adds a page, creates a section/component, adapts the template to a new business, or changes the visual theme.

## Operating contract

Before editing:

1. Read the matching reference file:
   - Page/section/component work → `references/page-builder.md`
   - Business/industry adaptation → `references/business-adaptation.md`
   - Colors/themes → `references/themes.md`
   - SEO, schema, sitemap/robots/llms.txt, or local/GEO work → `references/seo-geo.md`
2. Inspect the closest existing page, section, data file, and component. Copy its pattern instead of inventing a new one.
3. Keep all content typed and data-driven. Never hard-code large copy blocks inside templates.
4. Use design tokens from `app/assets/css/main.css` and presets from `app/assets/css/themes.css`. No raw brand accent hex values in new CSS.
5. Never commit `.env`, credentials, tokens, or private data.

## Workflow A — Create a new page

Full recipe and component catalog: `references/page-builder.md`.

1. **Choose the route** under `app/pages/`. Use kebab-case files; use `[slug].vue` for dynamic detail pages with a typed helper in `app/data/`.
2. **Create/extend data** in `app/data/<page>.ts` with exported interfaces and arrays/helpers.
3. **Compose sections** in `app/sections/<page>/`. Reuse existing components before writing new markup. Sections must stay focused and responsive.
4. **Create the page file** with the standard contract:
   - `<script setup lang="ts">`
   - `usePageSeo` with title, description, breadcrumbs, and relevant JSON-LD (`faqPageNode` for FAQs)
   - imports from data + section components
   - `<div id="top" aria-hidden="true" />`
   - a complete page composition inside `<template>`
5. **Register the route** in `nuxt.config.ts` `routeRules` with `{ prerender: true }`. For dynamic slugs, list each generated slug (template is static-first).
   Also add dynamic slugs to `server/routes/sitemap.xml.ts` and update `server/routes/llms.txt.ts` when relevant.
6. **Wire navigation** if the page is discoverable: update `app/data/landing.ts` (`navLinks`, `companyLinks`, `legalLinks`, `socialLinks`) and, if the page behaves like a dark-hero/CTA page, update `app/components/SiteHeader.vue` and `app/components/SiteFooter.vue`.
7. **Forms only when needed.** Use existing field components (`FieldText`, `FieldSelect`, `FieldTextarea`, etc.) and follow the existing server endpoint pattern in `server/api/` with validation, honeypot, and optional webhook forwarding.
8. **Verify**:
   - `./node_modules/.bin/nuxt typecheck`
   - open the route in dev
   - check mobile/tablet breakpoints
   - check all links and header CTA state
   - confirm no console errors and no hard-coded colors/large copy in the template

### Component-first rule

Check `app/components/` first. Existing reusable pieces include:

- Layout/actions: `SplitButton`, `FaqItem`, `LegalDocument`, `SiteHeader`, `SiteFooter`
- Cards/content: `ServiceCard`, `ValueCard`, `PersonCard`, `PlaybookCard`, `EngagementCard`, `StatCard`, `TestimonialCard`, `PlanCard`, `InsightCard`, `InsightCover`, `ServiceIndexPanel`, `DataTable`, `FilterToolbar`, `PullQuote`, `FieldNoteCallout`, `NebulaConsole`, `CaseArt`, `InsightArt`
- Forms: `FieldText`, `FieldTextarea`, `FieldSelect`, `FieldSearch`, `FieldNumber`, `FieldDate`, `FieldFile`, `ControlCheckbox`, `ControlRadio`, `ControlSwitch`, `ControlSlider`, `AuditDialog`, `AuditRequestForm`, `TrustReportForm`, `InsightsBriefForm`, `InsightsBriefMiniForm`

If no component fits, create a small typed component in `app/components/` and keep it usable by future pages. Do not fork an existing card just to change spacing or color; extend props or use scoped CSS.

### Visual rules

- Use global utilities from `app/assets/css/main.css`: `.container`, `.section`, `.section--light`, `.section--white`, `.section--dark`, `.section-head`, `.section-label`, `.section-title`, `.dim`, `.sr-only`.
- Use existing responsive breakpoints (`1180px`, `900px`, `720px`) and `v-reveal` / `v-reveal="80"` for scroll reveal where appropriate.
- Keep illustrations inline SVG/CSS. Do not add external images, fonts, or runtime requests.
- Respect `prefers-reduced-motion` for any new animation.
- Use semantic HTML, labeled controls, visible focus states, and `aria-*` attributes for interactive sections.

## Workflow B — Adapt the template to a business

Detailed intake form, page matrix, and vertical playbooks: `references/business-adaptation.md`.

Trigger this workflow whenever the user describes a business, industry, service, product, or offers and wants the template to fit it.

### Intake

Collect the minimum profile. If details are missing, ask **one compact batch** of questions; if the user says to proceed, choose sensible placeholders and list assumptions at the end.

- Business name, industry/type, location/service area
- What the business does (one-line positioning)
- Services/offers: name + description + outcome/who it is for (for service businesses, list each service)
- Target audience and main differentiator/proof
- Primary CTA (book consultation, request quote, schedule visit, start trial, enroll, etc.)
- Contact info, hours, legal entity, and pages needed (services, cases, insights, trust, careers, product/flagship)
- Preferred theme if known; otherwise select from `references/themes.md`

### Execute across the whole template

1. **Select theme** in `nuxt.config.ts` (`htmlAttrs['data-theme']`) using `references/themes.md`; extend `app/assets/css/themes.css` only if needed.
2. **Rewrite content data** in every `app/data/*.ts` file that applies. Keep types/helpers intact. Replace section copy that is hard-coded inside `app/sections/**` too.
3. **Remap the page model** (do not leave cybersecurity-only pages around):
   - `/services` + `/services/[slug]` → services, treatments, offerings, or packages; use one entry per real service.
   - `/cases` + `/cases/[slug]` → projects, client results, before/after stories; remove if no proof content.
   - `/trust` → certifications, licenses, insurance, guarantees, safety/quality standards, or remove route/nav/footer links if not relevant.
   - `/schedule-audit` → primary conversion page (consultation, quote, site visit, trial, enrollment); adapt form labels/options and server context.
   - `/nebula` → flagship product/offer if the business sells a distinct product; otherwise remap or remove the route and all links.
   - `/about`, `/careers`, `/insights`, `/privacy`, `/terms` → keep and adapt; update legal placeholders for the real entity.
4. **Update shared shell**: header CTA labels/hrefs, active-nav logic, footer description, link columns, footer status/certification line, social links, and site metadata in `nuxt.config.ts`.
5. **Update metadata and JSON-LD** on every page through `usePageSeo` (`Organization`/`LocalBusiness`/`Service`/`Article`/`JobPosting` types as appropriate). Update `siteName`, `siteUrl`, `llms.txt`, and `og-image.png`; use `references/seo-geo.md` for local `LocalBusiness` schema and GEO checks.
6. **Update forms** (labels, placeholders, select options, consent text, context payload) in components and `server/api/*` validators without dropping validation/honeypot behavior.
7. **Remove stale brand/industry copy** with the grep checklist in `references/business-adaptation.md`. Do not leave “Corvus”, “Nebula”, “cybersecurity”, “penetration testing”, “security audit”, etc. unless they are intentionally the new brand/industry.
8. **Verify every route**, not just `/`: typecheck, dev smoke check, mobile layout, all navigation/footer links, robots/sitemap/llms, and a final assumption list.

### Business adaptation checklist

- [ ] Theme selected and applied with readable contrast
- [ ] All pages and data files coherent for the new business
- [ ] Services/offers match what the user described
- [ ] Navigation, header CTA, and footer links valid (no dead links)
- [ ] Forms and server validation updated and still safe
- [ ] Metadata, Open Graph, Twitter, JSON-LD updated
- [ ] Legal pages reflect real entity/placeholders
- [ ] No stale industry/brand terms or old PII
- [ ] Typecheck passes and no secrets are present

## Workflow C — Change colors / theme

Full token contract and palette table: `references/themes.md`.

1. Pick a preset key from `app/assets/css/themes.css` (for example `health`, `insurance`, `real-estate`, `construction`, `non-profit`, `auto-garage`, `education`, `psychology`, `saas-tech`, `finance-legal`, `hospitality`, `wellness-beauty`, `creative-agency`, `logistics`, `agriculture`, or default `cybersecurity`).
2. Set it in `nuxt.config.ts`:
   ```ts
   app: {
     head: {
       htmlAttrs: { lang: 'en', 'data-theme': 'health' }
     }
   }
   ```
3. Use tokens only in new CSS: `--ink-*`, `--neutral-*`, `--paper-*`, `--accent-500/600/700/glow/soft/soft-text/contrast`, `--success`, `--line-dark`, and semantic aliases.
4. If a new preset is needed and the user has 3 brand colors, prefer the generator: `npm run theme:create -- --name <key> --primary "#..." --secondary "#..." --tertiary "#..."` (derive the full token scale automatically; see `references/themes.md`). Otherwise copy a block in `app/assets/css/themes.css`, keep the same token contract, and ensure `--accent-contrast` is readable on `--accent-500`.
5. Audit stray hard-coded accent colors before finishing:
   ```bash
   grep -rnE '#[0-9a-fA-F]{6}' app/components app/sections app/assets/css
   ```
   Replace brand-colored literals with tokens where they affect the theme. Purely neutral white/black text or one-off illustration gradients can remain if intentional.

## Reference files

- `references/page-builder.md` — page anatomy, component catalog, styling/SEO/route checklist
- `references/business-adaptation.md` — intake template, page remap matrix, vertical playbooks, stale-copy grep list
- `references/themes.md` — token contract, preset table, custom palette recipe, business-to-theme mapping
- `references/seo-geo.md` — metadata helper, schema map, LocalBusiness snippet, robots/sitemap/llms.txt, GEO checklist

## Definition of done

1. Reused existing components; no unnecessary new library/component.
2. Content lives in typed data files; template files stay compositional.
3. Tokens/themes drive colors; accessible contrast and focus states remain.
4. Every new route is prerendered and discoverable where intended; sitemap/llms.txt updated when needed.
5. Metadata/OG/Twitter/JSON-LD complete via `usePageSeo` on every page; local businesses use `LocalBusiness` schema.
6. Visual check on desktop + mobile; `prefers-reduced-motion` respected.
7. `./node_modules/.bin/nuxt typecheck` passes.
8. No `.env`, credentials, or private data added.
