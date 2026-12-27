# Page Builder Reference

Use this reference when adding a page, section, component, or route.

## 1. Page anatomy

Every marketing page follows this shape:

```vue
<script setup lang="ts">
import PageHeroSection from '~/sections/page/PageHeroSection.vue'
import PageBodySection from '~/sections/page/PageBodySection.vue'
import { faqPageNode, usePageSeo } from '~/composables/usePageSeo'
import { pageItems, pageFaqs } from '~/data/page'

const title = 'Page title — Brand®'
const description = 'One clear sentence about this page.'

usePageSeo({
  title,
  description,
  breadcrumbs: [{ name: 'Page name', path: '/page' }],
  jsonLd: [
    {
      '@type': 'WebPage',
      name: title,
      description
    },
    faqPageNode(pageFaqs)
  ]
})
</script>

<template>
  <div id="top" aria-hidden="true" />
  <PageHeroSection />
  <PageBodySection :items="pageItems" />
</template>
```

Rules:

- Use `usePageSeo` on every page: it sets title, description, canonical, Open Graph, Twitter, robots, and a JSON-LD `@graph` containing global `Organization`/`WebSite`, breadcrumbs, and your page nodes. Add page-specific schema (`Service`, `Article`, `ItemList`, `JobPosting`, `ContactPage`, `SoftwareApplication`, `FAQPage`, `LocalBusiness` for local businesses) via `jsonLd`. See `references/seo-geo.md`.
- Include `<div id="top" aria-hidden="true" />` as the first template element.
- For new pages, add dynamic slugs to `server/routes/sitemap.xml.ts` and relevant entries to `server/routes/llms.txt.ts`.
- Prefer `<script setup lang="ts">` and typed props/data.
- Dynamic detail pages use `[slug].vue`, call a typed helper from `app/data/<domain>.ts`, and throw a 404 when not found:

```ts
const route = useRoute()
const item = getItem(String(route.params.slug))
if (!item) {
  throw createError({ statusCode: 404, statusMessage: 'Item not found', fatal: true })
}
```

## 2. Data model

Put content in `app/data/<domain>.ts`:

```ts
export interface Feature {
  index: string
  title: string
  body: string
  tag: string
}

export const features: Feature[] = [
  {
    index: '01',
    title: 'Feature name',
    body: 'Short outcome-focused description.',
    tag: 'LABEL'
  }
]
```

Rules:

- Export interfaces and typed arrays.
- Keep slugs in the data model when using dynamic routes.
- Keep a helper such as `getFeature(slug)` for detail routes and cross-links.
- Keep footer/nav links in `app/data/landing.ts` (single source for shared navigation) unless the page domain already has a link list.
- No large text blocks directly in `.vue` templates; move copy into data files or small typed constants in the section when the copy is tightly coupled to layout.

## 3. Sections and styling

Create sections in `app/sections/<domain>/NameSection.vue`:

- One clear section purpose per component.
- Root `<section>` with an `id` if it is linkable; use `aria-labelledby` when there is a heading.
- Use global layout classes: `.container`, `.section`, `.section--light`, `.section--white`, `.section--dark`, `.section-head`, `.section-label`, `.section-title`, `.dim`.
- Keep scoped CSS inside the section/component. Prefer CSS Grid/Flexbox and existing tokens.
- Use `v-reveal` / `v-reveal="80"` only for entrance reveal on content already visible without JS.
- Use responsive breakpoints consistent with the repo (`1180px`, `900px`, `720px`).
- Use semantic headings in order (`h1` once per page, then `h2`/`h3`).
- Buttons/links: use `SplitButton` for primary CTAs; keep link behavior consistent with `SiteHeader`/`SiteFooter`.

### Token contract

Use variables, not raw brand colors:

```
--page, --card, --surface-inverse, --surface-inverse-raised, --surface-inverse-soft
--text-primary, --text-secondary, --text-muted, --text-on-inverse, --text-on-inverse-muted, --text-accent
--ink-950 … --ink-500, --line-dark, --neutral-600 … --neutral-100, --paper-100, --paper-50
--accent-500, --accent-600, --accent-700, --accent-glow, --accent-soft, --accent-soft-text, --accent-contrast
--border-subtle, --border-inverse, --success
--radius-sm/md/lg/xl/2xl/full/control-sm/control
--font-sans, --font-mono, --ease-out, --ease-soft
```

Use `--accent-contrast` for text placed on `--accent-500`; use `--accent-soft` for light accent backgrounds and `--accent-soft-text` for accent text on dark surfaces.

## 4. Reusable component catalog

Read the component file before passing props; this is a decision index, not a replacement for prop definitions.

| Component | Use for | Notes |
| --- | --- | --- |
| `SplitButton` | Primary/secondary CTA | `tone: light\|dark\|outline`, `size: md\|lg`, `icon: chevron\|diagonal`, `href`, `type` |
| `FaqItem` | Accordion row | Controlled `open` + `@toggle`; pair with page-level FAQ section |
| `StatCard` | Metric/proof stat | `value`, `description` |
| `TestimonialCard` | Quote card | `quote`, `name`, `role`, `monogram` |
| `PlanCard` | Pricing plan | `plan`, `billing`, emits `audit` |
| `ServiceCard` | Service teaser card | `index`, `slug`, `title`, `description`; title links to detail |
| `ServiceIndexPanel` | Product/service index sidebar | `items` with `index/slug/title`, plus optional `kicker/meta/note` |
| `ValueCard` | Value/principle card | `index`, `icon`, `title`, `body`, `tag` |
| `PersonCard` | Team/person card | `index`, `initials`, `tag`, `name`, `role`, `theme` |
| `PlaybookCard` | Process/step card | `index`, `title`, `body`, `icon` |
| `EngagementCard` | Engagement model card | `tag`, `icon`, `title`, `body`, `bestFor`, `theme` |
| `InsightCard` | Insight teaser | Takes `Insight` item from `app/data/landing.ts` |
| `InsightCover` | Insight artwork | `tag`, `cover`, `icon` typed from `app/data/insights.ts` |
| `TeamPortrait` | Generated team portrait | Takes `TeamMember` |
| `CaseArt` | Case study artwork | `variant`, `meta` |
| `InsightArt` | Insight artwork variant | `variant` |
| `NebulaConsole` | Product console illustration | Product-page specific; remap/replace for other businesses |
| `DataTable` | Structured comparison/list | `columns`, `rows`, `minWidth`, `ariaLabel` |
| `FilterToolbar` | Filter + sort control | `modelValue`, `options`, `sortLabel`, `ariaLabel`, emits update |
| `PullQuote` | Editorial quote | `quote`, `attribution` |
| `FieldNoteCallout` | Small callout note | `label`, `text` |
| `LegalDocument` | Legal page layout | `title`, `updated`, `intro`, `sections[]` |
| `FieldText` / `FieldTextarea` / `FieldSelect` / `FieldSearch` / `FieldNumber` / `FieldDate` / `FieldFile` | Form fields | `label`, `modelValue`, `error`, etc.; keep validation consistent |
| `ControlCheckbox` / `ControlRadio` / `ControlSwitch` / `ControlSlider` | Selection controls | Typed v-model + accessible labels |
| `AuditDialog` / `AuditRequestForm` / `TrustReportForm` / `InsightsBriefForm` / `InsightsBriefMiniForm` | Lead forms | Submits to existing endpoints; adapt labels/options carefully |

If you need a new shared component:

1. Check for an existing match by reading names/props first.
2. Create in `app/components/` with `defineProps`/`withDefaults` and typed emits.
3. Use tokens + scoped CSS.
4. Keep it reusable; if it is page-specific, put it in the page section instead.

## 5. Route + navigation registration checklist

- [ ] Page file created under `app/pages/` (index or `[slug]`).
- [ ] Data + typed interfaces created in `app/data/`.
- [ ] Sections created in `app/sections/<domain>/`.
- [ ] `routeRules` updated in `nuxt.config.ts` with `{ prerender: true }` for every static route and every generated slug.
- [ ] Navigation updated in `app/data/landing.ts` if discoverable.
- [ ] `SiteHeader.vue` updated if the page is a dark-hero page, changes CTA label/href, or needs active-nav handling.
- [ ] `SiteFooter.vue` updated if the footer needs new column/links.
- [ ] Any CTA links point to real routes, not `#` unless an anchor on the same page.

## 6. Forms and API

Existing endpoints:

- `server/api/audit.post.ts` — audit/request form
- `server/api/report-request.post.ts` — trust report request
- `server/api/subscribe.post.ts` — newsletter/brief subscription

For a new form:

1. Reuse field components and existing form layout patterns.
2. Validate on client and repeat validation on the server.
3. Keep honeypot field and silent success behavior.
4. Never log raw PII. Log only non-PII metadata when no webhook is configured.
5. Use the existing webhook contract (`NUXT_AUDIT_WEBHOOK_URL`, `NUXT_AUDIT_WEBHOOK_SECRET`) or add a documented runtime config key if a separate provider is required.
6. Return consistent `{ ok: true, receivedAt }` success shape (or follow existing endpoint convention).

## 7. Verification

Run:

```bash
./node_modules/.bin/nuxt typecheck
./node_modules/.bin/nuxt dev
```

Checklist:

- [ ] Route renders in dev (HTTP 200; 404 for unknown dynamic slug).
- [ ] No hydration/console errors.
- [ ] Mobile (`<= 720px`), tablet, and desktop layouts are intact.
- [ ] Keyboard focus, labels, `aria-*`, and reduced-motion behavior are preserved.
- [ ] Metadata/OG/Twitter/JSON-LD exist and mention the right page/business.
- [ ] No secrets, `.env`, PII, or external image/font requests added.
- [ ] No stale brand/industry copy left behind.
