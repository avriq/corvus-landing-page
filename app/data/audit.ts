export interface AuditStep {
  index: string
  icon: 'message' | 'map' | 'plan'
  title: string
  body: string
  tag: string
  note: string
}

export interface AuditFaq {
  question: string
  answer: string
}

export const auditSteps: AuditStep[] = [
  {
    index: '01 / LISTEN',
    icon: 'message',
    title: 'Your environment',
    body: 'Cloud accounts, identity providers, endpoints and the compliance date that’s driving the conversation.',
    tag: '15 MIN · CONTEXT',
    note: 'No prep deck needed'
  },
  {
    index: '02 / MAP',
    icon: 'map',
    title: 'The paths that matter',
    body: 'We trace how a stale key or admin role could reach production data — and what’s already exposed today.',
    tag: '10 MIN · LIVE TRACE',
    note: 'Evidence, not scores'
  },
  {
    index: '03 / PLAN',
    icon: 'plan',
    title: 'A 30-day plan',
    body: 'Three moves ranked by business impact, with owners, evidence and next steps you can keep.',
    tag: '5 MIN · WRITTEN SUMMARY',
    note: 'Yours to keep either way'
  }
]

export const auditBadges = ['SOC 2 TYPE II', 'ISO 27001', 'NDA READY']

export const auditPromiseMetrics = [
  { value: '< 1 day', label: 'response time' },
  { value: '0', label: 'agents to install' },
  { value: '30 days', label: 'assessment plan' }
]

export const auditTestimonial = {
  quote:
    'We came in expecting a sales deck. We left with the three exposures that mattered most — and a plan our team could start on Monday.',
  name: 'Sarah Mitchell',
  role: 'Head of Infrastructure',
  monogram: 'SM'
}

export const auditFaqs: AuditFaq[] = [
  {
    question: 'How long does the audit session take?',
    answer:
      'Thirty minutes. We keep it focused: 15 minutes of context, 10 minutes tracing real exposure paths and 5 minutes agreeing the first three moves.'
  },
  {
    question: 'Do we need to install anything first?',
    answer:
      'No. The first session is a conversation. If a deeper assessment follows, we start read-only and add connectors only where you approve them.'
  },
  {
    question: 'Will we get something in writing?',
    answer:
      'Yes. You receive a written summary within one business day: the top exposures we saw, the paths that matter and a prioritized 30-day plan with owners.'
  },
  {
    question: 'Can we sign an NDA before sharing details?',
    answer:
      'Yes. Send yours before the session or use ours. We only ask for the environment details needed to make the call useful.'
  },
  {
    question: 'What if we’re not ready for a full assessment?',
    answer:
      'Start with the working session. There is no obligation to continue, and the summary is yours to keep and act on internally.'
  }
]

export const teamSizeOptions = [
  '1–10 people',
  '11–24 people',
  '25–100 people',
  '101–500 people',
  '500+ people'
]

export const complianceOptions = [
  'SOC 2 + ISO 27001',
  'SOC 2',
  'ISO 27001',
  'HIPAA',
  'PCI DSS',
  'Not sure yet'
]

export const windowOptions = [
  'This week · 09:00–12:00',
  'This week · 13:00–17:00',
  'Next week · 09:00–12:00',
  'Next week · 13:00–17:00',
  'Flexible'
]
