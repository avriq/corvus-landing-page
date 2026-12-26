export interface InsightArticle {
  slug: string
  tag: string
  category: 'field-notes' | 'explainers' | 'fundamentals'
  title: string
  description: string
  date: string
  readTime: string
  icon: 'shield' | 'scan' | 'cloud' | 'sparkles' | 'route' | 'scroll'
  cover: 'sand' | 'teal' | 'violet' | 'ember' | 'indigo' | 'forest'
}

export type InsightMoveIcon =
  | 'shield'
  | 'route'
  | 'rotate'
  | 'scan'
  | 'cloud'
  | 'lock'
  | 'sparkles'
  | 'scroll'

export interface InsightStat {
  value: string
  label: string
}

export interface InsightMove {
  index: string
  title: string
  body: string
  icon: InsightMoveIcon
}

export interface InsightArticleDetail {
  issue: string
  titleLines: [string, string]
  deck: string
  author: {
    name: string
    role: string
    initials: string
  }
  published: string
  readTime: string
  toc: [string, string, string, string]
  lead: string
  intro: [string, string]
  sectionOne: {
    label: string
    title: string
    stats: [InsightStat, InsightStat, InsightStat]
  }
  sectionTwo: {
    label: string
    title: string
    paragraphs: [string, string]
    quote: string
    quoteAttribution: string
  }
  sectionThree: {
    label: string
    title: string
    intro: string
    moves: [InsightMove, InsightMove, InsightMove]
    fieldNote: string
  }
  sectionFour: {
    label: string
    title: string
    paragraphs: [string, string]
    takeaways: [string, string, string]
  }
  nextSlug: string
  nextKicker: string
  topics: string[]
}

export const insightArticles: InsightArticle[] = [
  {
    slug: 'ransomware-resilience-2024',
    tag: 'FIELD GUIDE / 01',
    category: 'field-notes',
    title: 'Ransomware Resilience 2024',
    description: 'Strategies to safeguard businesses from ransomware threats.',
    date: 'DEC 2026',
    readTime: '7 MIN',
    icon: 'shield',
    cover: 'sand'
  },
  {
    slug: 'zero-trust-security-explained',
    tag: 'EXPLAINER / 02',
    category: 'explainers',
    title: 'Zero Trust Security Explained',
    description: 'Understanding Zero Trust for modern organizations.',
    date: 'NOV 2026',
    readTime: '6 MIN',
    icon: 'scan',
    cover: 'teal'
  },
  {
    slug: 'cloud-security-fundamentals',
    tag: 'FUNDAMENTALS / 03',
    category: 'fundamentals',
    title: 'Cloud Security Fundamentals',
    description: 'How to protect cloud infrastructure effectively.',
    date: 'NOV 2026',
    readTime: '8 MIN',
    icon: 'cloud',
    cover: 'violet'
  },
  {
    slug: 'what-good-ai-triage-looks-like',
    tag: 'FIELD NOTE / 04',
    category: 'field-notes',
    title: 'What good AI triage looks like',
    description:
      'How evidence, ownership and noise reduction shape a queue analysts trust.',
    date: 'OCT 2026',
    readTime: '5 MIN',
    icon: 'sparkles',
    cover: 'ember'
  },
  {
    slug: 'the-30-day-exposure-plan',
    tag: 'FIELD NOTE / 05',
    category: 'field-notes',
    title: 'The 30-day exposure plan',
    description: 'Turning a risk register into three moves, owners and proof.',
    date: 'OCT 2026',
    readTime: '6 MIN',
    icon: 'route',
    cover: 'indigo'
  },
  {
    slug: 'audit-ready-every-day',
    tag: 'EXPLAINER / 06',
    category: 'explainers',
    title: 'Audit-ready, every day',
    description: 'Moving from last-minute evidence hunts to a living control trail.',
    date: 'SEP 2026',
    readTime: '7 MIN',
    icon: 'scroll',
    cover: 'forest'
  }
]

export const insightDetails: Record<string, InsightArticleDetail> = {
  'ransomware-resilience-2024': {
    issue: 'ISSUE 04 · DEC 2026',
    titleLines: ['Ransomware', 'Resilience 2024'],
    deck: 'A practical field guide to the first 60 minutes of a ransomware event — and the decisions that make recovery boring again.',
    author: {
      name: 'Maya Chen',
      role: 'Head of Incident Response',
      initials: 'MC'
    },
    published: 'December 2026',
    readTime: '7 min read',
    toc: ['The real question', 'The 60-minute window', 'Recovery that holds', 'Make it boring'],
    lead: 'Ransomware rarely succeeds because one control failed. It succeeds because the organisation takes too long to decide who can isolate a host, who can restore from backup and who can tell the board what is actually happening.',
    intro: [
      'The first hour of an incident is not a technology problem. It is an operating problem: unclear ownership, untested recovery paths and a queue of alerts nobody trusts. The attackers only need one of those cracks to widen.',
      'A resilient organisation narrows those cracks before an incident. It gives a small group the authority to act, keeps one clean path out of the domain and rehearses the decisions that take longest under pressure.'
    ],
    sectionOne: {
      label: '01 / THE REAL QUESTION',
      title: 'Ransomware is a resilience problem.',
      stats: [
        { value: '60 min', label: 'the window that decides the week' },
        { value: '1 path', label: 'to restore without domain trust' },
        { value: '2×/yr', label: 'the minimum rehearsal cadence' }
      ]
    },
    sectionTwo: {
      label: '02 / THE FIRST HOUR',
      title: 'The 60-minute window.',
      paragraphs: [
        'Most recovery failures are visible before the ransom note. Backups depend on identity systems that are encrypted alongside production. Runbooks name people who left nine months ago. An escalation path that works in a meeting collapses in a real event.',
        'The fix is not a longer playbook. It is a shorter decision tree: who isolates, who restores, who communicates, and what evidence each of them needs to say yes.'
      ],
      quote: 'The goal is not a perfect defense. It is a recovery your business can run without you.',
      quoteAttribution: 'MAYA CHEN · HEAD OF INCIDENT RESPONSE'
    },
    sectionThree: {
      label: '03 / THE PLAYBOOK',
      title: 'Recovery that holds.',
      intro: 'Three moves make the first hour shorter. Each one can be tested this quarter without buying anything new.',
      moves: [
        {
          index: '01',
          title: 'Decide who can isolate',
          body: 'Name a primary and an alternate. Give both authority to cut a host without waiting for a call.',
          icon: 'shield'
        },
        {
          index: '02',
          title: 'Keep one path clean',
          body: 'Recovery systems, backups and the restore runbook must work when the domain is untrusted.',
          icon: 'route'
        },
        {
          index: '03',
          title: 'Rehearse the first hour',
          body: 'Time a tabletop from detection to isolation. The gap is the number the board should see.',
          icon: 'rotate'
        }
      ],
      fieldNote: 'If your incident call starts with finding the right people, the attacker already had a head start.'
    },
    sectionFour: {
      label: '04 / THE OUTCOME',
      title: 'Make the next incident boring.',
      paragraphs: [
        'Resilience is not a dramatic comeback. It is an event where the business barely notices the gap: systems return in order, customers stay informed and the team knows the next decision before it has to make it.',
        'That is the standard worth designing for. Not zero incidents. Zero surprises in the first hour.'
      ],
      takeaways: [
        'Give two people the authority to isolate — not a committee.',
        'Keep one recovery path that does not depend on the domain.',
        'Rehearse the first hour twice a year — and time it.'
      ]
    },
    nextSlug: 'zero-trust-security-explained',
    nextKicker: 'NEXT FIELD NOTE / 02',
    topics: ['Ransomware', 'Resilience', 'Field guide']
  },
  'zero-trust-security-explained': {
    issue: 'ISSUE 04 · NOV 2026',
    titleLines: ['Zero Trust', 'Security Explained'],
    deck: 'Zero Trust is not a product you install. It is a decision to stop trusting a network location and start proving every request.',
    author: {
      name: 'Jon Bell',
      role: 'Principal Security Architect',
      initials: 'JB'
    },
    published: 'November 2026',
    readTime: '6 min read',
    toc: ['The perimeter is gone', 'Verify, then connect', 'Identity is the edge', 'Start with one workflow'],
    lead: 'Zero Trust is not a product you install. It succeeds when every request has to earn access with evidence: who is asking, from what device, in what context, for which resource.',
    intro: [
      'For years the network edge did the deciding. Inside the building, systems trusted each other by default. Remote work, cloud and SaaS moved the important systems outside that edge, and the old assumptions went with them.',
      'A Zero Trust model replaces location with verification. It makes identity, device health and context explicit at every connection — and it makes policy something you can explain to an auditor, an engineer and a board.'
    ],
    sectionOne: {
      label: '01 / THE SHIFT',
      title: 'The perimeter is gone.',
      stats: [
        { value: '1 identity', label: 'proven on every request' },
        { value: '0 trust', label: 'granted from location alone' },
        { value: '3 signals', label: 'user, device and context' }
      ]
    },
    sectionTwo: {
      label: '02 / THE MODEL',
      title: 'Verify, then connect.',
      paragraphs: [
        'Zero Trust is a set of design choices: strong identity, least-privilege access, segmented pathways and continuous monitoring. It is not a single gateway, and it is not a reason to make the user experience harder than the risk requires.',
        'Start with the connections that matter most: administrative access, production systems, sensitive data and third-party paths. Make the policy explicit, test it against real workflows and keep the exceptions visible.'
      ],
      quote: 'Trust is not a place on the network. It is a decision made again on every request.',
      quoteAttribution: 'JON BELL · PRINCIPAL SECURITY ARCHITECT'
    },
    sectionThree: {
      label: '03 / THE CONTROL PLANE',
      title: 'Identity is the new edge.',
      intro: 'Three practices turn Zero Trust from a slide into an operating model your team can run.',
      moves: [
        {
          index: '01',
          title: 'Inventory who and what connects',
          body: 'Map users, services, devices and third parties before writing policy. You cannot verify what you cannot see.',
          icon: 'scan'
        },
        {
          index: '02',
          title: 'Make policy explicit',
          body: 'Write the rule, the context it depends on and the owner. If no one owns an exception, it is standing access.',
          icon: 'lock'
        },
        {
          index: '03',
          title: 'Instrument every decision',
          body: 'Log the signal, the policy and the outcome. Analysts need to explain why access was allowed or denied.',
          icon: 'scroll'
        }
      ],
      fieldNote: 'If a policy cannot say no to a request, it is not a control. It is a hope.'
    },
    sectionFour: {
      label: '04 / THE FIRST STEP',
      title: 'Start with one workflow.',
      paragraphs: [
        'Pick one high-value workflow and prove the model end to end. A clean administrative path or a sensitive application is enough to show the pattern: verify identity, limit reach, record the decision and measure friction.',
        'Zero Trust is a journey of small, owned changes. The organisations that finish are the ones that made the first change repeatable.'
      ],
      takeaways: [
        'Choose one workflow with real risk and a visible owner.',
        'Make access decisions from identity, device and context.',
        'Review standing access and exceptions every month.'
      ]
    },
    nextSlug: 'cloud-security-fundamentals',
    nextKicker: 'NEXT EXPLAINER / 03',
    topics: ['Zero Trust', 'Identity', 'Architecture']
  },
  'cloud-security-fundamentals': {
    issue: 'ISSUE 04 · NOV 2026',
    titleLines: ['Cloud Security', 'Fundamentals'],
    deck: 'The cloud does not remove your controls. It changes where they live — and how quickly a simple mistake becomes a production incident.',
    author: {
      name: 'Priya Nair',
      role: 'Cloud Security Lead',
      initials: 'PN'
    },
    published: 'November 2026',
    readTime: '8 min read',
    toc: ['Shared responsibility, plainly', 'Identity is the control plane', 'Guardrails over gates', 'Make drift visible'],
    lead: 'Cloud security starts with a plain answer to a plain question: who can change what, and how would you know if they did? Everything else is built on that answer.',
    intro: [
      'Cloud platforms give teams speed and autonomy. They also remove the physical cues that once told you where a system lived and who could reach it. The control plane becomes the new perimeter: identities, roles, policies and configuration.',
      'The fundamentals are not exotic. They are disciplined identity, least privilege, safe defaults, clear ownership and continuous evidence that the environment still matches what you intended.'
    ],
    sectionOne: {
      label: '01 / THE BASICS',
      title: 'Shared responsibility, plainly.',
      stats: [
        { value: '1 control plane', label: 'identities, roles and policies' },
        { value: '0 standing keys', label: 'where federation can replace them' },
        { value: '90 days', label: 'to rotate what remains' }
      ]
    },
    sectionTwo: {
      label: '02 / THE RISK',
      title: 'Identity is the control plane.',
      paragraphs: [
        'Most cloud incidents begin with an identity that has more reach than its job requires. A long-lived key, an over-broad role or an unowned service account gives an attacker the same access your engineers have — without the same visibility.',
        'Treat cloud identity as production infrastructure. Inventory human and machine identities, shorten credential lifetimes, require strong authentication for control-plane changes and remove permissions that no longer have a reason to exist.'
      ],
      quote: 'The cloud does not remove your controls. It removes the delay between a mistake and its consequence.',
      quoteAttribution: 'PRIYA NAIR · CLOUD SECURITY LEAD'
    },
    sectionThree: {
      label: '03 / THE GUARDRAILS',
      title: 'Guardrails over gates.',
      intro: 'Three habits make cloud environments safer without making delivery slower.',
      moves: [
        {
          index: '01',
          title: 'Map who can change what',
          body: 'Tag accounts, workloads and data. Connect each one to an owner and the blast radius of a mistake.',
          icon: 'cloud'
        },
        {
          index: '02',
          title: 'Write policy as code',
          body: 'Keep guardrails in version control, test them before rollout and make exceptions explicit and time-bound.',
          icon: 'lock'
        },
        {
          index: '03',
          title: 'Watch configuration drift',
          body: 'Compare what is deployed with what is approved. Alert on the high-risk differences first.',
          icon: 'scan'
        }
      ],
      fieldNote: 'A guardrail that only exists in a wiki page is a suggestion. Put it where the deploy happens.'
    },
    sectionFour: {
      label: '04 / THE OPERATING RHYTHM',
      title: 'Make drift visible.',
      paragraphs: [
        'Cloud environments change every day. Security keeps pace when visibility is continuous and ownership is close to the workload. A weekly view of the riskiest changes beats a quarterly spreadsheet every time.',
        'Start with the accounts that hold customer data or production access. Fix identity first, then configuration, then the long tail.'
      ],
      takeaways: [
        'Own every account, workload and dataset in a register.',
        'Replace standing credentials with short-lived, federated access.',
        'Review high-risk configuration drift every week.'
      ]
    },
    nextSlug: 'what-good-ai-triage-looks-like',
    nextKicker: 'NEXT FIELD NOTE / 04',
    topics: ['Cloud', 'Identity', 'Guardrails']
  },
  'what-good-ai-triage-looks-like': {
    issue: 'ISSUE 04 · OCT 2026',
    titleLines: ['What good AI', 'triage looks like'],
    deck: 'The useful question is not whether AI can sort alerts. It is whether analysts trust the queue enough to act on it.',
    author: {
      name: 'Dara Okafor',
      role: 'SOC Director',
      initials: 'DO'
    },
    published: 'October 2026',
    readTime: '5 min read',
    toc: ['The queue is a trust problem', 'Evidence before verdicts', 'Noise with reasons', 'Measure what analysts keep'],
    lead: 'A security operations queue does not fail because it is too big. It fails because analysts cannot tell which alerts deserve their attention right now.',
    intro: [
      'AI triage is useful when it makes that decision easier to defend. That means showing the evidence, assigning clear ownership and reducing noise without hiding the reasoning behind a verdict.',
      'The best triage does not replace analyst judgement. It gives an analyst a shorter path to a confident decision — and a record of why that decision was right.'
    ],
    sectionOne: {
      label: '01 / THE REAL TEST',
      title: 'The queue is a trust problem.',
      stats: [
        { value: '1 owner', label: 'for every alert in the queue' },
        { value: '3 facts', label: 'before a verdict is accepted' },
        { value: '0 silent closes', label: 'every decision is explainable' }
      ]
    },
    sectionTwo: {
      label: '02 / THE SIGNAL',
      title: 'Evidence before verdicts.',
      paragraphs: [
        'An analyst needs to see what happened, what it touched and why it matters before trusting a severity label. A good triage system brings those facts forward: the identity, the endpoint, the network path, the policy and the recent history.',
        'When a model suggests a verdict, it should show the evidence that shaped it and the uncertainty that remains. Automation can move work forward, but it must leave a trail a human can inspect.'
      ],
      quote: 'A queue analysts trust is not quieter. It is easier to explain.',
      quoteAttribution: 'DARA OKAFOR · SOC DIRECTOR'
    },
    sectionThree: {
      label: '03 / THE PRACTICE',
      title: 'Noise reduction that explains itself.',
      intro: 'Three design choices turn triage from a black box into a working tool for the SOC.',
      moves: [
        {
          index: '01',
          title: 'Show evidence first',
          body: 'Put the facts an analyst needs on the first screen. Let the verdict follow the evidence.',
          icon: 'scan'
        },
        {
          index: '02',
          title: 'Assign one owner',
          body: 'Every alert has one accountable analyst. Shared queues without ownership hide handoffs.',
          icon: 'shield'
        },
        {
          index: '03',
          title: 'Reduce noise with reasons',
          body: 'Suppress or group only when the reason is visible and can be challenged.',
          icon: 'sparkles'
        }
      ],
      fieldNote: 'If an analyst cannot explain a closed alert six weeks later, the triage did not save time. It moved the cost.'
    },
    sectionFour: {
      label: '04 / THE MEASURE',
      title: 'Measure what analysts keep.',
      paragraphs: [
        'Track the alerts analysts act on, the decisions they reverse and the time they spend proving a verdict. A smaller queue with clear evidence is worth more than a dramatic reduction in volume.',
        'The right target is confidence: fewer escalations that go nowhere, fewer real incidents found late and a queue the team can defend.'
      ],
      takeaways: [
        'Show evidence before severity labels.',
        'Give every alert a single accountable owner.',
        'Measure reversals and time-to-confidence, not only volume.'
      ]
    },
    nextSlug: 'the-30-day-exposure-plan',
    nextKicker: 'NEXT FIELD NOTE / 05',
    topics: ['AI triage', 'SOC', 'Operations']
  },
  'the-30-day-exposure-plan': {
    issue: 'ISSUE 04 · OCT 2026',
    titleLines: ['The 30-day', 'exposure plan'],
    deck: 'A risk register is not a plan until someone owns the next move. Here is how to turn it into three funded actions and proof.',
    author: {
      name: 'Lena Voss',
      role: 'Advisory Lead',
      initials: 'LV'
    },
    published: 'October 2026',
    readTime: '6 min read',
    toc: ['Start from the register', 'Three moves, not thirty', 'Name an owner', 'Prove it moved'],
    lead: 'Most security plans fail at the same place: a long list of things to fix, no agreed order and no one empowered to change the first one.',
    intro: [
      'A 30-day exposure plan is deliberately narrow. It picks the risks that matter most, turns them into moves a team can finish this month and defines the evidence that proves the exposure changed.',
      'The plan is not a substitute for a multi-year roadmap. It is the mechanism that makes the roadmap start moving.'
    ],
    sectionOne: {
      label: '01 / THE START',
      title: 'Start from the register.',
      stats: [
        { value: '30 days', label: 'to show measurable movement' },
        { value: '3 moves', label: 'funded, staffed and owned' },
        { value: '1 proof', label: 'for every claim of progress' }
      ]
    },
    sectionTwo: {
      label: '02 / THE FILTER',
      title: 'Three moves, not thirty.',
      paragraphs: [
        'Read the register as a set of stories about how the business could be hurt. Then choose three moves that reduce the worst exposure, unlock other work or remove a dependency everyone else is waiting on.',
        'A good move is specific enough to finish and meaningful enough to matter: isolate a management plane, remove standing access to a crown-jewel system, close an unowned third-party path.'
      ],
      quote: 'A risk register is not a plan until someone owns the next move.',
      quoteAttribution: 'LENA VOSS · ADVISORY LEAD'
    },
    sectionThree: {
      label: '03 / THE PLAN',
      title: 'Name an owner.',
      intro: 'Three rules keep a 30-day plan from turning back into a list.',
      moves: [
        {
          index: '01',
          title: 'Pick three moves',
          body: 'Choose the smallest set that changes the most important exposure. Say no to everything else for 30 days.',
          icon: 'route'
        },
        {
          index: '02',
          title: 'Name one owner each',
          body: 'A move has one accountable leader and a named executive sponsor. No shared ownership.',
          icon: 'shield'
        },
        {
          index: '03',
          title: 'Define proof up front',
          body: 'Write the evidence you will accept before work starts: a screenshot, a query result, a control test.',
          icon: 'rotate'
        }
      ],
      fieldNote: 'Progress that cannot be shown to a board, an auditor or a customer is still a story.'
    },
    sectionFour: {
      label: '04 / THE PROOF',
      title: 'Prove it moved.',
      paragraphs: [
        'At the end of 30 days, show what changed and what did not. A missed move is useful information if it exposes a decision, dependency or resourcing gap that needs attention.',
        'Then set the next three moves. Momentum is a security control: it turns the register from a static document into a managed pipeline.'
      ],
      takeaways: [
        'Limit the plan to three moves for 30 days.',
        'Give every move one owner and one executive sponsor.',
        'Agree the proof before the work starts.'
      ]
    },
    nextSlug: 'audit-ready-every-day',
    nextKicker: 'NEXT EXPLAINER / 06',
    topics: ['Risk', 'Prioritisation', 'Planning']
  },
  'audit-ready-every-day': {
    issue: 'ISSUE 04 · SEP 2026',
    titleLines: ['Audit-ready,', 'every day'],
    deck: 'Audit week is a bad time to discover who owns the evidence. Make readiness the way the control operates.',
    author: {
      name: 'Sofia Marin',
      role: 'Compliance Lead',
      initials: 'SM'
    },
    published: 'September 2026',
    readTime: '7 min read',
    toc: ['Now is the date', 'Evidence in the flow', 'Owners, not folders', 'One living trail'],
    lead: 'Audit readiness is not a project that happens before the assessment. It is the evidence that your controls worked on every ordinary day.',
    intro: [
      'Teams often treat evidence as a scavenger hunt: find the screenshot, chase the owner, reconstruct the approval. That approach is slow, stressful and almost always misses the ordinary exceptions that matter most.',
      'A living control trail makes evidence a by-product of the work. The control runs, the evidence is captured where the control operates and the owner is clear before anyone asks.'
    ],
    sectionOne: {
      label: '01 / THE MINDSET',
      title: 'Now is the date.',
      stats: [
        { value: '365 days', label: 'of evidence, not one scramble' },
        { value: '1 owner', label: 'per control and its evidence' },
        { value: '0 surprises', label: 'wanted in audit week' }
      ]
    },
    sectionTwo: {
      label: '02 / THE EVIDENCE',
      title: 'Evidence in the flow of work.',
      paragraphs: [
        'Collect evidence at the point the control runs: the approval in the workflow, the alert in the monitoring tool, the review in the ticket system, the exception in the risk log. Manual screenshots are a fallback, not the system.',
        'Make each evidence item link back to the control and the period it covers. Then an auditor can see how the control operated without taking the team off the roadmap.'
      ],
      quote: 'Audit week is a bad time to discover who owns the evidence.',
      quoteAttribution: 'SOFIA MARIN · COMPLIANCE LEAD'
    },
    sectionThree: {
      label: '03 / THE TRAIL',
      title: 'Owners, not folders.',
      intro: 'Three habits keep the control trail alive between assessments.',
      moves: [
        {
          index: '01',
          title: 'Attach evidence to controls',
          body: 'Define the source, frequency and retention for every control. No unnamed folders.',
          icon: 'scroll'
        },
        {
          index: '02',
          title: 'Name an owner per control',
          body: 'The person who runs the control owns its evidence and signs the periodic review.',
          icon: 'shield'
        },
        {
          index: '03',
          title: 'Review exceptions monthly',
          body: 'Look at what did not run, what was overridden and what is overdue. Fix the system that allowed it.',
          icon: 'rotate'
        }
      ],
      fieldNote: 'A control that only works when someone remembers to gather the proof is not ready. It is lucky.'
    },
    sectionFour: {
      label: '04 / THE RHYTHM',
      title: 'One living trail.',
      paragraphs: [
        'A monthly review of control health is more valuable than a quarterly pack assembled in a panic. It surfaces drift while it is still cheap to fix and gives leaders a current view of risk.',
        'When the assessment arrives, the evidence should already be in place. The audit then confirms the rhythm instead of interrupting it.'
      ],
      takeaways: [
        'Capture evidence where the control already runs.',
        'Give every control one owner and one source of truth.',
        'Review exceptions and overdue controls every month.'
      ]
    },
    nextSlug: 'ransomware-resilience-2024',
    nextKicker: 'NEXT FIELD GUIDE / 01',
    topics: ['Compliance', 'Audit', 'Controls']
  }
}

export function getInsightArticle(slug: string) {
  const article = insightArticles.find((item) => item.slug === slug)
  const detail = insightDetails[slug]
  if (!article || !detail) return null

  const nextArticle =
    insightArticles.find((item) => item.slug === detail.nextSlug) ?? insightArticles[0]!

  return { article, detail, nextArticle }
}
