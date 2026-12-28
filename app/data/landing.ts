export interface NavLink {
  label: string
  href: string
}

export interface Stat {
  value: string
  description: string
}

export interface CaseStudy {
  slug: string
  variant: 'finance' | 'health' | 'cloud'
  meta: string
  title: string
  description: string
}

export interface HeroCase {
  kicker: string
  title: string
  result: string
  meta: string
  cta: string
  href: string
}

export interface Service {
  index: string
  slug: string
  title: string
  description: string
}

export interface Capability {
  index: string
  slug: string
  title: string
  description: string
  icon: 'scan' | 'activity' | 'shield' | 'key'
}

export interface Testimonial {
  quote: string
  name: string
  role: string
  monogram: string
}

export interface Metric {
  value: string
  label: string
}

export interface ProcessStep {
  index: string
  title: string
  description: string
  icon: 'fingerprint' | 'layers' | 'lock' | 'radar'
}

export interface TeamMember {
  name: string
  role: string
  initials: string
  background: string
  coat: string
  skin: string
  hair: string
  longHair?: boolean
  hood?: boolean
  cap?: boolean
}

export interface Plan {
  id: string
  name: string
  priceAnnual: string
  priceMonthly: string
  description: string
  features: string[]
  featured?: boolean
}

export interface Insight {
  slug: string
  variant: 'house' | 'vortex' | 'flower'
  tag: string
  title: string
  description: string
}

export interface Faq {
  question: string
  answer: string
}

export const navLinks: NavLink[] = [
  { label: 'About', href: '/about' },
  { label: 'Cases', href: '/cases' },
  { label: 'Product', href: '/nebula' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/schedule-audit' }
]

export const stats: Stat[] = [
  {
    value: '$78M',
    description: 'Potential losses prevented through proactive threat detection and incident response.'
  },
  {
    value: '18,400',
    description: 'Protected endpoints across enterprise environments.'
  },
  {
    value: '99.98%',
    description: 'Threat detection accuracy across monitored environments.'
  }
]

export const cases: CaseStudy[] = [
  {
    slug: 'global-banking-infrastructure-security',
    variant: 'finance',
    meta: 'CASE 01 / FINANCE',
    title: 'Global Banking Infrastructure Security',
    description: 'Protecting financial institutions from cyber threats.'
  },
  {
    slug: 'healthcare-data-compliance',
    variant: 'health',
    meta: 'CASE 02 / HEALTHCARE',
    title: 'Healthcare Data Compliance',
    description: 'Ensuring patient data protection and regulatory readiness.'
  },
  {
    slug: 'cloud-infrastructure-hardening',
    variant: 'cloud',
    meta: 'CASE 03 / CLOUD',
    title: 'Cloud Infrastructure Hardening',
    description: 'Securing cloud platforms for enterprise operations.'
  }
]

export const heroCase: HeroCase = {
  kicker: 'FEATURED CASE STUDY / FINANCE',
  title: 'Audit-ready global bank in 8 weeks',
  result: '0 critical findings · 23 exposures closed',
  meta: 'FINANCE / 2026',
  cta: 'Read case study',
  href: '/cases/global-banking-infrastructure-security'
}

export const services: Service[] = [
  {
    index: '01 / CLOUD',
    slug: 'penetration-testing',
    title: 'Building and Optimizing Cloud Security',
    description: 'Secure AWS, Azure, and hybrid environments.'
  },
  {
    index: '02 / SOC',
    slug: 'security-monitoring',
    title: 'Managed Security Operations Center (SOC)',
    description: '24/7 monitoring, threat detection, and incident response.'
  },
  {
    index: '03 / THREAT',
    slug: 'incident-response',
    title: 'Finding and Eliminating Threat Intelligence',
    description: 'Actionable insights on emerging risks and adversary activity.'
  }
]

export const capabilities: Capability[] = [
  {
    index: '01',
    slug: 'penetration-testing',
    title: 'Penetration Testing',
    description: 'Identify vulnerabilities before attackers do.',
    icon: 'scan'
  },
  {
    index: '02',
    slug: 'security-monitoring',
    title: 'Security Monitoring',
    description: 'Continuous visibility across networks and infrastructure.',
    icon: 'activity'
  },
  {
    index: '03',
    slug: 'incident-response',
    title: 'Incident Response',
    description: 'Rapid containment and recovery from cyber events.',
    icon: 'shield'
  },
  {
    index: '04',
    slug: 'compliance-governance',
    title: 'Compliance & Governance',
    description: 'Navigate complex regulatory requirements with confidence.',
    icon: 'key'
  }
]

export const testimonials: Testimonial[] = [
  {
    quote:
      'Their security team became an extension of ours. The visibility and protection they delivered transformed our security operations.',
    name: 'David Morgan',
    role: 'Chief Technology Officer',
    monogram: 'DM'
  },
  {
    quote:
      'The penetration testing engagement uncovered critical issues our internal team had missed before they could become incidents.',
    name: 'Sarah Mitchell',
    role: 'Head of Infrastructure',
    monogram: 'SM'
  },
  {
    quote:
      'Their incident response team helped us contain and recover from a ransomware event with minimal disruption.',
    name: 'Marcus Reed',
    role: 'Chief Information Security Officer',
    monogram: 'MR'
  }
]

export const metrics: Metric[] = [
  { value: '3.2M+', label: 'Endpoints actively monitored' },
  { value: '99.97%', label: 'Anomalies automatically detected' },
  { value: '$120M', label: 'Potential risk mitigated for clients' },
  { value: '56+', label: 'Enterprise deployments successfully' }
]

export const processSteps: ProcessStep[] = [
  {
    index: '01',
    title: 'Security Assessment',
    description: 'Evaluate infrastructure, identify vulnerabilities, and establish security priorities.',
    icon: 'fingerprint'
  },
  {
    index: '02',
    title: 'Security Architecture',
    description: 'Design scalable protection strategies aligned with business objectives.',
    icon: 'layers'
  },
  {
    index: '03',
    title: 'Implementation & Hardening',
    description: 'Deploy controls, secure systems, and reduce attack surfaces.',
    icon: 'lock'
  },
  {
    index: '04',
    title: 'Continuous Monitoring',
    description: 'Maintain ongoing visibility and rapid response capabilities.',
    icon: 'radar'
  }
]

export const team: TeamMember[] = [
  {
    name: 'James Carter',
    role: 'Director of Security Operations',
    initials: 'JC',
    background:
      'radial-gradient(120% 95% at 20% 16%, #EADCC9 0%, #D9C8B4 44%, #B79D82 100%)',
    coat: '#ECE4D8',
    skin: '#6D4B36',
    hair: '#1B1512'
  },
  {
    name: 'Emma Richardson',
    role: 'Lead Threat Analyst',
    initials: 'ER',
    background:
      'radial-gradient(120% 95% at 20% 16%, #E1DACB 0%, #CFC7B7 46%, #A69B88 100%)',
    coat: '#E4DCCD',
    skin: '#8B6148',
    hair: '#241813',
    longHair: true
  },
  {
    name: 'Daniel Brooks',
    role: 'Cloud Security Architect',
    initials: 'DB',
    background:
      'radial-gradient(120% 95% at 20% 16%, #F1F1F0 0%, #D6D6D4 46%, #A9A9A6 100%)',
    coat: '#1D1D1F',
    skin: '#4D382C',
    hair: '#100D0C',
    hood: true
  },
  {
    name: 'Jake Turner',
    role: 'Compliance & Risk Lead',
    initials: 'JT',
    background:
      'radial-gradient(120% 95% at 20% 16%, #3F5D96 0%, #253B68 48%, #17284A 100%)',
    coat: '#1D3768',
    skin: '#6B4630',
    hair: '#14100D',
    hood: true,
    cap: true
  }
]

export const plans: Plan[] = [
  {
    id: 'essential',
    name: 'Essential',
    priceAnnual: '$950',
    priceMonthly: '$1,188',
    description: 'For growing businesses seeking foundational protection.',
    features: ['Security Monitoring', 'Monthly Reports', 'Vulnerability Scanning', 'Email Support']
  },
  {
    id: 'essential-plus',
    name: 'Essential Plus',
    priceAnnual: '$2,500',
    priceMonthly: '$3,125',
    description: 'For scaling organizations requiring proactive defense.',
    features: ['Everything in Essential', 'Penetration Testing', 'Threat Intelligence', 'Priority Support']
  },
  {
    id: 'pro',
    name: 'Pro',
    priceAnnual: '$5,000',
    priceMonthly: '$6,250',
    description: 'For organizations that need continuous, managed defense.',
    features: [
      'Managed SOC',
      'Incident Response Retainer',
      'Compliance Support',
      'Dedicated Security Lead'
    ],
    featured: true
  },
  {
    id: 'enterprise',
    name: 'On the Go',
    priceAnnual: 'Custom Plan',
    priceMonthly: 'Custom Plan',
    description: 'Tailored security programs for enterprise organizations.',
    features: [
      'Multi-region Coverage',
      'Dedicated Team',
      'Regulatory Framework Support',
      'Executive Security Reviews'
    ]
  }
]

export const insights: Insight[] = [
  {
    slug: 'ransomware-resilience-2024',
    variant: 'house',
    tag: 'FIELD GUIDE / 01',
    title: 'Ransomware Resilience 2024',
    description: 'Strategies to safeguard businesses from ransomware threats.'
  },
  {
    slug: 'zero-trust-security-explained',
    variant: 'vortex',
    tag: 'EXPLAINER / 02',
    title: 'Zero Trust Security Explained',
    description: 'Understanding Zero Trust for modern organizations.'
  },
  {
    slug: 'cloud-security-fundamentals',
    variant: 'flower',
    tag: 'FUNDAMENTALS / 03',
    title: 'Cloud Security Fundamentals',
    description: 'How to protect cloud infrastructure effectively.'
  }
]

export const faqs: Faq[] = [
  {
    question: 'How quickly can you respond to a security incident?',
    answer:
      'Our response teams are available 24/7 and can begin containment procedures immediately after escalation.'
  },
  {
    question: 'Do you provide penetration testing?',
    answer:
      'Yes. Our engagements combine manual testing, adversary simulation, and prioritized remediation guidance across your applications and infrastructure.'
  },
  {
    question: 'Can you help with compliance requirements?',
    answer:
      'Yes. We map your obligations to controls, prepare evidence, and help you maintain readiness for audits such as SOC 2, ISO 27001, and industry-specific frameworks.'
  },
  {
    question: 'Do you offer managed security services?',
    answer:
      'Yes. Our managed SOC provides 24/7 monitoring, threat detection, and response, with a dedicated security lead and transparent reporting.'
  },
  {
    question: 'Can you secure cloud environments?',
    answer:
      'Yes. We secure AWS, Azure, and hybrid environments with identity hardening, network segmentation, continuous configuration review, and cloud-native monitoring.'
  },
  {
    question: 'How do you measure security effectiveness?',
    answer:
      'We track detection coverage, mean time to detect and respond, control effectiveness, and remediation velocity — then review those measures with your team every month.'
  }
]

export const companyLinks: NavLink[] = [
  { label: 'About us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Cases', href: '/cases' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact us', href: '/schedule-audit' }
]

export const legalLinks: NavLink[] = [
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Responsible Disclosure', href: '/trust#disclosure' },
  { label: 'Trust Center', href: '/trust' }
]

export const socialLinks: NavLink[] = [
  { label: 'X', href: '#' },
  { label: 'YouTube', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Phone', href: '#' }
]
