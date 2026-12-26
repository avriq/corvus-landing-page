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
- `/schedule-audit` — conversion page: hero with audit request form, working session steps, promise/testimonial, and FAQ.
- `/privacy` — Privacy Policy.
- `/terms` — Terms & Conditions.

All pages are prerendered at build time. A global audit dialog is available through `useAudit()` and can be opened from header/CTA buttons.

## Key features

- **Static-first and SEO-ready** — prerendered pages, per-page metadata, Open Graph/Twitter cards, and JSON-LD.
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
  components/                  # UI: buttons, cards, FAQ, dialogs, forms, field controls, artwork
  sections/                    # landing + nebula + audit + cases + services + insights + about + trust
  pages/
    index.vue                  # landing page composition
    nebula.vue                 # Nebula product page
    schedule-audit.vue         # schedule audit conversion page
    about.vue                  # company page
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
    insights.ts                # insights library and article content
    trust.ts                   # trust center content
  composables/useAudit.ts      # audit dialog state
  plugins/reveal.ts            # v-reveal directive (IntersectionObserver)
server/api/
  audit.post.ts                # audit form endpoint
  report-request.post.ts       # trust center report request endpoint
  subscribe.post.ts            # insights newsletter endpoint
```

## Quick customization

- **Brand and metadata** — update title, description, Open Graph, and theme color in `nuxt.config.ts`.
- **Colors, typography, spacing** — update tokens in `:root` in `app/assets/css/main.css`.
- **Content** — update copy in `app/data/landing.ts`, `nebula.ts`, `audit.ts`, `cases.ts`, `services.ts`, `servicesIndex.ts`, `about.ts`, `insights.ts`, and `trust.ts`.
- **Forms and CTAs** — edit `AuditDialog.vue`, `AuditRequestForm.vue`, `TrustReportForm.vue`, `InsightsBriefForm.vue`, `InsightsBriefMiniForm.vue`, and `useAudit.ts`.
- **Legal pages** — edit `app/pages/privacy.vue` and `app/pages/terms.vue`.
- **Add a page** — create a file under `app/pages/`, then add `prerender: true` in `routeRules` if needed.
- **Remove a page** — delete its page, sections, data, and related `routeRules`.

When connecting a CMS later, replace imports in `app/data/` with `useFetch` or server routes; component structure does not need to change.

## Design tokens

Design tokens cover palette, semantic surface/text roles, spacing, radius, typography, layout, and control sizes. Primitive values live in `:root` in `app/assets/css/main.css`; components use variables such as `var(--ink-900)`, `var(--accent-500)`, and `var(--radius-xl)`.

## Backend integration

All forms validate input on the client before submitting to a server endpoint:

- **Audit** — `AuditDialog.vue` and `/schedule-audit` submit to `POST /api/audit`.
- **Trust Center reports** — `TrustReportForm.vue` submits to `POST /api/report-request`.
- **Insights newsletter** — `InsightsBriefForm.vue` / `InsightsBriefMiniForm.vue` submit to `POST /api/subscribe`.

The server validates payloads again and:

- if `NUXT_AUDIT_WEBHOOK_URL` is set, forwards the payload to that URL with `Authorization: Bearer <secret>` when `NUXT_AUDIT_WEBHOOK_SECRET` is set;
- if the webhook URL is empty, logs only non-PII metadata (source, submission time, and relevant status flags) on the server.

Copy `.env.example` to `.env`. Never commit `.env` or secrets. For production, connect the webhook handler to your chosen provider (CRM, ticketing, email) and add rate limiting at the application or edge/provider layer.

## Animation and performance

- Scroll reveal uses a single shared `IntersectionObserver` and only `opacity` + `transform`; content remains visible when JavaScript is disabled.
- The testimonial ticker runs as a linear infinite loop with two track copies for smooth looping; it pauses on hover/focus and becomes horizontal scroll under `prefers-reduced-motion`.
- Hero animations use CSS keyframes; modal, mobile menu, FAQ, pricing, and hover interactions use CSS transitions.
- `prefers-reduced-motion` is respected globally.
- All artwork/illustrations are inline SVG/CSS, with no external image requests.
- Fonts and icons are bundled locally; there are no third-party runtime requests.

## Deployment

The build produces a Nitro Node server (`.output/server/index.mjs`). For static hosting, run `pnpm generate` and deploy `.output/public`; the form endpoints require a Node/serverless host (Vercel, Netlify, Cloudflare, etc.) or a separate backend endpoint.
