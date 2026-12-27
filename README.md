# Corvus — Nuxt Landing Page Template

A modern landing page template for digital products and B2B services, with a complete sample implementation for **Corvus** — an enterprise cybersecurity brand. Built with **Nuxt 4 + Vue 3 + TypeScript**, static-first, lightweight, and ready to connect to a backend or CRM.

This is more than a single page: it includes a main landing page, the **Nebula** product page, a services index with detail pages, a case studies index with detail pages, an insights library with article pages, an about page, a trust center, a schedule audit conversion page, legal pages, and reusable lead-capture forms.

## What this landing page is for

This template is designed for marketing sites focused on lead generation, demos, or consultations. It is not a product catalog or online store. It works well for:

- **SaaS and B2B products** — features, pricing, case studies, integrations, and demo CTAs.
- **Cybersecurity, IT services, and managed services** — service pages, trust signals, certifications, and assessment booking.
- **Agencies and consultants** — service portfolio, process, team, testimonials, and contact forms.
- **Startups and product launches** — product pages, metrics, FAQ, and waitlist/demo flows.
- **Company profiles and professional services** — company overview, services, pricing plans, insights, and legal pages.

It can also be adapted for fintech, healthtech, developer tools, AI products, or education services by replacing copy, colors, and data in `app/data/`. It is less suitable for e-commerce, large product catalogs, or multi-author blogs without changes.

## Pages

- `/` — main landing page: hero, about, case studies, services, mission, capabilities, testimonials, process, team, pricing, insights, FAQ, and CTAs.
- `/nebula` — product page: operating layer, metrics, platform, integrations, proof/testimonials, trust, FAQ, and CTAs.
- `/services` — services index: service overview, engagement model, and CTA.
- `/services/[slug]` — service detail: hero, service surfaces, engagement, deliverables, FAQ, and CTA. Available slugs:
  - `penetration-testing`
  - `security-monitoring`
  - `incident-response`
  - `compliance-governance`
- `/cases` — case studies index with a library of published case studies.
- `/cases/[slug]` — case study detail: hero, challenge, approach, result, and CTA. Available slugs:
  - `global-banking-infrastructure-security`
  - `healthcare-data-compliance`
  - `cloud-infrastructure-hardening`
- `/about` — company page: hero, beliefs, values, team, and CTA.
- `/insights` — insights library: hero, article grid, newsletter form, and CTA.
- `/insights/[slug]` — article detail: hero, article body, and CTA.
- `/trust` — trust center: certifications, security practices, subprocessors, report request form, and responsible disclosure.
- `/careers` — careers page: culture, values, open roles, hiring process, and CTA.
- `/documentation` — documentation home: what the design system is, how to use it, how to ship a page, and the AI/agent workflow (`AGENTS.md`, project skill, references).
- `/documentation/foundations` — foundations: grid, color tokens, typography & spacing, rules & motion, accessibility & QA.
- `/documentation/ui-kit` — UI Kit inventory, component usage, and page patterns.
- `/schedule-audit` — conversion page: hero with audit request form, working session steps, promise/testimonial, and FAQ.
- `/privacy` — Privacy Policy.
- `/terms` — Terms & Conditions.

All pages are prerendered at build time. A global audit dialog is available through `useAudit()` and can be opened from header/CTA buttons.

## Key features

- **Static-first and SEO/GEO-ready** — prerendered pages, canonical URLs, Open Graph/Twitter cards, `/og-image.png`, JSON-LD `@graph` (`Organization`, `WebSite`, `BreadcrumbList`, page schema, `FAQPage`), plus `/robots.txt`, `/sitemap.xml`, and `/llms.txt`.
- **Lead-capture forms** — audit dialog and `/schedule-audit` form submit to `POST /api/audit`; the Trust Center report form submits to `POST /api/report-request`; the insights newsletter form submits to `POST /api/subscribe`. All have client and server validation, honeypots, and consent checks where relevant.
- **Optional backend** — payloads can be forwarded to a webhook, CRM, or email provider using a bearer secret from environment variables.
- **Centralized content** — all copy, pricing, FAQ, testimonials, case studies, services, insights, and links live in typed TypeScript data files.
- **Native CSS + design tokens** — no runtime CSS-in-JS and no heavy animation framework.
- **Local assets** — Inter/Geist Mono via Fontsource, Lucide icons, and inline SVG/CSS illustrations; no third-party requests at runtime.
- **Responsive and accessible** — mobile navigation, dialog, FAQ, focus states, and `prefers-reduced-motion` support.

## Stack

- **Nuxt 4.7** (Vue 3.5, Vue Router 5, Nitro) — prerendered routes for all marketing pages
- **TypeScript** strict mode
- **Native CSS + design tokens**
- **Lucide Vue Next** — icons imported on demand and tree-shaken
- **Fontsource** — Inter 400/500/600 + Geist Mono 500, Latin subset, self-hosted
- **Server routes** — `POST /api/audit`, `POST /api/report-request`, `POST /api/subscribe` for payload validation and optional webhook delivery

There is no state library, runtime UI kit, or smooth-scroll library. Small interactions are handled directly with Vue.

## Running locally

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

```bash
pnpm typecheck
pnpm build
pnpm preview
pnpm generate   # static output in .output/public
```

## Structure

```text
app/
  app.vue                      # shell: header, main, footer, audit dialog
  assets/css/main.css          # tokens + reset + grid/editorial helpers + reveal
  assets/css/themes.css        # predefined business color palettes
  components/                  # UI: buttons, cards, FAQ, dialogs, forms, field controls, artwork
  sections/                    # landing + nebula + audit + cases + services + insights + about + trust + careers
  pages/
    index.vue                  # landing page composition
    nebula.vue                 # Nebula product page
    schedule-audit.vue         # schedule audit conversion page
    about.vue                  # company page
    careers.vue                # careers page
    cases/index.vue            # case studies index
    cases/[slug].vue           # case study detail
    services/index.vue         # services index
    services/[slug].vue        # service detail
    insights/index.vue         # insights library
    insights/[slug].vue        # insight article
    trust.vue                  # trust center
    privacy.vue                # legal page
    terms.vue                  # legal page
  data/
    landing.ts                 # landing content and shared site links
    nebula.ts                  # Nebula page content
    audit.ts                   # schedule audit page content
    cases.ts                   # case study content
    services.ts                # service detail content
    servicesIndex.ts           # services index content
    about.ts                   # about page content
    careers.ts                 # careers page content
    insights.ts                # insights library and article content
    trust.ts                   # trust center content
  composables/useAudit.ts      # audit dialog state
  composables/usePageSeo.ts    # metadata, canonical, OG/Twitter, JSON-LD @graph
  plugins/reveal.ts            # v-reveal directive (IntersectionObserver)
server/api/
  audit.post.ts                # audit form endpoint
  report-request.post.ts       # trust center report request endpoint
  subscribe.post.ts            # insights newsletter endpoint
server/routes/
  robots.txt.ts                # /robots.txt
  sitemap.xml.ts               # /sitemap.xml (static + dynamic slugs)
  llms.txt.ts                  # /llms.txt for AI/LLM crawlers
public/og-image.png            # 1200×630 social share image
scripts/generate-theme.mjs     # derive a full theme preset from 3 brand colors
AGENTS.md                      # first-read instructions for AI coding agents
skills/corvus-template/        # tool-agnostic agent skill
  SKILL.md                     # page builder, business adaptation, and theme workflows
  references/                  # detailed playbooks (pages, business adaptation, themes, SEO/GEO)
```

## Quick customization

- **Brand and metadata** — update title, description, Open Graph, and theme color in `nuxt.config.ts`.
- **Colors, typography, spacing** — switch presets with `htmlAttrs['data-theme']` in `nuxt.config.ts` and `app/assets/css/themes.css`, or update base tokens in `app/assets/css/main.css`.
- **Content** — update copy in `app/data/landing.ts`, `nebula.ts`, `audit.ts`, `cases.ts`, `services.ts`, `servicesIndex.ts`, `about.ts`, `insights.ts`, `trust.ts`, and `careers.ts`.
- **Forms and CTAs** — edit `AuditDialog.vue`, `AuditRequestForm.vue`, `TrustReportForm.vue`, `InsightsBriefForm.vue`, `InsightsBriefMiniForm.vue`, and `useAudit.ts`.
- **Legal pages** — edit `app/pages/privacy.vue` and `app/pages/terms.vue`.
- **Add a page** — create a file under `app/pages/`, then add `prerender: true` in `routeRules` if needed.
- **Remove a page** — delete its page, sections, data, and related `routeRules`.

When connecting a CMS later, replace imports in `app/data/` with `useFetch` or server routes; component structure does not need to change.

## Design tokens and themes

Design tokens cover palette, semantic surface/text roles, spacing, radius, typography, layout, and control sizes. Primitive values live in `:root` in `app/assets/css/main.css`; components use variables such as `var(--ink-900)`, `var(--accent-500)`, and `var(--radius-xl)`.

Predefined palettes live in `app/assets/css/themes.css`: `cybersecurity` (default), `saas-tech`, `health`, `insurance`, `real-estate`, `construction`, `non-profit`, `auto-garage`, `education`, `psychology`, `finance-legal`, `hospitality`, `wellness-beauty`, `creative-agency`, `logistics`, and `agriculture`. Set `app.head.htmlAttrs['data-theme']` in `nuxt.config.ts` to switch.

### Bring your own colors (3 brand colors → full palette)

If you only have a primary color, a dark secondary anchor, and a light tertiary/surface color, generate the full token scale automatically:

```bash
npm run theme:create -- \
  --name my-brand \
  --primary "#0e9f8e" \
  --secondary "#0b252b" \
  --tertiary "#f4faf9"
```

The generator derives matching tokens without external dependencies:

- `--primary` → `--accent-500/600/700/glow/soft/soft-text` + contrast-safe `--accent-contrast`
- `--secondary` → full dark surface scale `--ink-950…500` + `--line-dark`
- `--tertiary` → light surface scale `--paper-100/50`
- neutral gray scale `--neutral-600…100` stays subtly tinted to match the palette

It appends or updates `:root[data-theme='my-brand']` in `app/assets/css/themes.css`. Then switch to it in `nuxt.config.ts`:

```ts
htmlAttrs: { lang: 'en', 'data-theme': 'my-brand' }
```

Use `--print` to preview the CSS block without writing the file, or `--success "#2fb67c"` to override the semantic success color. The same guidance lives in `skills/corvus-template/references/themes.md`.

## AI agent workflow

Coding agents should read `AGENTS.md` first. It points to the tool-agnostic project skill at `skills/corvus-template/SKILL.md`, covering:

- page/section creation using existing components and route conventions;
- adapting the entire template to a new business or industry;
- choosing/applying theme presets and adding custom palettes.

Reference playbooks live in `skills/corvus-template/references/`: `page-builder.md`, `business-adaptation.md`, `themes.md`, and `seo-geo.md`.

### Example prompts

**Create a new page** — uses the component-first workflow and registers the route.

```text
Add a /resources page with a hero, a downloadable guides grid, an FAQ, and a CTA.
Use the existing components and match the current page style.
```

The agent should read the skill and `page-builder.md`, create typed content in `app/data/resources.ts`, compose sections in `app/sections/resources/`, reuse existing cards/buttons/FAQ, add `app/pages/resources.vue` with `useHead` metadata/JSON-LD, register `/resources` in `routeRules`, update navigation if appropriate, and run typecheck.

**Adapt the whole template to a business** — uses the business adaptation workflow.

```text
Make this template fit "Kopi Lestari Djaya", a coffee shop in Yogyakarta.
We sell single-origin coffee, pour-over workshops, and a monthly bean subscription.
Our customers are students, remote workers, and local offices. Primary CTA: reserve a table.
Use the right palette and adjust all pages so they feel consistent for the shop.
```

The agent should read `business-adaptation.md`, select the `hospitality` theme, adapt every page and shared nav/footer/metadata, remap `/services`, `/cases`, `/trust`, `/schedule-audit`, and `/nebula` to relevant shop content (or remove irrelevant routes cleanly), update forms/legal placeholders, remove stale cybersecurity copy, and verify all routes.

**Use a predefined palette** — uses the theme workflow.

```text
Apply the insurance color palette to this template.
```

The agent should read `themes.md`, set `htmlAttrs['data-theme'] = 'insurance'` in `nuxt.config.ts`, check contrast and hard-coded accent colors, and run typecheck without rewriting the page structure.

**Generate a palette from brand colors** — uses the theme generator.

```text
Our brand colors are primary #0e9f8e, dark secondary #0b252b, and light surface #f4faf9.
Create a matching theme and apply it.
```

The agent should run `npm run theme:create -- --name <key> --primary ... --secondary ... --tertiary ...`, set `data-theme` in `nuxt.config.ts`, verify derived accent/ink/paper/neutral tokens and contrast, and run typecheck.

## SEO, schema, and GEO

- `usePageSeo()` in `app/composables/usePageSeo.ts` sets canonical URL, title/description, Open Graph/Twitter, robots meta, and a JSON-LD `@graph` (`Organization`, `WebSite`, `BreadcrumbList`, page schema, and optional `FAQPage`) for every page.
- `/robots.txt`, `/sitemap.xml`, and `/llms.txt` are generated by Nitro routes and prerendered at build time. Dynamic slugs come from the typed data files.
- `public/og-image.png` is the default 1200×630 social image.
- `NUXT_PUBLIC_SITE_URL` and `NUXT_PUBLIC_SITE_NAME` override the site identity for canonical URLs, schema, sitemap, robots, and `llms.txt`.
- Local businesses can swap `Organization` for `LocalBusiness` (address, geo, hours, service area) using the recipe/checklist in `skills/corvus-template/references/seo-geo.md`.

## Backend integration

All forms validate input on the client before submitting to a server endpoint:

- **Audit** — `AuditDialog.vue` and `/schedule-audit` submit to `POST /api/audit`.
- **Trust Center reports** — `TrustReportForm.vue` submits to `POST /api/report-request`.
- **Insights newsletter** — `InsightsBriefForm.vue` / `InsightsBriefMiniForm.vue` submit to `POST /api/subscribe`.

The server validates payloads again and:

- if `NUXT_AUDIT_WEBHOOK_URL` is set, forwards the payload to that URL with `Authorization: Bearer <secret>` when `NUXT_AUDIT_WEBHOOK_SECRET` is set;
- if the webhook URL is empty, logs only non-PII metadata (source, submission time, and relevant status flags) on the server.

Copy `.env.example` to `.env`. Set `NUXT_PUBLIC_SITE_URL` / `NUXT_PUBLIC_SITE_NAME` for production metadata, sitemap, and `llms.txt`. Never commit `.env` or secrets. For production, connect the webhook handler to your chosen provider (CRM, ticketing, email) and add rate limiting at the application or edge/provider layer.

## Animation and performance

- Scroll reveal uses a single shared `IntersectionObserver` and only `opacity` + `transform`; content remains visible when JavaScript is disabled.
- The testimonial ticker runs as a linear infinite loop with two track copies for smooth looping; it pauses on hover/focus and becomes horizontal scroll under `prefers-reduced-motion`.
- Hero animations use CSS keyframes; modal, mobile menu, FAQ, pricing, and hover interactions use CSS transitions.
- `prefers-reduced-motion` is respected globally.
- All artwork/illustrations are inline SVG/CSS, with no external image requests.
- Fonts and icons are bundled locally; there are no third-party runtime requests.

## Deployment

The build produces a Nitro Node server (`.output/server/index.mjs`). For static hosting, run `pnpm generate` and deploy `.output/public`; the form endpoints require a Node/serverless host (Vercel, Netlify, Cloudflare, etc.) or a separate backend endpoint.
