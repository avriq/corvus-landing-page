export interface ServiceSurface {
  index: string
  icon: 'scan' | 'cloud' | 'network' | 'message'
  title: string
  body: string
  tag: string
}

export interface ServicePhase {
  index: string
  title: string
  body: string
  tag: string
}

export interface ServiceFinding {
  meta: string
  score: string
  title: string
  body: string
  path: string[]
  owner: string
  status: string
}

export interface ServiceFaq {
  question: string
  answer: string
}

export interface ServiceDetail {
  slug: string
  meta: string
  titleLines: [string, string]
  summary: string
  tags: string[]
  engagement: {
    label: string
    duration: string
    title: string
    points: string[]
    stats: { value: string; label: string }[]
  }
  surfaces: {
    titleLines: [string, string]
    intro: string
    items: ServiceSurface[]
  }
  engagementSection: {
    titleLines: [string, string]
    body: string
    note: string
    phases: ServicePhase[]
  }
  deliverables: {
    titleLines: [string, string]
    body: string
    checklist: string[]
    link: { label: string; href: string }
    finding: ServiceFinding
  }
  faq: {
    titleLines: [string, string]
    body: string
    items: ServiceFaq[]
  }
  cta: {
    eyebrow: string
    titleLines: [string, string]
    body: string
    secondary: { label: string; href: string }
    proof: string
  }
}

export const services: ServiceDetail[] = [
  {
    slug: 'penetration-testing',
    meta: 'SERVICES / PENETRATION TESTING',
    titleLines: ['Think like the attacker.', 'Fix like an owner.'],
    summary:
      'Adversary-led penetration testing across applications, cloud and identity — ranked by the paths that can reach what matters most, with evidence your engineers can act on.',
    tags: ['APPLICATIONS', 'CLOUD & IDENTITY', 'API & NETWORK', '4–6 WEEKS'],
    engagement: {
      label: 'TYPICAL ENGAGEMENT',
      duration: '04–06 WEEKS',
      title: 'From first signal to validated path.',
      points: [
        'Read-only recon and scoped threat model first',
        'Manual testing across apps, cloud and identity',
        'Executive summary + engineer-ready findings'
      ],
      stats: [
        { value: '3–5', label: 'critical paths typically validated' },
        { value: '1', label: 'retest included after fixes' }
      ]
    },
    surfaces: {
      titleLines: ['Four surfaces.', 'One attack story.'],
      intro:
        'Attackers don’t respect team boundaries. We trace how a small gap in one layer becomes a path through another.',
      items: [
        {
          index: '01 / APPS',
          icon: 'scan',
          title: 'Applications & APIs',
          body: 'Web, mobile and API surfaces tested for auth bypass, logic flaws and injection paths.',
          tag: 'OWASP · API · MOBILE'
        },
        {
          index: '02 / CLOUD',
          icon: 'cloud',
          title: 'Cloud & identity',
          body: 'AWS, Azure and Entra ID permissions, trust edges and reachable data stores.',
          tag: 'AWS · AZURE · ENTRA ID'
        },
        {
          index: '03 / NETWORK',
          icon: 'network',
          title: 'Network & edge',
          body: 'Segmentation, internet-facing services, VPN and lateral movement inside the estate.',
          tag: 'EXTERNAL · INTERNAL · EDGE'
        },
        {
          index: '04 / PEOPLE',
          icon: 'message',
          title: 'People & process',
          body: 'Phishing, vishing and workflow abuse where a convincing story beats a software bug.',
          tag: 'SOCIAL · WORKFLOWS · PROCESS'
        }
      ]
    },
    engagementSection: {
      titleLines: ['A controlled attack.', 'Not a checklist.'],
      body:
        'Every test starts with your business context. We agree the crown jewels, the threats that matter and the rules of engagement before any payload is sent.',
      note: 'Rules of engagement agreed before any payload is sent.',
      phases: [
        {
          index: '01',
          title: 'Scope & threat model',
          body: 'We agree the crown jewels, rules of engagement and the adversary profile that fits your business.',
          tag: 'WEEK 1'
        },
        {
          index: '02',
          title: 'Map the reachable estate',
          body: 'Read-only discovery validates external attack surface, identities and silent trust paths across the stack.',
          tag: 'WEEK 1–2'
        },
        {
          index: '03',
          title: 'Chain the paths',
          body: 'Manual testing and adversary simulation validate whether a finding can actually reach production data.',
          tag: 'WEEK 2–4'
        },
        {
          index: '04',
          title: 'Report, fix, retest',
          body: 'Findings arrive with evidence, business impact and owners — then we retest the fixes that matter.',
          tag: 'WEEK 5–6'
        }
      ]
    },
    deliverables: {
      titleLines: ['A report your engineers', 'actually use.'],
      body:
        'Every finding is written twice: once for the board, once for the person who has to fix it. Both point to the same evidence.',
      checklist: [
        'Executive brief tied to business impact',
        'Reproducible findings with requests, evidence and owners',
        'Prioritized 30-day remediation plan + retest'
      ],
      link: {
        label: 'See how this worked for a tier-one bank',
        href: '/cases/global-banking-infrastructure-security'
      },
      finding: {
        meta: 'FINDING 03 / CRITICAL',
        score: '9.1',
        title: 'Leaked CI token reaches prod data',
        body: 'A build log exposed a deploy token with write access to the production bucket.',
        path: ['Public repo → build log → deploy token', 'Deploy token → prod role → customer export'],
        owner: 'Owner: Platform · Retest passed',
        status: 'RETESTED'
      }
    },
    faq: {
      titleLines: ['Questions before', 'the first test.'],
      body: 'Scope, safety and what you’ll receive — answered up front.',
      items: [
        {
          question: 'How long does a penetration test take?',
          answer:
            'Most engagements run four to six weeks from scope to report. Smaller application tests can finish in two weeks.'
        },
        {
          question: 'Will testing disrupt production?',
          answer:
            'We agree rules of engagement first and default to non-destructive testing. High-impact checks happen in staging or in a window you approve.'
        },
        {
          question: 'What do we receive at the end?',
          answer:
            'An executive brief, evidence-backed findings with reproduction steps, a prioritized remediation plan and a retest of fixed critical paths.'
        },
        {
          question: 'Do you retest the fixes?',
          answer:
            'Yes. One retest window is included for every critical and high finding so your report reflects the current state.'
        },
        {
          question: 'Can you test cloud and identity together?',
          answer:
            'Yes. In fact that’s where chained paths hide. We trace permissions, trust edges and reachable data across cloud, identity and endpoint.'
        }
      ]
    },
    cta: {
      eyebrow: 'START WITH A CONTROLLED TEST',
      titleLines: ['Put your exposure to the test.', 'Before someone else does.'],
      body:
        'Start with a 30-minute scoping call. We’ll map the surfaces that matter and leave you with a test plan either way.',
      secondary: { label: 'See the banking case', href: '/cases/global-banking-infrastructure-security' },
      proof: 'Read-only recon first · No production disruption'
    }
  },
  {
    slug: 'security-monitoring',
    meta: 'SERVICES / SECURITY MONITORING',
    titleLines: ['See the signal.', 'Before it becomes noise.'],
    summary:
      'Nebula-powered security monitoring that correlates cloud, identity, endpoint and application telemetry into a ranked, explainable queue.',
    tags: ['24/7 MONITORING', 'AI TRIAGE', 'GUIDED RESPONSE', 'CONTINUOUS'],
    engagement: {
      label: 'TYPICAL ONBOARDING',
      duration: '15 MIN SETUP',
      title: 'From raw telemetry to ranked action.',
      points: [
        'Read-only cloud and identity connectors first',
        'AI-assisted triage with evidence and owners',
        'Guided response across EDR, IAM and ticketing'
      ],
      stats: [
        { value: '3.2M+', label: 'assets and identities correlated' },
        { value: '68%', label: 'fewer duplicate alerts' }
      ]
    },
    surfaces: {
      titleLines: ['Four signals.', 'One ranked queue.'],
      intro:
        'Most alerts fail before an analyst opens them. We connect the telemetry that turns isolated events into a clear story.',
      items: [
        {
          index: '01 / CLOUD',
          icon: 'cloud',
          title: 'Cloud & identity',
          body: 'AWS, Azure, GCP and Entra ID activity, permissions and configuration drift.',
          tag: 'CLOUD · IDENTITY'
        },
        {
          index: '02 / ENDPOINT',
          icon: 'network',
          title: 'Endpoint & network',
          body: 'EDR, firewall, VPN and DNS telemetry correlated across the estate.',
          tag: 'EDR · FIREWALL · DNS'
        },
        {
          index: '03 / APPS',
          icon: 'scan',
          title: 'Applications & SaaS',
          body: 'API gateways, SaaS admin logs and business-critical workflows.',
          tag: 'API · SAAS · WORKFLOWS'
        },
        {
          index: '04 / CONTEXT',
          icon: 'message',
          title: 'Business context',
          body: 'Asset criticality, ownership and compliance scope mapped to every alert.',
          tag: 'OWNERS · CRITICALITY · SCOPE'
        }
      ]
    },
    engagementSection: {
      titleLines: ['Tune the noise.', 'Run the signal.'],
      body:
        'We start read-only, tune alongside your analysts and only add automation where judgment is not lost.',
      note: 'Starts read-only — no endpoint agent required.',
      phases: [
        {
          index: '01',
          title: 'Scope & connect',
          body: 'We map your cloud, identity, endpoint and ticketing stack, then connect read-only sources.',
          tag: 'WEEK 1'
        },
        {
          index: '02',
          title: 'Triage & tune',
          body: 'Nebula merges duplicates, scores exposure paths and learns from your analysts’ decisions.',
          tag: 'WEEK 2–3'
        },
        {
          index: '03',
          title: 'Respond & contain',
          body: 'Playbooks route the next best action to the right owner across EDR, IAM and tickets.',
          tag: 'ONGOING'
        },
        {
          index: '04',
          title: 'Review & improve',
          body: 'Monthly evidence reviews show coverage, response times and the noise removed.',
          tag: 'MONTHLY'
        }
      ]
    },
    deliverables: {
      titleLines: ['A queue your analysts', 'actually trust.'],
      body:
        'Every alert arrives with evidence, context and a recommended next step — not another dashboard to babysit.',
      checklist: [
        'Noise reduction with measurable evidence',
        'Owners and service context attached to every alert',
        'Guided playbooks your team can run'
      ],
      link: { label: 'See the Nebula platform', href: '/nebula' },
      finding: {
        meta: 'ALERT 18 / HIGH',
        score: '8.4',
        title: 'Cross-account role assumed from unknown IP',
        body: 'A production role was assumed from a region you never deploy in.',
        path: ['Unknown IP → assumed role → prod secrets', 'Role session → customer data store'],
        owner: 'Owner: Cloud Platform · Auto-triage merged 14 duplicates',
        status: 'CONTAINED'
      }
    },
    faq: {
      titleLines: ['Questions before', 'you connect.'],
      body: 'Coverage, privacy and how monitoring works — answered up front.',
      items: [
        {
          question: 'Do we need endpoint agents?',
          answer:
            'No. Monitoring starts with read-only cloud, identity and SaaS connectors. Endpoint telemetry is optional and added only where you want it.'
        },
        {
          question: 'How fast can monitoring go live?',
          answer:
            'A first read-only connection takes under 15 minutes. Most teams reach a useful exposure map on day one and broaden coverage over the first week.'
        },
        {
          question: 'Who investigates alerts?',
          answer:
            'Your analysts stay in control with ranked, evidence-backed alerts and guided next steps. Our team can also run a fully managed 24/7 watch.'
        },
        {
          question: 'What happens to our data?',
          answer:
            'Data is processed in-region, encrypted in transit and at rest, and never used to train shared models. Retention is policy-controlled.'
        },
        {
          question: 'Can we start with visibility only?',
          answer:
            'Yes. Start read-only with exposure mapping, add AI triage when ready, then enable guided response with your approval gates.'
        }
      ]
    },
    cta: {
      eyebrow: 'START WITH VISIBILITY',
      titleLines: ['See what’s really happening', 'across your estate.'],
      body:
        'Start with a 30-day exposure assessment. We’ll connect read-only, rank what matters and leave you with a plan either way.',
      secondary: { label: 'Explore Nebula', href: '/nebula' },
      proof: 'Read-only first · No endpoint agent'
    }
  },
  {
    slug: 'incident-response',
    meta: 'SERVICES / INCIDENT RESPONSE',
    titleLines: ['When minutes matter.', 'Move as one team.'],
    summary:
      'A 24/7 incident response retainer that brings containment, forensics and recovery into one guided playbook — with evidence at every step.',
    tags: ['24/7 RETAINER', 'CONTAINMENT', 'FORENSICS', 'RECOVERY'],
    engagement: {
      label: 'TYPICAL RETAINER',
      duration: '24/7 · 15-MIN RESPONSE',
      title: 'From first call to contained.',
      points: [
        'On-call responder engaged within 15 minutes',
        'Containment, forensics and recovery in one playbook',
        'Board-ready timeline and root-cause report'
      ],
      stats: [
        { value: '15 min', label: 'response target, around the clock' },
        { value: '24/7', label: 'coverage for your team' }
      ]
    },
    surfaces: {
      titleLines: ['One incident.', 'One clear timeline.'],
      intro:
        'When an incident is live, scattered screenshots and chat threads cost time. We keep scope, evidence and action in one place.',
      items: [
        {
          index: '01 / TRIAGE',
          icon: 'scan',
          title: 'Triage & scope',
          body: 'Confirm what is affected, what is still exposed and who needs to act right now.',
          tag: 'CONTAINMENT FIRST'
        },
        {
          index: '02 / EVIDENCE',
          icon: 'cloud',
          title: 'Preserve evidence',
          body: 'Collect logs, identities and host state in a defensible, reviewable chain.',
          tag: 'FORENSICS'
        },
        {
          index: '03 / RECOVER',
          icon: 'network',
          title: 'Eradicate & recover',
          body: 'Remove persistence, rotate credentials and bring services back under control.',
          tag: 'RESTORE WITH CONFIDENCE'
        },
        {
          index: '04 / REVIEW',
          icon: 'message',
          title: 'Learn & harden',
          body: 'Turn root cause into owned fixes, detections and a board-ready after-action report.',
          tag: 'NO BLAME · REAL FIXES'
        }
      ]
    },
    engagementSection: {
      titleLines: ['Calm when it counts.', 'Clear when it matters.'],
      body:
        'Our responders work inside your governance and alongside your team. Every decision is logged, explained and reversible where it can be.',
      note: 'One incident commander. One shared timeline.',
      phases: [
        {
          index: '01',
          title: 'Activate & contain',
          body: 'On-call responder joins within 15 minutes, confirms scope and isolates the blast radius.',
          tag: '0–1 HOUR'
        },
        {
          index: '02',
          title: 'Investigate & preserve',
          body: 'We retain evidence, trace the initial access path and agree investigation priorities.',
          tag: 'DAY 1–3'
        },
        {
          index: '03',
          title: 'Eradicate & recover',
          body: 'Persistence is removed, credentials rotated and services restored with verified controls.',
          tag: 'DAY 3–7'
        },
        {
          index: '04',
          title: 'Review & harden',
          body: 'Root cause, timeline and owned fixes land in a report your board and engineers can use.',
          tag: 'WEEK 2'
        }
      ]
    },
    deliverables: {
      titleLines: ['A timeline you can', 'defend. A path back.'],
      body:
        'Every incident produces two things: evidence for the board and fixes your engineers can ship. We do not leave until both exist.',
      checklist: [
        'Single incident timeline with decisions and owners',
        'Root cause, evidence and containment actions',
        'Prioritized hardening plan with verification steps'
      ],
      link: { label: 'See how we stopped a ransomware event', href: '/cases/global-banking-infrastructure-security' },
      finding: {
        meta: 'INCIDENT / CONTAINMENT',
        score: 'P1',
        title: 'Unauthorized admin session contains persistence',
        body: 'A stolen session token was used to create a backdoor admin role.',
        path: ['Phished session → admin role → persistence', 'Containment → token revoke → role removed'],
        owner: 'Owner: IR Lead · Recovery verified in 6h 12m',
        status: 'CONTAINED'
      }
    },
    faq: {
      titleLines: ['Questions before', 'the worst day.'],
      body: 'Response times, authority and evidence — answered before you need us.',
      items: [
        {
          question: 'How quickly do you respond?',
          answer:
            'Our target response is 15 minutes for a confirmed P1 incident, 24/7. Retainer activation is one call to the incident line.'
        },
        {
          question: 'What authority do you have during an incident?',
          answer:
            'You decide. We propose containment actions with risk and impact, then execute only what your incident lead approves.'
        },
        {
          question: 'Do you work with our forensics or legal team?',
          answer:
            'Yes. We preserve evidence for external counsel and work alongside your forensics providers, insurers and communications teams.'
        },
        {
          question: 'What do we receive after containment?',
          answer:
            'A board-ready incident report, a technical timeline with evidence, root cause and a prioritized hardening plan with owners.'
        },
        {
          question: 'Can you help before an incident happens?',
          answer:
            'Yes. Most retainers include tabletop exercises, detection tuning and a rehearsed response plan before anything goes wrong.'
        }
      ]
    },
    cta: {
      eyebrow: 'DO NOT WAIT FOR THE FIRST CALL',
      titleLines: ['Be ready before', 'you need to respond.'],
      body:
        'Start with a 30-minute response readiness review. We’ll map your gaps and leave you with a practical retainer plan either way.',
      secondary: { label: 'See the Nebula platform', href: '/nebula' },
      proof: '24/7 coverage · 15-minute response target'
    }
  },
  {
    slug: 'compliance-governance',
    meta: 'SERVICES / COMPLIANCE & GOVERNANCE',
    titleLines: ['Turn controls into', 'continuous evidence.'],
    summary:
      'Compliance mapping, control testing and audit-ready evidence for SOC 2, ISO 27001 and sector frameworks — without the last-minute scramble.',
    tags: ['SOC 2', 'ISO 27001', 'CONTROL TESTING', 'AUDIT EVIDENCE'],
    engagement: {
      label: 'TYPICAL ENGAGEMENT',
      duration: '6–10 WEEKS',
      title: 'From control gaps to audit-ready.',
      points: [
        'Framework mapping tied to real systems and owners',
        'Control testing with evidence, not screenshots',
        'One living evidence trail for every review'
      ],
      stats: [
        { value: '0', label: 'high-risk gaps at review' },
        { value: '1', label: 'living evidence trail' }
      ]
    },
    surfaces: {
      titleLines: ['Four layers.', 'One defensible story.'],
      intro:
        'Auditors do not want more documents. They want to see that controls exist, are tested and have evidence behind them.',
      items: [
        {
          index: '01 / SCOPE',
          icon: 'scan',
          title: 'Scope & mapping',
          body: 'Map frameworks to systems, data, vendors and accountable owners.',
          tag: 'SOC 2 · ISO 27001 · SECTOR'
        },
        {
          index: '02 / CONTROLS',
          icon: 'cloud',
          title: 'Control design',
          body: 'Turn abstract requirements into concrete, measurable technical and process controls.',
          tag: 'POLICY ↔ CONFIGURATION'
        },
        {
          index: '03 / EVIDENCE',
          icon: 'network',
          title: 'Evidence trail',
          body: 'Automate collection from cloud, identity and ticketing into one reviewable record.',
          tag: 'CONTINUOUS · TIMESTAMPED'
        },
        {
          index: '04 / REVIEW',
          icon: 'message',
          title: 'Readiness review',
          body: 'Test controls with auditor-style sampling before the auditor does.',
          tag: 'GAPS → OWNED FIXES'
        }
      ]
    },
    engagementSection: {
      titleLines: ['Ready before the review.', 'Confident after it.'],
      body:
        'We work from the framework your business actually needs, then keep evidence current so the next review starts from a strong baseline.',
      note: 'Evidence collected read-only and kept in-region.',
      phases: [
        {
          index: '01',
          title: 'Map & prioritize',
          body: 'We map obligations to controls, systems and owners, then rank gaps by audit impact.',
          tag: 'WEEK 1–2'
        },
        {
          index: '02',
          title: 'Close the gaps',
          body: 'Controls are implemented with owners, deadlines and verification criteria.',
          tag: 'WEEK 2–6'
        },
        {
          index: '03',
          title: 'Prove with evidence',
          body: 'Automated and manual evidence is collected into one review-ready trail.',
          tag: 'WEEK 4–8'
        },
        {
          index: '04',
          title: 'Review & maintain',
          body: 'We run readiness testing and leave a cadence your team can keep between audits.',
          tag: 'WEEK 6–10'
        }
      ]
    },
    deliverables: {
      titleLines: ['An audit folder your team', 'already understands.'],
      body:
        'Every control has an owner, a test and a current piece of evidence. When the auditor asks, the answer is already there.',
      checklist: [
        'Framework crosswalk with clear control owners',
        'Control test results with evidence references',
        'Remediation plan and ongoing evidence calendar'
      ],
      link: { label: 'See how a health network prepared for review', href: '/cases/healthcare-data-compliance' },
      finding: {
        meta: 'CONTROL / SOC 2 CC6.1',
        score: 'PASS',
        title: 'Production access is reviewed quarterly',
        body: 'All privileged production roles have an owner and current review evidence.',
        path: ['Entra ID → prod roles → review log', 'Reviewer sign-off → evidence vault'],
        owner: 'Owner: IAM Lead · Evidence updated 2 days ago',
        status: 'EVIDENCE LIVE'
      }
    },
    faq: {
      titleLines: ['Questions before', 'the audit starts.'],
      body: 'Frameworks, evidence and who owns what — answered up front.',
      items: [
        {
          question: 'Which frameworks do you support?',
          answer:
            'SOC 2, ISO 27001 and sector-specific requirements such as HIPAA or PCI DSS. We map the controls you already have and close the gaps that matter.'
        },
        {
          question: 'Is this a documentation exercise?',
          answer:
            'No. We test controls against real systems and collect evidence from cloud, identity and ticketing — not copy-pasted screenshots.'
        },
        {
          question: 'Who owns the controls after the engagement?',
          answer:
            'Your team does, with a clear owner for every control and a cadence for evidence collection, review and exceptions.'
        },
        {
          question: 'Can you work with our existing auditor?',
          answer:
            'Yes. We prepare evidence in a structure auditors recognize and can join walkthroughs so questions are answered once.'
        },
        {
          question: 'How long until we are audit-ready?',
          answer:
            'Most engagements take six to ten weeks depending on scope and existing controls. Readiness is measured by tested controls, not a slide deck.'
        }
      ]
    },
    cta: {
      eyebrow: 'START WITH A GAP REVIEW',
      titleLines: ['Make the next audit', 'your easiest one yet.'],
      body:
        'Start with a 30-minute readiness review. We’ll map the framework that fits and leave you with a practical plan either way.',
      secondary: { label: 'See the healthcare case', href: '/cases/healthcare-data-compliance' },
      proof: 'Read-only evidence first · One living trail'
    }
  }
]

export function getService(slug: string) {
  return services.find((service) => service.slug === slug)
}
