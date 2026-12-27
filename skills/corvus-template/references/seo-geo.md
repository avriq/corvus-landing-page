# SEO, Schema, and GEO Reference

Use this reference for metadata, structured data, sitemap/robots/llms.txt, local SEO, and generative-engine optimization.

## 1. How SEO is implemented

- **Global site identity** in `nuxt.config.ts`:
  ```ts
  runtimeConfig: {
    public: {
      siteUrl: 'https://corvus-sand.vercel.app',
      siteName: 'Corvus'
    }
  }
  ```
  Override at deploy time with `NUXT_PUBLIC_SITE_URL` and `NUXT_PUBLIC_SITE_NAME` (see `.env.example`).

- **Page metadata + schema** through `usePageSeo()` in `app/composables/usePageSeo.ts`:
  - title, description
  - canonical link
  - `og:type`, `og:title`, `og:description`, `og:url`, `og:site_name`, `og:locale`, `og:image` (`/og-image.png`), dimensions, alt
  - `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`
  - `robots: index, follow, max-image-preview:large`
  - JSON-LD `@graph` with global `Organization`, `WebSite`, optional `BreadcrumbList`, plus page-specific nodes
- **FAQ schema helper** `faqPageNode(items)` maps `{ question, answer }` arrays to `FAQPage`.
- **Discovery routes**:
  - `server/routes/robots.txt.ts` → `/robots.txt`
  - `server/routes/sitemap.xml.ts` → `/sitemap.xml` (static routes + all service/case/insight slugs from data)
  - `server/routes/llms.txt.ts` → `/llms.txt` (markdown summary + links for LLM crawlers)
  - all three are prerendered via `routeRules`.
- **Default social image** `public/og-image.png` (1200×630).

## 2. Page schema map

Keep these types when editing or creating pages:

| Page | Primary schema | Extra schema |
| --- | --- | --- |
| `/` | `WebPage` | `Organization`/`WebSite` (global), `FAQPage` |
| `/nebula` | `SoftwareApplication` | `FAQPage` |
| `/services` | `ItemList` | — |
| `/services/[slug]` | `Service` | `FAQPage` |
| `/cases` | `CollectionPage` + `ItemList` | — |
| `/cases/[slug]` | `Article` | — |
| `/about` | `AboutPage` | — |
| `/careers` | `CollectionPage` + `JobPosting` | — |
| `/insights` | `Blog` | — |
| `/insights/[slug]` | `Article` with `datePublished`/`dateModified` | — |
| `/trust` | `WebPage` | — |
| `/schedule-audit` | `ContactPage` | `FAQPage` |
| `/privacy`, `/terms` | `WebPage` | — |

Every page calls `usePageSeo` and includes breadcrumbs (except home) so `BreadcrumbList` is generated automatically.

## 3. Adding SEO to a new page

```ts
import { faqPageNode, usePageSeo } from '~/composables/usePageSeo'
import { faqs } from '~/data/faq'

const title = 'Page title — Brand®'
const description = 'One clear sentence describing the page.'

usePageSeo({
  title,
  description,
  breadcrumbs: [
    { name: 'Resources', path: '/resources' }
  ],
  jsonLd: [
    {
      '@type': 'CollectionPage',
      name: 'Resources',
      description
    },
    faqPageNode(faqs)
  ]
})
```

Also:

1. Add the route (and every dynamic slug) to `routeRules` with `{ prerender: true }` in `nuxt.config.ts`.
2. For dynamic slugs, add the slug generator to `server/routes/sitemap.xml.ts` (and ideally `llms.txt.ts`).
3. Update `server/routes/llms.txt.ts` if the page is important for AI/search discovery.

## 4. Local business schema

Default template uses `Organization`. For local businesses (clinic, garage, salon, real estate office, construction, psychology practice, etc.), replace the global `Organization` node in `app/composables/usePageSeo.ts` with a `LocalBusiness` (or more specific subtype such as `MedicalClinic`, `AutoRepair`, `RealEstateAgent`, `LegalService`, `HealthAndBeautyBusiness`, `ProfessionalService`) using real business facts:

```json
{
  "@type": "LocalBusiness",
  "@id": "https://example.com/#organization",
  "name": "Business Name",
  "url": "https://example.com/",
  "image": "https://example.com/og-image.png",
  "logo": "https://example.com/favicon.svg",
  "description": "What the business does in one or two sentences.",
  "telephone": "+62-xxx-xxxx-xxxx",
  "email": "hello@example.com",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Street and number",
    "addressLocality": "City",
    "addressRegion": "Province",
    "postalCode": "12345",
    "addressCountry": "ID"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": -7.7956,
    "longitude": 110.3695
  },
  "areaServed": ["City", "Region"],
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "09:00",
      "closes": "17:00"
    }
  ],
  "sameAs": [
    "https://www.instagram.com/…",
    "https://maps.google.com/…"
  ]
}
```

Rules:

- Do not invent phone numbers, addresses, coordinates, licenses, or certifications. Use clearly editable placeholders if the user did not provide them.
- Keep `@id` consistent (`${siteUrl}/#organization`).
- Add a real `og-image.png` matching the new brand and update `theme-color`.
- Local pages should include the city/service area in title, description, H1, and body copy naturally.

## 5. GEO / generative engine optimization checklist

GEO here means making content easy for AI search and answer engines to quote correctly (also covers local/geographic signals via LocalBusiness):

- [ ] Every page has one clear H1 and descriptive H2/H3 hierarchy.
- [ ] Important answers are stated directly in 1–2 sentences near the top of sections (answer-first), then expanded.
- [ ] FAQs use `faqPageNode()` so answers are machine-readable.
- [ ] Service/product/case/article pages have complete schema with `description`, `provider`/`author`/`publisher`, and breadcrumbs.
- [ ] `Article` has `datePublished` / `dateModified` and `author` info.
- [ ] `llms.txt` is updated with a short brand summary and links to important pages; content stays plain text/markdown.
- [ ] Content uses concrete specifics (locations, durations, prices, outcomes) instead of vague marketing claims.
- [ ] Facts/claims remain consistent across `/`, `/about`, `/services`, `/trust`, and metadata.
- [ ] Local businesses include `LocalBusiness` address, geo, hours, and real social/map links.
- [ ] `sitemap.xml` lists every indexable route; `robots.txt` points to sitemap and allows crawling.
- [ ] Canonical URLs use the production `siteUrl` (set `NUXT_PUBLIC_SITE_URL` before build).
- [ ] No `noindex` on marketing pages; legal pages may be indexed unless the owner chooses otherwise.
- [ ] Images are lightweight/local with descriptive alt text; OG image exists and is 1200×630.
- [ ] Content does not expose PII, private data, or unverified claims.

## 6. Verification

```bash
./node_modules/.bin/nuxt typecheck
./node_modules/.bin/nuxt dev
```

Check:

```bash
curl -s http://localhost:3000/robots.txt
curl -s http://localhost:3000/sitemap.xml | head -20
curl -s http://localhost:3000/llms.txt | head -20
curl -s http://localhost:3000/ | grep -oE '<link rel="canonical"[^>]*>|og:image|FAQPage'
```

For static hosting, run `./node_modules/.bin/nuxt generate` and verify `.output/public/robots.txt`, `sitemap.xml`, `llms.txt`, `og-image.png`, and route HTML files exist.
