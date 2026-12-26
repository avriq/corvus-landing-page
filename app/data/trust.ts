export interface TrustCertification {
  icon: 'badge' | 'shield' | 'lock' | 'scan'
  status: string
  title: string
  body: string
  meta: string
}

export interface TrustPractice {
  index: string
  icon: 'fingerprint' | 'lock' | 'radar' | 'route' | 'gauge' | 'network'
  title: string
  body: string
  tag: string
}

export interface TrustSubprocessor {
  provider: string
  purpose: string
  data: string
  region: string
}

export interface TrustDisclosureStep {
  index: string
  title: string
  body: string
  tag: string
}

export const trustSnapshot = [
  { label: 'SOC 2 Type II', status: 'ACTIVE' },
  { label: 'ISO 27001', status: 'ACTIVE' },
  { label: 'GDPR & DPA', status: 'READY' },
  { label: 'Disclosure program', status: 'OPEN' }
]

export const trustCertifications: TrustCertification[] = [
  {
    icon: 'badge',
    status: 'ACTIVE',
    title: 'SOC 2 Type II',
    body: 'Independent audit of security, availability and confidentiality controls across the Nebula platform.',
    meta: 'AUDIT PERIOD / 2026'
  },
  {
    icon: 'shield',
    status: 'ACTIVE',
    title: 'ISO 27001',
    body: 'Certified information security management system covering product, cloud operations and delivery.',
    meta: 'CERTIFICATE / VALID TO 2027'
  },
  {
    icon: 'lock',
    status: 'READY',
    title: 'GDPR & data processing',
    body: 'In-region processing, signed DPA and a maintained subprocessor register available for review.',
    meta: 'DPA / AVAILABLE'
  },
  {
    icon: 'scan',
    status: 'REPORT AVAILABLE',
    title: 'Penetration testing',
    body: 'Annual independent test plus continuous internal validation across applications, cloud and identity.',
    meta: 'SUMMARY / UNDER NDA'
  }
]

export const trustPractices: TrustPractice[] = [
  {
    index: '01 / IDENTITY',
    icon: 'fingerprint',
    title: 'Identity & access',
    body: 'SSO, SCIM and role-based access with MFA enforced. Least privilege reviewed quarterly.',
    tag: 'SSO · SCIM · RBAC · MFA'
  },
  {
    index: '02 / ENCRYPTION',
    icon: 'lock',
    title: 'Encryption & isolation',
    body: 'TLS 1.2+ in transit, AES-256 at rest and per-tenant isolation with regional processing.',
    tag: 'TLS 1.2+ · AES-256 · REGIONAL'
  },
  {
    index: '03 / RESPONSE',
    icon: 'radar',
    title: 'Monitoring & response',
    body: '24/7 alerting, immutable logs, a written incident plan and annual tabletop exercises.',
    tag: '24/7 · IMMUTABLE LOGS · IR PLAN'
  },
  {
    index: '04 / DEVELOPMENT',
    icon: 'route',
    title: 'Secure development',
    body: 'Code review, SAST and dependency scanning on every release; signed build artifacts.',
    tag: 'REVIEW · SAST · SIGNED BUILDS'
  },
  {
    index: '05 / RESILIENCE',
    icon: 'gauge',
    title: 'Resilience & backup',
    body: 'Encrypted backups, scheduled restore tests and multi-region failover for enterprise deployments.',
    tag: 'BACKUPS · RESTORE TESTS · MULTI-REGION'
  },
  {
    index: '06 / VENDORS',
    icon: 'network',
    title: 'Vendor & supply chain',
    body: 'Security review before onboarding, DPAs in place and continuous monitoring of every subprocessor.',
    tag: 'DUE DILIGENCE · DPA · MONITORED'
  }
]

export const trustSubprocessors: TrustSubprocessor[] = [
  {
    provider: 'Amazon Web Services',
    purpose: 'Cloud hosting & storage',
    data: 'Customer content, telemetry',
    region: 'EU / US'
  },
  {
    provider: 'Cloudflare',
    purpose: 'WAF, CDN & DDoS protection',
    data: 'Network metadata, logs',
    region: 'Global'
  },
  {
    provider: 'Microsoft Azure',
    purpose: 'Identity & SSO (Entra ID)',
    data: 'Account metadata',
    region: 'EU'
  },
  {
    provider: 'Postmark',
    purpose: 'Transactional email',
    data: 'Contact details, message logs',
    region: 'EU / US'
  },
  {
    provider: 'Sentry',
    purpose: 'Error & performance monitoring',
    data: 'Diagnostic metadata',
    region: 'US'
  }
]

export const trustReportDocuments = [
  'SOC 2 Type II report & bridge letter',
  'ISO 27001 certificate',
  'Penetration test executive summary',
  'DPA, security questionnaire & subprocessor list'
]

export const trustReportOptions = [
  'SOC 2 Type II report',
  'ISO 27001 certificate',
  'Penetration test executive summary',
  'Full trust pack'
]

export const trustDisclosureSteps: TrustDisclosureStep[] = [
  {
    index: '01',
    title: 'Submit',
    body: 'Send a clear report with steps to reproduce and potential impact.',
    tag: 'NOW'
  },
  {
    index: '02',
    title: 'Acknowledge',
    body: 'A security engineer confirms receipt and asks any clarifying questions.',
    tag: '2 BUSINESS DAYS'
  },
  {
    index: '03',
    title: 'Triage & fix',
    body: 'We validate, prioritize and keep you updated while we remediate.',
    tag: 'ONGOING'
  },
  {
    index: '04',
    title: 'Credit',
    body: 'We coordinate disclosure timing and credit you publicly if you wish.',
    tag: 'AFTER FIX'
  }
]
