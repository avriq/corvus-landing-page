export type ServiceIndexIcon = 'scan' | 'radar' | 'shield-alert' | 'clipboard-check'

export interface ServiceIndexItem {
  index: string
  slug: string
  tag: string
  icon: ServiceIndexIcon
  title: string
  body: string
  tags: string[]
}

export const serviceIndexItems: ServiceIndexItem[] = [
  {
    index: '01',
    slug: 'penetration-testing',
    tag: '01 / TEST',
    icon: 'scan',
    title: 'Penetration testing',
    body: 'Test the assumptions attackers will test first. Manual testing, adversary simulation and remediation guidance across applications, identity and infrastructure.',
    tags: ['Web & API', 'Cloud', 'Adversary simulation', 'Remediation']
  },
  {
    index: '02',
    slug: 'security-monitoring',
    tag: '02 / MONITOR',
    icon: 'radar',
    title: 'Security monitoring',
    body: 'A managed SOC that knows your environment. 24/7 detection and response, a named security lead and reporting your team can act on.',
    tags: ['24/7 monitoring', 'Threat detection', 'Response', 'Reporting']
  },
  {
    index: '03',
    slug: 'incident-response',
    tag: '03 / RESPOND',
    icon: 'shield-alert',
    title: 'Incident response',
    body: 'Senior responders on call before the clock starts. Containment, investigation, recovery and a clear evidence trail for the board.',
    tags: ['Retainer', 'Containment', 'Forensics', 'Recovery']
  },
  {
    index: '04',
    slug: 'compliance-governance',
    tag: '04 / PROVE',
    icon: 'clipboard-check',
    title: 'Compliance & governance',
    body: 'Turn obligations into controls you can prove. Gap analysis, control design and audit support for SOC 2, ISO 27001 and sector rules.',
    tags: ['SOC 2', 'ISO 27001', 'Gap analysis', 'Audit support']
  }
]

export type EngagementIcon = 'calendar-range' | 'repeat' | 'users'

export interface EngagementModel {
  index: string
  tag: string
  icon: EngagementIcon
  title: string
  body: string
  bestFor: string
  theme: 'light' | 'dark'
}

export const engagementModels: EngagementModel[] = [
  {
    index: '01',
    tag: '01 / TIME-BOXED',
    icon: 'calendar-range',
    title: 'Project',
    body: 'A focused assessment, response or remediation sprint with a clear question, a named lead and a finish date.',
    bestFor: 'BEST FOR / A POINT-IN-TIME QUESTION',
    theme: 'light'
  },
  {
    index: '02',
    tag: '02 / CONTINUOUS',
    icon: 'repeat',
    title: 'Retainer',
    body: 'Ongoing monitoring, testing and priority response. A predictable cadence with a team that already knows the environment.',
    bestFor: 'BEST FOR / ONGOING COVERAGE & RESPONSE',
    theme: 'dark'
  },
  {
    index: '03',
    tag: '03 / INSIDE YOUR TEAM',
    icon: 'users',
    title: 'Embedded',
    body: 'Senior practitioners working inside your team for a defined chapter. We transfer the operating habit, not just the report.',
    bestFor: 'BEST FOR / BUILDING A CAPABILITY',
    theme: 'light'
  }
]
