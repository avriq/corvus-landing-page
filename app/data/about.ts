export interface AboutGlance {
  label: string
  value: string
}

export interface AboutValue {
  index: string
  icon: 'scan' | 'fingerprint' | 'gauge' | 'check'
  title: string
  body: string
  tag: string
}

export interface AboutPerson {
  index: string
  initials: string
  tag: string
  name: string
  role: string
  theme: 'sand' | 'stone' | 'mist' | 'indigo'
}

export const aboutGlance: AboutGlance[] = [
  { label: 'Founded', value: '2021 · Independent' },
  { label: 'Team', value: '48 specialists' },
  { label: 'Presence', value: '6 countries · EU & US' },
  { label: 'Practice', value: 'Advisory + Nebula' }
]

export const aboutValues: AboutValue[] = [
  {
    index: '01 / CLARITY',
    icon: 'scan',
    title: 'Clarity before volume',
    body: 'We show the path that matters most and hide the noise around it. If a finding can’t change a decision, it waits.',
    tag: 'SIGNAL > NOISE'
  },
  {
    index: '02 / EVIDENCE',
    icon: 'fingerprint',
    title: 'Evidence over opinion',
    body: 'Every recommendation points to something real: a request, a permission, a timeline or a control result.',
    tag: 'SHOW YOUR WORK'
  },
  {
    index: '03 / CALM',
    icon: 'gauge',
    title: 'Calm under pressure',
    body: 'Incidents reward rehearsed decisions. We build playbooks, owners and checks before the worst day arrives.',
    tag: 'PRACTICE > PANIC'
  },
  {
    index: '04 / OWNERSHIP',
    icon: 'check',
    title: 'Own the outcome',
    body: 'We stay until the fix is verified and the team can run it without us. Credit is shared; gaps are ours.',
    tag: 'FINISH THE WORK'
  }
]

export const aboutPeople: AboutPerson[] = [
  {
    index: '01',
    initials: 'JC',
    tag: 'OFFENSIVE',
    name: 'James Carter',
    role: 'Director of Security Operations',
    theme: 'sand'
  },
  {
    index: '02',
    initials: 'ER',
    tag: 'THREAT INTEL',
    name: 'Emma Richardson',
    role: 'Lead Threat Analyst',
    theme: 'stone'
  },
  {
    index: '03',
    initials: 'DB',
    tag: 'CLOUD',
    name: 'Daniel Brooks',
    role: 'Cloud Security Architect',
    theme: 'mist'
  },
  {
    index: '04',
    initials: 'JT',
    tag: 'COMPLIANCE',
    name: 'Jake Turner',
    role: 'Compliance & Risk Lead',
    theme: 'indigo'
  }
]
