export interface DocsTocItem {
  id: string
  label: string
}

export interface DocsPageMeta {
  path: string
  navLabel: string
  breadcrumb: string
  titleLines: [string, string]
  deck: string
  toc: DocsTocItem[]
}

export const docsPages: DocsPageMeta[] = [
  {
    path: '/documentation',
    navLabel: 'Getting started',
    breadcrumb: 'GETTING STARTED',
    titleLines: ['One system.', 'Every screen.'],
    deck: 'Tokens, rules and the working UI kit behind every Corvus page. Use this reference to design, review and ship without inventing a second system.',
    toc: [
      { id: 'what', label: 'What this is' },
      { id: 'how', label: 'How to use it' },
      { id: 'start', label: 'Start a page' },
      { id: 'theme-setup', label: 'Theme setup' },
      { id: 'ai', label: 'AI workflow' },
      { id: 'map', label: 'Docs map' }
    ]
  },
  {
    path: '/documentation/foundations',
    navLabel: 'Foundations',
    breadcrumb: 'FOUNDATIONS',
    titleLines: ['Foundations.', 'Behind every page.'],
    deck: 'Grid, color, type, motion and accessibility: the constraints that make the UI kit predictable and every Corvus page feel related.',
    toc: [
      { id: 'foundations', label: 'Foundations' },
      { id: 'color', label: 'Color tokens' },
      { id: 'themes', label: 'Predefined themes' },
      { id: 'typography', label: 'Typography & spacing' },
      { id: 'rules', label: 'Rules & motion' },
      { id: 'accessibility', label: 'Accessibility & QA' }
    ]
  },
  {
    path: '/documentation/ui-kit',
    navLabel: 'UI Kit',
    breadcrumb: 'UI KIT',
    titleLines: ['Parts you can', 'reach for.'],
    deck: 'Reusable masters, route patterns and the component-first rules for assembling new Corvus pages without starting from zero.',
    toc: [
      { id: 'using-the-kit', label: 'How to use the kit' },
      { id: 'inventory', label: 'UI Kit inventory' },
      { id: 'patterns', label: 'Page patterns' }
    ]
  }
]

export function getDocsPage(path: string) {
  return docsPages.find((page) => page.path === path) ?? docsPages[0]!
}

export function getDocsNeighbors(path: string) {
  const index = docsPages.findIndex((page) => page.path === path)
  if (index < 0) {
    return { prev: null, next: docsPages[0] ?? null }
  }
  return {
    prev: index > 0 ? docsPages[index - 1]! : null,
    next: index < docsPages.length - 1 ? docsPages[index + 1]! : null
  }
}

export const docsMeta = {
  mark: 'SYSTHEMS DS / V1.0 · DEC 2026',
  version: 'Version 1.0 · December 2026',
  updated: 'Last updated December 2026',
  owner: 'Maintained by Design Systems',
  ownerNote: 'Owner: Design Systems. Add a new pattern to the UI Kit before shipping it to a page.'
}

export interface FoundationPrinciple {
  index: string
  icon: 'grid' | 'palette' | 'check'
  title: string
  body: string
}

export const foundationPrinciples: FoundationPrinciple[] = [
  {
    index: '01',
    icon: 'grid',
    title: 'One grid',
    body: '1352px container, 44px page padding and a 112px section rhythm. Sections breathe; cards do the grouping.'
  },
  {
    index: '02',
    icon: 'palette',
    title: 'Tokens first',
    body: 'Never hardcode a hex or radius. Bind to a token so light, dark and future themes stay possible.'
  },
  {
    index: '03',
    icon: 'check',
    title: 'Evidence over ornament',
    body: 'Every surface earns its place: scannable labels, real data, one clear next action. No decorative gradients.'
  }
]

export const gridSpecs = [
  { value: '1352px', label: 'CONTAINER' },
  { value: '44px', label: 'PAGE PADDING' },
  { value: '112px', label: 'SECTION RHYTHM' },
  { value: '96px', label: 'HEADER' }
]

export interface ColorToken {
  name: string
  hex: string
  note: string
  light?: boolean
}

export const colorTokens: ColorToken[] = [
  { name: 'Ink/950', hex: '#0B0B0B', note: 'Dark page' },
  { name: 'Ink/800', hex: '#141414', note: 'Footer, panels' },
  { name: 'Ink/700', hex: '#181818', note: 'Raised dark cards' },
  { name: 'Ink/500', hex: '#2A2A2A', note: 'Borders on dark' },
  { name: 'Paper/100', hex: '#F7F7F7', note: 'Light page', light: true },
  { name: 'Paper/50', hex: '#FFFFFF', note: 'Cards, fields', light: true },
  { name: 'Accent/500', hex: '#FF5A2A', note: 'Primary action' },
  { name: 'Accent/700', hex: '#C2401C', note: 'Accent text on light' },
  { name: 'Signal/Success', hex: '#7BF2A8', note: 'Healthy / live' },
  { name: 'Neutral/600', hex: '#6E6E6E', note: 'Secondary text' },
  { name: 'Neutral/300', hex: '#B6B6B6', note: 'Text on dark' },
  { name: 'Neutral/200', hex: '#DEDEDE', note: 'Borders on light' }
]

export const semanticRoles = [
  { role: 'Surface', token: '--paper-100 / --ink-950', use: 'Page background and dark sections.' },
  { role: 'Primary text', token: '--ink-900 / #FFFFFF', use: 'Headings and primary copy.' },
  { role: 'Secondary text', token: '--neutral-600 / --neutral-300', use: 'Body copy, captions and metadata.' },
  { role: 'Action', token: '--accent-500 / --accent-700', use: 'Buttons, active markers and links.' },
  { role: 'Signal', token: '--success', use: 'Live status, availability and positive deltas.' }
]

export interface ThemePresetColor {
  label: string
  token: string
  hex: string
  light?: boolean
}

export interface ThemePreset {
  key: string
  name: string
  bestFor: string
  character: string
  default?: boolean
  colors: ThemePresetColor[]
}

export const themePresets: ThemePreset[] = [
  {
    key: 'cybersecurity',
    name: 'Cybersecurity',
    bestFor: 'Security, SaaS, default demo',
    character: 'Ink black + vivid orange',
    default: true,
    colors: [
      { label: 'Ink', token: '--ink-950', hex: '#0B0B0B' },
      { label: 'Paper', token: '--paper-100', hex: '#F7F7F7', light: true },
      { label: 'Accent', token: '--accent-500', hex: '#FF5A2A' },
      { label: 'Soft', token: '--accent-soft', hex: '#FFF1EB', light: true },
      { label: 'Success', token: '--success', hex: '#7BF2A8' }
    ]
  },
  {
    key: 'saas-tech',
    name: 'SaaS & Tech',
    bestFor: 'SaaS, developer tools, AI product',
    character: 'Deep navy + electric blue',
    colors: [
      { label: 'Ink', token: '--ink-950', hex: '#080B18' },
      { label: 'Paper', token: '--paper-100', hex: '#F5F7FC', light: true },
      { label: 'Accent', token: '--accent-500', hex: '#4F7CFF' },
      { label: 'Soft', token: '--accent-soft', hex: '#EAF0FF', light: true },
      { label: 'Success', token: '--success', hex: '#35D0A5' }
    ]
  },
  {
    key: 'health',
    name: 'Health',
    bestFor: 'Clinic, dental, hospital, wellness',
    character: 'Deep teal + fresh mint',
    colors: [
      { label: 'Ink', token: '--ink-950', hex: '#07191D' },
      { label: 'Paper', token: '--paper-100', hex: '#F4FAF9', light: true },
      { label: 'Accent', token: '--accent-500', hex: '#0E9F8E' },
      { label: 'Soft', token: '--accent-soft', hex: '#E5F8F5', light: true },
      { label: 'Success', token: '--success', hex: '#2FBF71' }
    ]
  },
  {
    key: 'insurance',
    name: 'Insurance',
    bestFor: 'Insurance, financial protection',
    character: 'Navy + trust gold',
    colors: [
      { label: 'Ink', token: '--ink-950', hex: '#07111F' },
      { label: 'Paper', token: '--paper-100', hex: '#F4F6F9', light: true },
      { label: 'Accent', token: '--accent-500', hex: '#C9A227' },
      { label: 'Soft', token: '--accent-soft', hex: '#FBF4DF', light: true },
      { label: 'Success', token: '--success', hex: '#3FB27F' }
    ]
  },
  {
    key: 'real-estate',
    name: 'Real estate',
    bestFor: 'Property, developer, agency',
    character: 'Warm ivory + forest green',
    colors: [
      { label: 'Ink', token: '--ink-950', hex: '#14120F' },
      { label: 'Paper', token: '--paper-100', hex: '#FAF7F1', light: true },
      { label: 'Accent', token: '--accent-500', hex: '#2F6B4F' },
      { label: 'Soft', token: '--accent-soft', hex: '#EAF4EE', light: true },
      { label: 'Success', token: '--success', hex: '#4BB07A' }
    ]
  },
  {
    key: 'construction',
    name: 'Construction',
    bestFor: 'Contractor, renovation, civil works',
    character: 'Charcoal + safety amber',
    colors: [
      { label: 'Ink', token: '--ink-950', hex: '#101214' },
      { label: 'Paper', token: '--paper-100', hex: '#F5F5F2', light: true },
      { label: 'Accent', token: '--accent-500', hex: '#F2A900' },
      { label: 'Soft', token: '--accent-soft', hex: '#FFF4D6', light: true },
      { label: 'Success', token: '--success', hex: '#58B86A' }
    ]
  },
  {
    key: 'non-profit',
    name: 'Non-profit',
    bestFor: 'Foundation, community, NGO',
    character: 'Evergreen + warm coral',
    colors: [
      { label: 'Ink', token: '--ink-950', hex: '#101812' },
      { label: 'Paper', token: '--paper-100', hex: '#F8F6F0', light: true },
      { label: 'Accent', token: '--accent-500', hex: '#D9624A' },
      { label: 'Soft', token: '--accent-soft', hex: '#FDEFE9', light: true },
      { label: 'Success', token: '--success', hex: '#5CAE72' }
    ]
  },
  {
    key: 'auto-garage',
    name: 'Auto garage',
    bestFor: 'Workshop, detailing, automotive',
    character: 'Graphite + racing red',
    colors: [
      { label: 'Ink', token: '--ink-950', hex: '#0C0D0F' },
      { label: 'Paper', token: '--paper-100', hex: '#F4F4F3', light: true },
      { label: 'Accent', token: '--accent-500', hex: '#E03E2F' },
      { label: 'Soft', token: '--accent-soft', hex: '#FDECE9', light: true },
      { label: 'Success', token: '--success', hex: '#4FBF7A' }
    ]
  },
  {
    key: 'education',
    name: 'Education',
    bestFor: 'Course, bootcamp, school',
    character: 'Indigo + sunflower yellow',
    colors: [
      { label: 'Ink', token: '--ink-950', hex: '#111224' },
      { label: 'Paper', token: '--paper-100', hex: '#F7F7FB', light: true },
      { label: 'Accent', token: '--accent-500', hex: '#F2B705' },
      { label: 'Soft', token: '--accent-soft', hex: '#FFF5D6', light: true },
      { label: 'Success', token: '--success', hex: '#4FBF8B' }
    ]
  },
  {
    key: 'psychology',
    name: 'Psychology',
    bestFor: 'Counseling, therapy, coaching',
    character: 'Calm lavender + sage gray',
    colors: [
      { label: 'Ink', token: '--ink-950', hex: '#151326' },
      { label: 'Paper', token: '--paper-100', hex: '#F7F5FB', light: true },
      { label: 'Accent', token: '--accent-500', hex: '#7C6BB8' },
      { label: 'Soft', token: '--accent-soft', hex: '#F0EDFA', light: true },
      { label: 'Success', token: '--success', hex: '#5FBF9A' }
    ]
  },
  {
    key: 'finance-legal',
    name: 'Finance & legal',
    bestFor: 'Law firm, accounting, advisory',
    character: 'Charcoal + muted brass',
    colors: [
      { label: 'Ink', token: '--ink-950', hex: '#0F1114' },
      { label: 'Paper', token: '--paper-100', hex: '#F5F5F3', light: true },
      { label: 'Accent', token: '--accent-500', hex: '#B58B3A' },
      { label: 'Soft', token: '--accent-soft', hex: '#F7F0E1', light: true },
      { label: 'Success', token: '--success', hex: '#4CAF7D' }
    ]
  },
  {
    key: 'hospitality',
    name: 'Hospitality',
    bestFor: 'Restaurant, hotel, cafe',
    character: 'Espresso + terracotta cream',
    colors: [
      { label: 'Ink', token: '--ink-950', hex: '#1A1210' },
      { label: 'Paper', token: '--paper-100', hex: '#FBF5EF', light: true },
      { label: 'Accent', token: '--accent-500', hex: '#C75B39' },
      { label: 'Soft', token: '--accent-soft', hex: '#FBECE4', light: true },
      { label: 'Success', token: '--success', hex: '#63A86B' }
    ]
  },
  {
    key: 'wellness-beauty',
    name: 'Wellness & beauty',
    bestFor: 'Salon, spa, beauty brand',
    character: 'Plum + rose',
    colors: [
      { label: 'Ink', token: '--ink-950', hex: '#1A1218' },
      { label: 'Paper', token: '--paper-100', hex: '#FAF6F8', light: true },
      { label: 'Accent', token: '--accent-500', hex: '#C96A8B' },
      { label: 'Soft', token: '--accent-soft', hex: '#FBEBF0', light: true },
      { label: 'Success', token: '--success', hex: '#63B88A' }
    ]
  },
  {
    key: 'creative-agency',
    name: 'Creative agency',
    bestFor: 'Design and creative studio',
    character: 'Ink violet + lilac',
    colors: [
      { label: 'Ink', token: '--ink-950', hex: '#0D0B14' },
      { label: 'Paper', token: '--paper-100', hex: '#F7F4FB', light: true },
      { label: 'Accent', token: '--accent-500', hex: '#9B5CFF' },
      { label: 'Soft', token: '--accent-soft', hex: '#F1EAFF', light: true },
      { label: 'Success', token: '--success', hex: '#64E3A2' }
    ]
  },
  {
    key: 'logistics',
    name: 'Logistics',
    bestFor: 'Delivery, freight, supply chain',
    character: 'Deep navy + cobalt',
    colors: [
      { label: 'Ink', token: '--ink-950', hex: '#08111C' },
      { label: 'Paper', token: '--paper-100', hex: '#F4F7FA', light: true },
      { label: 'Accent', token: '--accent-500', hex: '#2C7BE5' },
      { label: 'Soft', token: '--accent-soft', hex: '#E8F1FD', light: true },
      { label: 'Success', token: '--success', hex: '#35B981' }
    ]
  },
  {
    key: 'agriculture',
    name: 'Agriculture',
    bestFor: 'Farm, agribusiness, produce',
    character: 'Forest green + harvest gold',
    colors: [
      { label: 'Ink', token: '--ink-950', hex: '#0F1711' },
      { label: 'Paper', token: '--paper-100', hex: '#F6F8F2', light: true },
      { label: 'Accent', token: '--accent-500', hex: '#6A9B2F' },
      { label: 'Soft', token: '--accent-soft', hex: '#EFF6E5', light: true },
      { label: 'Success', token: '--success', hex: '#73C05A' }
    ]
  }
]

export interface TypeSpecimen {
  label: string
  meta: string
  sample: string
  variant: 'display' | 'heading' | 'subhead' | 'body' | 'mono'
}

export const typographySpecimens: TypeSpecimen[] = [
  {
    label: 'DISPLAY',
    meta: 'Inter 64/67 · 500 · −4.1%',
    sample: 'Security that keeps',
    variant: 'display'
  },
  {
    label: 'HEADING',
    meta: 'Inter 48/54 · 500 · −4.2%',
    sample: 'Choose the outcome.',
    variant: 'heading'
  },
  {
    label: 'SUBHEAD',
    meta: 'Inter 24/30 · 500 · −1.6%',
    sample: 'Recovery that holds.',
    variant: 'subhead'
  },
  {
    label: 'BODY',
    meta: 'Inter 17/29 · 400',
    sample:
      'Resilience is not a dramatic comeback. It is an event where the business barely notices the gap, because the team rehearsed the first hour.',
    variant: 'body'
  },
  {
    label: 'MONO / LABEL',
    meta: 'Geist Mono 11/16 · 500 · +6%',
    sample: 'FIELD NOTE / 01 · ISSUE 04 · DEC 2026',
    variant: 'mono'
  }
]

export const spacingScale = ['4', '8', '12', '16', '24', '32', '48', '64']

export const spacingNote =
  'Gaps: 8 / 16 / 24 / 32 · Card padding: 20–32 · Section: 72 / 104 / 112.'

export const radiusScale = [
  { label: '4', value: 4 },
  { label: '8', value: 8 },
  { label: '12', value: 12 },
  { label: '14', value: 14 },
  { label: '18', value: 18 },
  { label: '20', value: 20 },
  { label: '24', value: 24 },
  { label: 'FULL', value: 999 }
]

export const radiusNote = 'Cards: 24–28 · Controls: 12–14 · Pills and chips: full.'

export const rulesDo = [
  'Use semantic tokens and variables on every color.',
  'Keep one primary action per view; accent is a spotlight.',
  'Use 44px minimum targets and visible focus rings.',
  'Pair dark hero sections with paper reading sections.'
]

export const rulesDont = [
  'Don’t hardcode hex or invent a second accent.',
  'Don’t stack multiple gradient glows in one section.',
  'Don’t ship unlabelled icon-only controls.',
  'Don’t create a new pattern before checking the UI Kit.'
]

export const motionTokens = [
  {
    label: 'DURATION',
    value: '180–350ms',
    note: 'State transitions and hover feedback.'
  },
  {
    label: 'EASING',
    value: 'cubic-bezier(0.16, 1, 0.3, 1)',
    note: 'Default ease-out. Gentle spring for reveals.'
  },
  {
    label: 'ELEVATION',
    value: '0 18px 46px rgba(17,17,17,.08)',
    note: 'Hover cards only; never on static text.'
  }
]

export const qaChecklist = [
  'Contrast meets 4.5:1 for text and 3:1 for UI boundaries.',
  'Touch targets are at least 44 × 44px with clear focus rings.',
  'Headings run in order; every form field has a visible label.',
  'Motion respects prefers-reduced-motion; nothing relies on hover alone.',
  'All routes resolve; missing slugs return a branded 404.',
  'Screens fit 360 / 768 / 1440 without clipped text.',
  'Colors and spacing come from tokens; no raw hex in components.',
  'A new pattern is added to the UI Kit before it ships.'
]

export type UiKitPreviewKind =
  | 'split-button'
  | 'plan-cta'
  | 'button-link'
  | 'arrow-icon'
  | 'section-label'
  | 'status-chip'
  | 'avatar-initials'
  | 'avatar-stack'
  | 'stat-card'
  | 'service-card'
  | 'testimonial-card'
  | 'case-card'
  | 'insight-card'
  | 'plan-card'
  | 'faq-item'
  | 'filter-toolbar'
  | 'share-buttons'
  | 'audit-form'
  | 'trust-form'
  | 'brief-form'
  | 'brief-mini'
  | 'data-table'
  | 'pull-quote'
  | 'field-note'
  | 'playbook-card'
  | 'field-text'
  | 'field-select'
  | 'field-textarea'
  | 'control-checkbox'
  | 'control-radio'
  | 'control-switch'
  | 'field-number'
  | 'control-slider'
  | 'field-date'
  | 'field-search'
  | 'field-file'
  | 'value-card'
  | 'person-card'
  | 'engagement-card'
  | 'service-index'

export interface UiKitItem {
  name: string
  preview: UiKitPreviewKind
  code: string
}

export interface UiKitGroup {
  index: string
  tag: string
  count: string
  title: string
  items: UiKitItem[]
}

export const uiKitGroups: UiKitGroup[] = [
  {
    index: '01',
    tag: 'ACTIONS',
    count: '04 COMPONENTS',
    title: 'Buttons & actions',
    items: [
      {
        name: 'SplitButton',
        preview: 'split-button',
        code: `<SplitButton
  label="Talk to an expert"
  tone="dark"
  size="md"
  icon="chevron"
  href="/schedule-audit"
/>`
      },
      {
        name: 'Plan CTA',
        preview: 'plan-cta',
        code: `<PlanCard
  :plan="plans[1]"
  billing="annually"
  @action="handlePlanAction"
/>`
      },
      {
        name: 'Button link',
        preview: 'button-link',
        code: `<ButtonLink
  to="/documentation/foundations#themes"
  icon="arrow"
>
  View predefined themes
</ButtonLink>`
      },
      {
        name: 'Arrow icon',
        preview: 'arrow-icon',
        code: `<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
<\/script>

<ArrowUpRight :size="16" :stroke-width="2" />`
      }
    ]
  },
  {
    index: '02',
    tag: 'MARKERS',
    count: '04 COMPONENTS',
    title: 'Labels & status',
    items: [
      {
        name: 'Section label',
        preview: 'section-label',
        code: `<SectionLabel>FIELD NOTE / 01</SectionLabel>`
      },
      {
        name: 'Status chip',
        preview: 'status-chip',
        code: `<StatusChip tone="dark">
  Threat level: monitored
</StatusChip>`
      },
      {
        name: 'Avatar initials',
        preview: 'avatar-initials',
        code: `<AvatarInitials
  initials="AR"
  size="lg"
  tone="dark"
/>`
      },
      {
        name: 'Avatar stack',
        preview: 'avatar-stack',
        code: `<AvatarStack
  :items="[
    { initials: 'AR', tone: 'dark' },
    { initials: 'MC', tone: 'accent' }
  ]"
  count="100+"
/>`
      }
    ]
  },
  {
    index: '03',
    tag: 'CARDS',
    count: '06 COMPONENTS',
    title: 'Content cards',
    items: [
      {
        name: 'Stat',
        preview: 'stat-card',
        code: `<StatCard
  value="$78M"
  description="Potential losses prevented through proactive threat detection."
/>`
      },
      {
        name: 'Service',
        preview: 'service-card',
        code: `<ServiceCard
  index="01"
  slug="penetration-testing"
  title="Penetration testing"
  description="Real-world attack simulation."
/>`
      },
      {
        name: 'Testimonial',
        preview: 'testimonial-card',
        code: `<TestimonialCard
  quote="Resilience is rehearsed."
  name="Maya Chen"
  role="VP Security"
  monogram="MC"
/>`
      },
      {
        name: 'Case',
        preview: 'case-card',
        code: `<NuxtLink class="case-card" :to="'/cases/' + item.slug">
  <CaseArt :variant="item.variant" :meta="item.meta" />
  <div class="case-card__meta">
    <h3>{{ item.title }}</h3>
    <p>{{ item.description }}</p>
  </div>
</NuxtLink>`
      },
      {
        name: 'Insight',
        preview: 'insight-card',
        code: `<InsightCard
  :item="{
    slug: 'zero-trust-security-explained',
    variant: 'vortex',
    tag: 'FIELD NOTE / 04',
    title: 'Zero trust, explained.',
    description: 'What it changes and what it does not.'
  }"
/>`
      },
      {
        name: 'Plan',
        preview: 'plan-card',
        code: `<PlanCard
  :plan="plan"
  billing="annually"
  @action="handlePlanAction"
/>`
      }
    ]
  },
  {
    index: '04',
    tag: 'INTERACTION',
    count: '03 COMPONENTS',
    title: 'Disclosure & tools',
    items: [
      {
        name: 'FaqRow',
        preview: 'faq-item',
        code: `<FaqItem
  id="faq-1"
  question="How fast can you start?"
  answer="Most audits begin within five business days."
  :open="openId === 'faq-1'"
  @toggle="toggleFaq('faq-1')"
/>`
      },
      {
        name: 'FilterToolbar',
        preview: 'filter-toolbar',
        code: `<FilterToolbar
  v-model="activeFilter"
  :options="filterOptions"
  sort-label="SORTED BY / LATEST"
/>`
      },
      {
        name: 'Share buttons',
        preview: 'share-buttons',
        code: `<ShareButtons
  url="https://corvus.security/insights/zero-trust-security-explained"
  title="Zero trust, explained."
/>`
      }
    ]
  },
  {
    index: '05',
    tag: 'FORMS',
    count: '04 COMPONENTS',
    title: 'Request flows',
    items: [
      {
        name: 'Audit request',
        preview: 'audit-form',
        code: `<AuditRequestForm />`
      },
      {
        name: 'Trust report',
        preview: 'trust-form',
        code: `<TrustReportForm :options="trustReportOptions" />`
      },
      {
        name: 'Brief form',
        preview: 'brief-form',
        code: `<InsightsBriefForm />`
      },
      {
        name: 'Mini brief',
        preview: 'brief-mini',
        code: `<InsightsBriefMiniForm />`
      }
    ]
  },
  {
    index: '06',
    tag: 'DATA & EDITORIAL',
    count: '04 COMPONENTS',
    title: 'Reading & data',
    items: [
      {
        name: 'Table / Data',
        preview: 'data-table',
        code: `<DataTable
  :columns="columns"
  :rows="rows"
  min-width="420px"
/>`
      },
      {
        name: 'Quote / Pull',
        preview: 'pull-quote',
        code: `<PullQuote
  quote="Resilience is rehearsed, not improvised."
  attribution="Corvus / Field note 04"
/>`
      },
      {
        name: 'Callout / Field note',
        preview: 'field-note',
        code: `<FieldNoteCallout
  label="FIELD NOTE / 01"
  text="Recovery starts long before the incident."
/>`
      },
      {
        name: 'Card / Playbook',
        preview: 'playbook-card',
        code: `<PlaybookCard
  index="01"
  title="Map the first hour"
  body="Define who decides and who communicates."
  icon="shield"
/>`
      }
    ]
  },
  {
    index: '07',
    tag: 'FORM CONTROLS',
    count: '11 COMPONENTS',
    title: 'Fields & controls',
    items: [
      {
        name: 'Text',
        preview: 'field-text',
        code: `<FieldText
  v-model="name"
  label="Full name"
  placeholder="Jane Doe"
/>`
      },
      {
        name: 'Select',
        preview: 'field-select',
        code: `<FieldSelect
  v-model="theme"
  label="Theme"
  :options="['health', 'insurance']"
/>`
      },
      {
        name: 'Textarea',
        preview: 'field-textarea',
        code: `<FieldTextarea
  v-model="message"
  label="Message"
  :rows="3"
/>`
      },
      {
        name: 'Checkbox',
        preview: 'control-checkbox',
        code: `<ControlCheckbox
  v-model="consent"
  label="I agree to be contacted"
/>`
      },
      {
        name: 'Radio',
        preview: 'control-radio',
        code: `<ControlRadio
  v-model="scope"
  name="scope"
  label="30-day audit"
  value="audit"
/>`
      },
      {
        name: 'Switch',
        preview: 'control-switch',
        code: `<ControlSwitch
  v-model="alerts"
  label="Email alerts"
/>`
      },
      {
        name: 'Number',
        preview: 'field-number',
        code: `<FieldNumber
  v-model="seats"
  label="Team size"
  :min="1"
  :max="50"
/>`
      },
      {
        name: 'Slider',
        preview: 'control-slider',
        code: `<ControlSlider
  v-model="readiness"
  label="Readiness"
  suffix="%"
/>`
      },
      {
        name: 'Date',
        preview: 'field-date',
        code: `<FieldDate v-model="date" label="Target date" />`
      },
      {
        name: 'Search',
        preview: 'field-search',
        code: `<FieldSearch
  v-model="query"
  placeholder="Search insights"
/>`
      },
      {
        name: 'File',
        preview: 'field-file',
        code: `<FieldFile v-model="file" label="Attachment" />`
      }
    ]
  },
  {
    index: '08',
    tag: 'PAGE MODULES',
    count: '04 COMPONENTS',
    title: 'Page building blocks',
    items: [
      {
        name: 'Value card',
        preview: 'value-card',
        code: `<ValueCard
  index="01"
  icon="scan"
  title="See exposure earlier"
  body="Continuous visibility across cloud and identity."
  tag="SIGNAL / EARLY"
/>`
      },
      {
        name: 'Person card',
        preview: 'person-card',
        code: `<PersonCard
  index="01"
  initials="AR"
  tag="SECURITY"
  name="Avery Reed"
  role="Principal Architect"
  theme="sand"
/>`
      },
      {
        name: 'Engagement card',
        preview: 'engagement-card',
        code: `<EngagementCard
  tag="RETAINER / 01"
  icon="repeat"
  title="Ongoing defense"
  body="A standing team for monitoring and response."
  best-for="Best for scale-ups"
  theme="light"
/>`
      },
      {
        name: 'Service index panel',
        preview: 'service-index',
        code: `<ServiceIndexPanel
  :items="serviceIndexItems"
  kicker="SERVICE INDEX / 04"
  meta="CORVUS / 2026"
/>`
      }
    ]
  }
]

export interface PagePattern {
  route: string
  pattern: string
  action: string
}

export const pagePatterns: PagePattern[] = [
  { route: '/', pattern: 'Dark hero → bento → dark services → proof → CTA', action: 'Schedule audit' },
  { route: '/nebula', pattern: 'Dark hero + console → platform cards → proof → CTA', action: 'Book a demo' },
  { route: '/services', pattern: 'Dark hero + service panel → 2×2 index → engagement → CTA', action: 'Explore service' },
  { route: '/services/[slug]', pattern: 'Hero → surfaces → engagement → deliverables → FAQ → CTA', action: 'Schedule audit' },
  { route: '/insights', pattern: 'Dark hero + brief card → filter toolbar + 3-col grid → CTA', action: 'Read article' },
  { route: '/insights/[slug]', pattern: 'Article hero → sticky guide + body + share rail → CTA', action: 'Read next' },
  { route: '/trust', pattern: 'Dark hero + snapshot → certs → practices → data table → report', action: 'Request report' },
  { route: '/careers', pattern: 'Dark hero + roles panel → value cards → role rows → process → CTA', action: 'Apply' }
]

export interface GettingStartedStep {
  index: string
  icon: 'layout' | 'blocks' | 'route' | 'check'
  title: string
  body: string
}

export const gettingStartedSteps: GettingStartedStep[] = [
  {
    index: '01',
    icon: 'layout',
    title: 'Start with foundations',
    body: 'Read tokens, type and rules before changing a page. In this template, the rule comes before the component.'
  },
  {
    index: '02',
    icon: 'blocks',
    title: 'Pick from the UI Kit',
    body: 'Reuse an existing master or component. Do not fork a card for a small tweak; extend props or scope CSS instead.'
  },
  {
    index: '03',
    icon: 'route',
    title: 'Follow page patterns',
    body: 'Match the hero, body and CTA rhythm of the nearest route. The route map shows the current assembly.'
  },
  {
    index: '04',
    icon: 'check',
    title: 'Run the QA checklist',
    body: 'Typecheck, verify all routes, check mobile widths and accessibility. Add to the UI Kit before shipping a new pattern.'
  }
]

export interface AiWorkflowStep {
  index: string
  title: string
  body: string
  path?: string
}

export const aiWorkflowSteps: AiWorkflowStep[] = [
  {
    index: '01',
    title: 'Read AGENTS.md first',
    body: 'Every AI coding agent must read the project contract before editing code, copy, routes or themes.',
    path: 'AGENTS.md'
  },
  {
    index: '02',
    title: 'Load the project skill',
    body: 'The tool-agnostic skill covers page building, business adaptation, themes and SEO/GEO workflows.',
    path: 'skills/corvus-template/SKILL.md'
  },
  {
    index: '03',
    title: 'Open the matching reference',
    body: 'Load page-builder, business-adaptation, themes or seo-geo depending on the task.',
    path: 'skills/corvus-template/references/'
  },
  {
    index: '04',
    title: 'Copy the closest pattern',
    body: 'Inspect the nearest page, section, data file and component. Keep content typed and data-driven.',
    path: 'app/data/ · app/sections/ · app/components/'
  },
  {
    index: '05',
    title: 'Verify the result',
    body: 'Run nuxt typecheck, build, check every route at desktop and mobile widths, and verify metadata.',
    path: 'pnpm typecheck · pnpm build'
  }
]

export interface AiPromptExample {
  label: string
  prompt: string
  link?: {
    label: string
    path: string
  }
}

export const aiPromptExamples: AiPromptExample[] = [
  {
    label: 'CREATE A PAGE',
    prompt: 'Add a /resources page with a hero, a downloadable guides grid, an FAQ and a CTA. Use existing components and match the current page style.'
  },
  {
    label: 'ADAPT THE TEMPLATE',
    prompt: 'Make this template fit a coffee shop in Yogyakarta. Use the right palette and adjust every page so they feel consistent for the shop.'
  },
  {
    label: 'CHANGE THE THEME',
    prompt: 'Apply the insurance color palette to this template.',
    link: {
      label: 'View predefined themes',
      path: '/documentation/foundations#themes'
    }
  }
]

export interface ThemeSetupStep {
  index: string
  title: string
  body: string
}

export const themeManualPresetSteps: ThemeSetupStep[] = [
  {
    index: '01',
    title: 'Pick a key',
    body: 'Open Foundations → Predefined themes and choose a preset such as health, insurance or saas-tech.'
  },
  {
    index: '02',
    title: 'Set data-theme',
    body: 'Change app.head.htmlAttrs[\'data-theme\'] in nuxt.config.ts. Components follow the new tokens automatically.'
  },
  {
    index: '03',
    title: 'Sync theme-color',
    body: 'Point the theme-color meta at the preset\'s ink-800 or ink-900, then run nuxt typecheck.'
  }
]

export const themeManualBrandSteps: ThemeSetupStep[] = [
  {
    index: '01',
    title: 'Run theme:create',
    body: 'Pass primary (action), secondary (dark anchor) and tertiary (light surface). The script derives the full token scale.'
  },
  {
    index: '02',
    title: 'Review tokens',
    body: 'Check the generated block in app/assets/css/themes.css: accent contrast, ink scale, paper surfaces and success.'
  },
  {
    index: '03',
    title: 'Activate and verify',
    body: 'Set data-theme to your new key and theme-color to match. Preview light and dark sections, then run nuxt typecheck.'
  }
]

export const themeAgentSteps: ThemeSetupStep[] = [
  {
    index: '01',
    title: 'State the goal',
    body: 'Ask the agent to apply a preset by key, or provide your three brand colors and the theme name you want.'
  },
  {
    index: '02',
    title: 'Give the contract',
    body: 'The agent must read AGENTS.md and references/themes.md, then update tokens and theme settings without rewriting components.'
  },
  {
    index: '03',
    title: 'Verify the result',
    body: 'It should audit hard-coded accent colors, check contrast and run nuxt typecheck before finishing.'
  }
]

export const themeConfigSnippet = `htmlAttrs: { lang: 'en', 'data-theme': 'health' }`

export const themeGenerateSnippet = `npm run theme:create -- \\
  --name my-brand \\
  --primary "#0e9f8e" \\
  --secondary "#0b252b" \\
  --tertiary "#f4faf9"`

export const themeAgentPrompts = [
  'Apply the insurance color palette to this template. Read references/themes.md, update data-theme and theme-color, check contrast, then run typecheck.',
  'Use our brand colors #0e9f8e, #0b252b and #f4faf9. Generate a custom theme named acme, activate it, and verify every page.'
]
