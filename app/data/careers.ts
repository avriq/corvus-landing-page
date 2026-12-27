export interface JobOpening {
  index: string
  id: string
  title: string
  team: string
  location: string
  meta: string
  type: string
  applyHref: string
}

export interface CareerValue {
  index: string
  tag: string
  icon: 'compass' | 'lightbulb' | 'users'
  title: string
  body: string
  footer: string
}

export interface HiringStep {
  index: string
  icon: 'message-circle' | 'users' | 'clipboard-check' | 'circle-check'
  title: string
  body: string
  meta: string
}

export const jobOpenings: JobOpening[] = [
  {
    index: '01',
    id: 'incident-response-lead',
    title: 'Incident Response Lead',
    team: 'Incident Response',
    location: 'Remote · EU / US',
    meta: 'INCIDENT RESPONSE · REMOTE · EU / US',
    type: 'Full-time',
    applyHref:
      'mailto:careers@corvus.security?subject=Application%20—%20Incident%20Response%20Lead'
  },
  {
    index: '02',
    id: 'cloud-security-engineer',
    title: 'Cloud Security Engineer',
    team: 'Engineering',
    location: 'Hybrid · Amsterdam',
    meta: 'ENGINEERING · HYBRID · AMSTERDAM',
    type: 'Full-time',
    applyHref:
      'mailto:careers@corvus.security?subject=Application%20—%20Cloud%20Security%20Engineer'
  },
  {
    index: '03',
    id: 'penetration-tester',
    title: 'Penetration Tester',
    team: 'Offensive Security',
    location: 'Remote · Global',
    meta: 'OFFENSIVE SECURITY · REMOTE · GLOBAL',
    type: 'Full-time',
    applyHref:
      'mailto:careers@corvus.security?subject=Application%20—%20Penetration%20Tester'
  },
  {
    index: '04',
    id: 'compliance-risk-lead',
    title: 'Compliance & Risk Lead',
    team: 'Advisory',
    location: 'Remote · EU',
    meta: 'ADVISORY · REMOTE · EU',
    type: 'Full-time',
    applyHref:
      'mailto:careers@corvus.security?subject=Application%20—%20Compliance%20%26%20Risk%20Lead'
  }
]

export const careerValues: CareerValue[] = [
  {
    index: '01 / OWNERSHIP',
    tag: 'OWNERSHIP',
    icon: 'compass',
    title: 'Work close to the decision.',
    body: 'You sit with the client, shape the recommendation and see the outcome. No handoff to a distant delivery tier.',
    footer: 'NO LAYERS BETWEEN YOU AND THE WORK'
  },
  {
    index: '02 / CRAFT',
    tag: 'CRAFT',
    icon: 'lightbulb',
    title: 'Time to think properly.',
    body: 'We scope for judgement, not utilisation. There is room to investigate, challenge the brief and change your mind.',
    footer: 'SENIOR WORK, SUSTAINABLE PACE'
  },
  {
    index: '03 / GROWTH',
    tag: 'GROWTH',
    icon: 'users',
    title: 'Make the team better.',
    body: 'We share what we learn, review each other’s work and build playbooks that outlast the engagement.',
    footer: 'MENTORSHIP · REVIEWS · FIELD NOTES'
  }
]

export const hiringSteps: HiringStep[] = [
  {
    index: '01',
    icon: 'message-circle',
    title: 'Intro call',
    body: 'A 30-minute conversation about your experience, the role and what you want next.',
    meta: '30 MIN · HIRING LEAD'
  },
  {
    index: '02',
    icon: 'users',
    title: 'Working conversation',
    body: 'Meet two practitioners. Walk through a real problem and how you reason about it.',
    meta: '60 MIN · PRACTICE TEAM'
  },
  {
    index: '03',
    icon: 'clipboard-check',
    title: 'Case exercise',
    body: 'A short, paid exercise based on the work. No trick questions, no take-home marathon.',
    meta: 'PAID · 2 HOURS'
  },
  {
    index: '04',
    icon: 'circle-check',
    title: 'References & offer',
    body: 'We close the loop quickly, then speak with references and make a clear offer.',
    meta: 'WITHIN 1 WEEK'
  }
]
