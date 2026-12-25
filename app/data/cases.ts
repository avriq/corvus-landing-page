export type CaseVariant = 'finance' | 'health' | 'cloud'

export interface CaseMetaItem {
  label: string
  value: string
}

export interface CaseApproachStep {
  index: string
  icon: 'radar' | 'route' | 'shield' | 'scroll' | 'layers' | 'key'
  title: string
  body: string
  tag: string
}

export interface CaseMetric {
  kicker: string
  value: string
  label: string
}

export interface CaseTestimonial {
  quote: string
  name: string
  role: string
  monogram: string
}

export interface CaseDetail {
  slug: string
  meta: string
  variant: CaseVariant
  titleLines: [string, string]
  summary: string
  tags: string[]
  visual: {
    label: string
    outcomeValue: string
    outcomeLabel: string
    outcomeChip: string
  }
  metaStrip: CaseMetaItem[]
  challenge: {
    titleLines: [string, string]
    lead: string
    paragraphs: string[]
    quote: string
  }
  approach: {
    titleLines: [string, string]
    intro: string
    steps: CaseApproachStep[]
  }
  result: {
    titleLines: [string, string]
    body: string
    metrics: CaseMetric[]
    testimonial: CaseTestimonial
  }
}

export const caseStudies: CaseDetail[] = [
  {
    slug: 'global-banking-infrastructure-security',
    meta: 'CASE 01 / FINANCE',
    variant: 'finance',
    titleLines: ['Global Banking', 'Infrastructure Security'],
    summary:
      'How a global bank replaced fragmented visibility with one operating picture across cloud, identity and core banking — and closed critical exposure before its next regulatory audit.',
    tags: ['FINANCE', 'PENETRATION TESTING', 'MANAGED SOC', '8-WEEK ENGAGEMENT'],
    visual: {
      label: 'BANKING / 2026',
      outcomeValue: '0',
      outcomeLabel: 'critical findings at regulatory audit',
      outcomeChip: 'AUDIT PASSED'
    },
    metaStrip: [
      { label: 'INDUSTRY', value: 'Financial services · Tier 1 bank' },
      { label: 'ENGAGEMENT', value: '8 weeks · Read-only first' },
      { label: 'SERVICES', value: 'Pen test · Managed SOC · IR' },
      { label: 'OUTCOME', value: '0 critical findings at audit' }
    ],
    challenge: {
      titleLines: ['Six tools.', 'No shared picture.'],
      lead:
        'A tier-one bank had signal everywhere — but no shared view of how an exposed identity could reach core banking systems.',
      paragraphs: [
        'Cloud posture, identity, endpoint and ticketing each reported separately. Critical paths crossed three teams and two vendors, so the same issue was triaged twice — or missed entirely.',
        'With a regulatory audit eight weeks away, leadership needed more than a list of findings. They needed evidence that every critical exposure had an owner, a decision and an outcome.'
      ],
      quote:
        '“We didn’t need another score. We needed to prove what was exposed — and what we did about it — before the auditors arrived.”'
    },
    approach: {
      titleLines: ['Three moves.', 'Eight weeks.'],
      intro:
        'We didn’t start with a tool rollout. We started with the paths that could reach production data — then closed them and proved it.',
      steps: [
        {
          index: '01 / MAP',
          icon: 'radar',
          title: 'One exposure graph',
          body: 'Correlated cloud, identity, endpoint and ticketing data into a single graph of assets, owners and reachable paths.',
          tag: 'WEEK 1–2'
        },
        {
          index: '02 / PROVE',
          icon: 'route',
          title: 'Paths, not scores',
          body: 'Validated the routes that could reach production data, with evidence and affected owners for each one.',
          tag: 'WEEK 2–3'
        },
        {
          index: '03 / HARDEN',
          icon: 'shield',
          title: 'Fix what matters first',
          body: 'Closed 23 critical exposures in three weeks; moved the rest into owned, tracked response playbooks.',
          tag: 'WEEK 3–6'
        },
        {
          index: '04 / ASSURE',
          icon: 'scroll',
          title: 'Audit-ready every day',
          body: 'Wired continuous evidence into every playbook so posture and actions stayed reviewable ahead of the audit.',
          tag: 'WEEK 6–8'
        }
      ]
    },
    result: {
      titleLines: ['Clear before the audit.', 'Faster after it.'],
      body:
        'The bank entered its regulatory review with evidence already organized. After the audit, the same graph and playbooks became the operating rhythm for containment.',
      metrics: [
        { kicker: '01 / AUDIT', value: '0', label: 'critical findings at regulatory audit' },
        { kicker: '02 / REMEDIATION', value: '23', label: 'critical exposures closed in 3 weeks' },
        { kicker: '03 / RESPONSE', value: '62%', label: 'faster mean time to contain' }
      ],
      testimonial: {
        quote:
          'For the first time we could show the board not just what we fixed, but why it mattered. The audit stopped being a scramble — it became a report we already had.',
        name: 'Marcus Reed',
        role: 'Chief Information Security Officer',
        monogram: 'MR'
      }
    }
  },
  {
    slug: 'healthcare-data-compliance',
    meta: 'CASE 02 / HEALTHCARE',
    variant: 'health',
    titleLines: ['Healthcare Data', 'Compliance'],
    summary:
      'How a regional health network mapped patient-data flows across 14 clinics, closed identity gaps and delivered evidence for its annual privacy review.',
    tags: ['HEALTHCARE', 'COMPLIANCE MAPPING', 'IDENTITY REVIEW', '6-WEEK ENGAGEMENT'],
    visual: {
      label: 'HEALTHCARE / 2026',
      outcomeValue: '0',
      outcomeLabel: 'high-risk gaps at privacy review',
      outcomeChip: 'REVIEW PASSED'
    },
    metaStrip: [
      { label: 'INDUSTRY', value: 'Healthcare · 14-clinic network' },
      { label: 'ENGAGEMENT', value: '6 weeks · Read-only first' },
      { label: 'SERVICES', value: 'Compliance mapping · Identity review · Monitoring' },
      { label: 'OUTCOME', value: '0 high-risk gaps at review' }
    ],
    challenge: {
      titleLines: ['Fourteen clinics.', 'One patient record.'],
      lead:
        'Patient data moved across clinics, vendors and cloud stores — but ownership and access paths were documented in different places.',
      paragraphs: [
        'Access reviews lived in spreadsheets, while identity and cloud posture reported separately. A single over-privileged service account could touch three systems with no shared record of why.',
        'With an annual privacy review approaching, the team needed a clear map of where sensitive data could go — and proof that every risky path had been addressed.'
      ],
      quote:
        '“We couldn’t answer who could reach patient records without three meetings. We needed one shared answer.”'
    },
    approach: {
      titleLines: ['Three moves.', 'Six weeks.'],
      intro:
        'We followed the data first, then tested access against real reach — so every fix mapped back to a patient-data path.',
      steps: [
        {
          index: '01 / MAP',
          icon: 'layers',
          title: 'Follow the record',
          body: 'Traced patient-data flows across clinics, identity providers, vendors and cloud stores into one ownership map.',
          tag: 'WEEK 1–2'
        },
        {
          index: '02 / TEST',
          icon: 'key',
          title: 'Challenge access',
          body: 'Validated over-privileged roles and dormant service accounts against real data reach — not policy documents.',
          tag: 'WEEK 2–3'
        },
        {
          index: '03 / FIX',
          icon: 'shield',
          title: 'Close the gaps',
          body: 'Reduced standing access, rotated exposed credentials and moved 18 high-risk paths into tracked remediation.',
          tag: 'WEEK 3–5'
        },
        {
          index: '04 / ASSURE',
          icon: 'scroll',
          title: 'Evidence for review',
          body: 'Packaged controls, actions and owners into one review-ready trail for privacy and security committees.',
          tag: 'WEEK 5–6'
        }
      ]
    },
    result: {
      titleLines: ['Ready before the review.', 'Calmer after it.'],
      body:
        'The health network entered its privacy review with evidence at hand — and kept the same ownership map as its working record for access decisions.',
      metrics: [
        { kicker: '01 / REVIEW', value: '0', label: 'high-risk gaps at privacy review' },
        { kicker: '02 / ACCESS', value: '18', label: 'risky access paths closed in 3 weeks' },
        { kicker: '03 / EVIDENCE', value: '47%', label: 'faster access reviews' }
      ],
      testimonial: {
        quote:
          'We finally had one answer to “who can reach patient data?” — and the evidence to back it up.',
        name: 'Amara Okafor',
        role: 'Head of Privacy & Compliance',
        monogram: 'AO'
      }
    }
  },
  {
    slug: 'cloud-infrastructure-hardening',
    meta: 'CASE 03 / CLOUD',
    variant: 'cloud',
    titleLines: ['Cloud Infrastructure', 'Hardening'],
    summary:
      'How a fast-growing SaaS company consolidated multi-cloud visibility, removed 31 exposed admin paths and cut alert noise before its enterprise launch.',
    tags: ['SAAS', 'CLOUD SECURITY', 'AUTOMATION', '5-WEEK ENGAGEMENT'],
    visual: {
      label: 'CLOUD / 2026',
      outcomeValue: '31',
      outcomeLabel: 'exposed admin paths removed',
      outcomeChip: 'LAUNCH READY'
    },
    metaStrip: [
      { label: 'INDUSTRY', value: 'SaaS · Multi-cloud platform' },
      { label: 'ENGAGEMENT', value: '5 weeks · Read-only first' },
      { label: 'SERVICES', value: 'Cloud hardening · AI triage · Playbooks' },
      { label: 'OUTCOME', value: '31 exposed admin paths removed' }
    ],
    challenge: {
      titleLines: ['Three clouds.', 'One noisy queue.'],
      lead:
        'The engineering team shipped fast across AWS, Azure and GCP — while alerts piled up in three consoles with no shared priority.',
      paragraphs: [
        'Production workloads used long-lived keys and broad admin roles to keep releases moving. Security saw thousands of signals each week, but couldn’t say which paths actually reached customer data.',
        'With an enterprise launch six weeks away, the team needed to cut noise, close the riskiest paths and keep delivery speed intact.'
      ],
      quote:
        '“We didn’t need another dashboard. We needed to know which three things to fix before launch.”'
    },
    approach: {
      titleLines: ['Three moves.', 'Five weeks.'],
      intro:
        'We focused on the exposure paths that reached customer production data — then left guardrails that didn’t slow releases.',
      steps: [
        {
          index: '01 / SEE',
          icon: 'radar',
          title: 'One cloud graph',
          body: 'Mapped identities, workloads and data stores across three providers into a single reachable-path view.',
          tag: 'WEEK 1–2'
        },
        {
          index: '02 / RANK',
          icon: 'route',
          title: 'Signal, not noise',
          body: 'Merged duplicates and ranked exposure paths by potential impact on customer production data.',
          tag: 'WEEK 2–3'
        },
        {
          index: '03 / HARDEN',
          icon: 'shield',
          title: 'Remove admin paths',
          body: 'Replaced long-lived keys and removed 31 exposed admin routes through guided, reversible playbooks.',
          tag: 'WEEK 3–4'
        },
        {
          index: '04 / RUN',
          icon: 'scroll',
          title: 'Keep delivery moving',
          body: 'Left teams with automated guardrails and an approval-based playbook for every new environment.',
          tag: 'WEEK 4–5'
        }
      ]
    },
    result: {
      titleLines: ['Launch ready.', 'Quieter every day.'],
      body:
        'The platform launched on schedule with a smaller attack surface — and security now reviews a ranked queue instead of three noisy consoles.',
      metrics: [
        { kicker: '01 / HARDENING', value: '31', label: 'exposed admin paths removed' },
        { kicker: '02 / SIGNAL', value: '71%', label: 'fewer duplicate alerts' },
        { kicker: '03 / LAUNCH', value: '0', label: 'critical findings at launch review' }
      ],
      testimonial: {
        quote:
          'Nebula showed us the three paths that mattered — and didn’t slow the release train for a second.',
        name: 'Daniel Brooks',
        role: 'VP Engineering',
        monogram: 'DB'
      }
    }
  }
]

export function getCaseStudy(slug: string) {
  return caseStudies.find((item) => item.slug === slug)
}
