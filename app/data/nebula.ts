export interface ProductMetric {
  kicker: string
  value: string
  description: string
}

export interface Connector {
  icon: 'cloud' | 'identity' | 'endpoint' | 'network' | 'siem' | 'workflow'
  label: string
  tools: string[]
}

export interface TrustCard {
  icon: 'agentless' | 'data' | 'scrutiny' | 'scale'
  tag: string
  title: string
  body: string
}

export interface ProductFaq {
  question: string
  answer: string
}

export const productMetrics: ProductMetric[] = [
  {
    kicker: '01 / VISIBILITY',
    value: '3.2M+',
    description:
      'Endpoints and cloud identities continuously correlated in one living exposure graph.'
  },
  {
    kicker: '02 / SIGNAL',
    value: '68%',
    description: 'Fewer duplicate alerts reaching analysts after AI-assisted triage.'
  },
  {
    kicker: '03 / RESPONSE',
    value: '4.2 min',
    description: 'Median time from first signal to a guided containment action.'
  },
  {
    kicker: '04 / PRECISION',
    value: '99.97%',
    description: 'Detection precision across monitored production environments.'
  }
]

export const connectors: Connector[] = [
  { icon: 'cloud', label: 'CLOUD', tools: ['AWS · Azure · GCP'] },
  { icon: 'identity', label: 'IDENTITY', tools: ['Okta · Entra ID', 'Google Workspace'] },
  { icon: 'endpoint', label: 'ENDPOINT', tools: ['CrowdStrike · SentinelOne'] },
  { icon: 'network', label: 'NETWORK', tools: ['Palo Alto · Zscaler'] },
  { icon: 'siem', label: 'SIEM & SOAR', tools: ['Splunk · Microsoft Sentinel'] },
  { icon: 'workflow', label: 'WORKFLOW', tools: ['Jira · ServiceNow · Slack'] }
]

export const trustCards: TrustCard[] = [
  {
    icon: 'agentless',
    tag: '15 MIN SETUP',
    title: 'Agentless by default',
    body: 'Connect cloud and identity read-only. No endpoint agents to roll out or maintain.'
  },
  {
    icon: 'data',
    tag: 'IN-REGION',
    title: 'Your data stays yours',
    body: 'Processed in your region, encrypted end to end and never used to train shared models.'
  },
  {
    icon: 'scrutiny',
    tag: 'AUDIT-READY',
    title: 'Built for scrutiny',
    body: 'SOC 2 Type II, ISO 27001, SSO/SCIM and an immutable trail for every decision.'
  },
  {
    icon: 'scale',
    tag: '3.2M+ ASSETS',
    title: 'Scales with the estate',
    body: 'From one cloud account to multi-region, multi-cloud estates with millions of identities.'
  }
]

export const productFaqs: ProductFaq[] = [
  {
    question: 'How does Nebula connect to our existing stack?',
    answer:
      'Read-only connectors cover cloud, identity, endpoint, SIEM and ticketing. Most environments are live in under 15 minutes — with no endpoint agent to deploy.'
  },
  {
    question: 'Does Nebula replace our SIEM or SOAR?',
    answer:
      'No. Nebula sits above them, correlating signals and handing off to your existing detection and response tools where it makes sense.'
  },
  {
    question: 'How long does deployment take?',
    answer:
      'A first read-only connection takes under 15 minutes. Most teams reach a useful exposure map on day one and broaden coverage over the first week.'
  },
  {
    question: 'What happens to our data?',
    answer:
      'Data is processed in-region, encrypted in transit and at rest, and never used to train shared models. Retention is policy-controlled.'
  },
  {
    question: 'Can we start with visibility only?',
    answer:
      'Yes. Start read-only with exposure mapping, add AI triage when ready, then enable guided response with the approval gates your team requires.'
  },
  {
    question: 'How is Nebula priced?',
    answer:
      'Pricing scales with monitored assets and modules enabled. Most teams begin with a 30-day exposure assessment before choosing a plan.'
  }
]

export const nebulaTestimonial = {
  quote:
    'Nebula didn’t just give us another dashboard. It gave our analysts a shared answer to what matters first — and the evidence to act on it.',
  name: 'Maya Chen',
  role: 'VP, Security Operations',
  monogram: 'MC'
}

export const nebulaProductLinks = [
  { label: 'Nebula overview', href: '/nebula#overview' },
  { label: 'Platform', href: '/nebula#platform' },
  { label: 'Integrations', href: '/nebula#integrations' },
  { label: 'Security & trust', href: '/nebula#trust' },
  { label: 'Book a demo', href: '/schedule-audit' }
]
