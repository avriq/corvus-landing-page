# Business Adaptation Playbook

Use this reference when the user gives a business type/description and wants the template to fit that business.

Goal: after the adaptation, **every route, shared nav, metadata block, form, and legal page** reads like it was built for that business — not just the landing page.

## 1. Intake

Ask for the minimum profile. If some answers are missing, ask one short batch; if the user says “just do it”, choose safe placeholders and list assumptions in the final summary.

Copyable intake:

```text
Tell me:
1. Business name + industry/type + city/service area
2. One-line description of what the business does
3. Services/offers (name + what it includes + who it is for)
4. Target audience + main differentiator/proof
5. Primary CTA (book consultation / request quote / site visit / enroll / start trial)
6. Pages needed: services, cases/results, insights/blog, trust/standards, careers, flagship product
7. Preferred color theme (optional — I can choose one)
8. Public contact details + legal entity name (optional; placeholders allowed)
```

If the user provided a business description but not all details:

- Infer a sensible brand name only if needed; otherwise keep a clear placeholder.
- Use realistic but clearly editable placeholder copy for pricing, metrics, testimonials, addresses, and legal text.
- Do not invent certifications or contact details as facts without marking them as placeholders in the final summary.
- Use English UI copy unless the user requests another language.

## 2. Global replacement map

These files are the main content surface. Adapt all of them that apply:

| File | Purpose |
| --- | --- |
| `nuxt.config.ts` | Site title/description/OG/theme-color, `data-theme`, `routeRules`, `runtimeConfig.public.siteUrl/siteName` |
| `app/composables/usePageSeo.ts` | Global `Organization`/`WebSite` schema, default description; swap `Organization` to `LocalBusiness` for local businesses |
| `server/routes/llms.txt.ts`, `server/routes/sitemap.xml.ts` | Brand summary and page links for AI/search crawlers |
| `public/og-image.png` | 1200×630 social share image (replace for new brand) |
| `app/data/landing.ts` | Landing sections, nav, footer links, services, capabilities, testimonials, plans, metrics, team, FAQs, social links |
| `app/data/nebula.ts` | Flagship product page (`/nebula`) content |
| `app/data/audit.ts` | Conversion page (`/schedule-audit`) content + form options |
| `app/data/services.ts` + `servicesIndex.ts` | Services index + detail pages |
| `app/data/cases.ts` | Case studies/results index + details |
| `app/data/about.ts` | About page (beliefs, values, team) |
| `app/data/insights.ts` | Insights library + article detail copy |
| `app/data/trust.ts` | Trust center (certifications, practices, subprocessors, disclosure) |
| `app/data/careers.ts` | Careers page + openings |
| `app/sections/**` | Section-level hard-coded copy, section headings, CTA labels, form microcopy |
| `app/components/**` | Header/footer brand text, dialog copy, form labels/placeholders, artwork labels |
| `app/pages/privacy.vue`, `app/pages/terms.vue` | Legal pages (entity, contact, data practices) |
| `server/api/*.ts` | Validation messages, source labels, form context fields |
| `README.md` | Optional: update template documentation if it describes the demo brand |

### Stale-copy scan

After adapting, search for leftovers:

```bash
grep -rnE 'Corvus|Nebula|cybersecur|penetration|security audit|SOC 2|ISO 27001|responsible disclosure|security architect|exposure|threat' app nuxt.config.ts server README.md
```

Remove or remap every hit unless the new business intentionally uses those terms. Also check for old contact links, emails, phone numbers, social URLs, and placeholder addresses.

## 3. Page decision matrix

Keep the structure familiar, but rename/remap each page to the business:

| Route | Default meaning | Adapt to | If not relevant |
| --- | --- | --- | --- |
| `/` | Main landing | Hero, offer overview, proof, process, pricing, FAQ, CTA | Always keep |
| `/services` + `/services/[slug]` | Services catalogue + details | Services, treatments, packages, offerings; one entry per user-described service | Rename route/nav label if “services” does not fit (e.g. menu/treatments); or remove route + links |
| `/cases` + `/cases/[slug]` | Case studies | Projects, results, before/after stories, client outcomes | Remove page, data, links, routeRules if no proof stories |
| `/about` | Company story/team | Story, values, credentials, team | Keep; shorten for solo businesses |
| `/insights` + `/insights/[slug]` | Blog/insights | Guides, articles, tips, news | Optional; remove if no content plan |
| `/trust` | Trust Center | Certifications, licenses, insurance, guarantees, safety/quality, compliance | Remap or remove route/nav/footer links if not relevant |
| `/schedule-audit` | Conversion page | Primary CTA: book consultation, request quote, site visit, enrollment, trial | Keep as primary conversion route (rename link labels if route conflicts) |
| `/nebula` | Flagship product | Distinct product/offer name and page | Remap to flagship offer or remove route/nav/footer links |
| `/careers` | Job openings | Hiring page | Remove if not hiring |
| `/privacy`, `/terms` | Legal | Real entity + data/terms practices | Keep; use clear placeholders where legal text needs review |

When removing a page, remove all references: `app/pages/...`, `app/sections/<domain>/`, `app/data/<domain>.ts`, `routeRules`, nav/footer links, `SiteHeader` route logic, and any CTA links pointing to it. Run a grep for the route path.

## 4. Vertical playbooks

Use these as starting points. Palette names refer to `app/assets/css/themes.css`.

| Business type | Theme | Services/offer examples | Proof & trust | CTA labels | Extra ideas |
| --- | --- | --- | --- | --- | --- |
| **Health / clinic / dental** | `health` | Check-up, specialist consultation, treatment plans, home care | Doctor credentials, licenses, patient outcomes (anonymized), insurance partners | “Book an appointment”, “Ask a doctor” | Add service duration, pre-visit checklist, emergency contact badge; keep health claims careful and avoid fake medical guarantees |
| **Insurance** | `insurance` | Life, health, motor, property, business coverage | Licenses, claim process, payout stats, partner insurers, regulator registration | “Get a quote”, “Talk to an agent” | Add coverage comparison table (`DataTable`), claims steps, “what is covered” FAQ |
| **Real estate / property** | `real-estate` | Buy, sell, rent, property management, commercial leasing | Listings, sold/leased results, agent profile, developer partners, license number | “Book a viewing”, “List your property” | Adapt case cards into property listings with price/location/type; add area/neighborhood guide; include map placeholder if needed |
| **Construction / contractor** | `construction` | Renovation, fit-out, civil works, design-build, maintenance | Completed projects, safety record, certifications, licenses, warranty | “Request a site survey”, “Get a quote” | Add project timeline, scope checklist, permit/insurance badges, equipment/safety section |
| **Non-profit / foundation** | `non-profit` | Programs, community support, education, fundraising, volunteer | Impact numbers, annual reports, partners, financial transparency | “Donate”, “Volunteer”, “Partner with us” | Add impact stories, donation tiers, volunteer roles, program cards; make CTAs warm and mission-led |
| **Auto garage / workshop** | `auto-garage` | Periodic service, diagnostics, body repair, tires, detailing | Certifications, warranty, service guarantee, customer reviews | “Book a service”, “Get an estimate” | Add service menu with price/time estimate, pickup/drop-off options, workshop location/hours |
| **Course / bootcamp / school** | `education` | Programs, short courses, certification tracks, tutoring | Curriculum, mentors, graduate outcomes, schedule, accreditation | “Enroll now”, “Download syllabus” | Add curriculum modules, duration/level, cohort dates, installment/pricing table, student projects |
| **Psychology / counseling** | `psychology` | Individual counseling, couples/family therapy, assessment, workshops | Practitioner license, approach/modalities, confidentiality policy, booking process | “Book a session”, “Talk to us” | Softer tone, calm layout, privacy emphasis, session format (online/offline), crisis/emergency disclaimer |
| **SaaS / tech product** | `saas-tech` | Product modules, plans, integrations, onboarding, support | Metrics, uptime/security, logos, product screenshots/console | “Start free trial”, “Book a demo” | Keep `/nebula`-style product page for flagship; feature comparison, integrations, changelog, pricing toggle |
| **Agency / consultancy** | `creative-agency` or `finance-legal` | Strategy, design, development, audit/advisory, retainers | Portfolio, process, senior team, client logos, case studies | “Start a project”, “Book a discovery call” | Process stages, engagement models, capacity/availability, rate card or “request proposal” |
| **Hospitality / restaurant / hotel** | `hospitality` | Menu/rooms, packages, events, reservations | Location, photos/art direction, reviews, hygiene/safety | “Reserve a table”, “Book a stay” | Hours, location, menu highlights, event packages, delivery/reservation links |
| **Wellness / beauty / salon** | `wellness-beauty` | Treatments, packages, memberships, home service | Practitioner credentials, hygiene standards, reviews | “Book a treatment”, “See packages” | Price list, before/after rules (avoid fake medical claims), aftercare FAQ, booking policy |
| **Logistics / delivery** | `logistics` | Freight, last-mile, warehousing, fulfillment, fleet | Coverage map, SLA, tracking, certifications, insurance | “Request a quote”, “Track shipment” | Service tiers, coverage table, SLA metrics, tracking placeholder |
| **Agriculture / agribusiness** | `agriculture` | Produce, farm supplies, agri-services, distribution | Farm practices, certifications, harvest calendar, partner stores | “Partner with us”, “Request a quote” | Product/season calendar, distribution coverage, quality/safety practices |

## 5. Local-business and service-business details

For local services (garage, clinic, construction, psychology, real estate, salon, etc.):

- Add real location/service area strings in footer, contact page/CTA, metadata, and JSON-LD `LocalBusiness` if used.
- Add hours, phone/WhatsApp placeholder, and booking expectations near the CTA.
- Replace “security audit” form fields with relevant fields, for example:
  - Auto garage: vehicle type, service needed, preferred date
  - Clinic: service/treatment, patient type, preferred time
  - Construction: project type, location, estimated scope/timeline
  - Course: program, level, schedule/intake
  - Psychology: session type, preferred format/time, consent/privacy note
- Keep the existing server validation shape and update field labels/options in both the form component and server context string.

## 6. Theme selection

Pick a preset before styling content. See `references/themes.md` for the token contract.

Quick mapping:

- health / clinic → `health`
- insurance → `insurance`
- real estate → `real-estate`
- construction → `construction`
- non-profit → `non-profit`
- auto garage → `auto-garage`
- course / school → `education`
- psychology / counseling → `psychology`
- SaaS / tech → `saas-tech`
- finance / legal / advisory → `finance-legal`
- hospitality / restaurant → `hospitality`
- beauty / wellness → `wellness-beauty`
- agency / studio → `creative-agency`
- logistics → `logistics`
- agriculture → `agriculture`
- cybersecurity / default → `cybersecurity`

## 7. Final verification

- [ ] Every visual page adapted (build a route checklist from `app/pages/`).
- [ ] Shared header CTA + active nav + footer columns coherent for the business.
- [ ] Data files types still compile; no orphaned imports.
- [ ] `routeRules` matches actual pages/slugs.
- [ ] Forms submit to valid endpoints; server validation messages match new fields.
- [ ] Metadata + JSON-LD use the new brand/business name and schema type; local businesses use `LocalBusiness` (see `references/seo-geo.md`).
- [ ] `siteUrl`, `llms.txt`, `og-image.png`, sitemap, and robots reflect the new brand.
- [ ] Legal pages contain the new entity/contact placeholders.
- [ ] Stale-copy grep is clean (or hits are intentional).
- [ ] Theme contrast readable on light/dark sections; focus outlines visible.
- [ ] No secrets, PII, or `.env` files added.
- [ ] `./node_modules/.bin/nuxt typecheck` passes; smoke-check routes in dev.
