import { caseStudies } from '~/data/cases'
import { insightArticles } from '~/data/insights'
import { services } from '~/data/services'

export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)
  const siteUrl = String(config.public.siteUrl || '').replace(/\/+$/, '')
  const siteName = String(config.public.siteName || 'Corvus')

  const link = (label: string, path: string, description?: string) => {
    const url = `${siteUrl}${path === '/' ? '/' : path}`
    return description ? `- [${label}](${url}): ${description}` : `- [${label}](${url})`
  }

  const lines = [
    `# ${siteName}`,
    '',
    '> Enterprise-grade cybersecurity solutions designed to secure infrastructure, reduce risk, and keep your business moving.',
    '',
    '## Core pages',
    '',
    link('Home', '/', 'Landing page with services, case studies, testimonials, pricing, and FAQ.'),
    link('Nebula', '/nebula', 'Unified exposure visibility, AI-assisted triage, and guided response product page.'),
    link('Services', '/services', 'Penetration testing, security monitoring, incident response, and compliance & governance.'),
    link('Case studies', '/cases', 'Outcomes across banking, healthcare, and cloud environments.'),
    link('Schedule audit', '/schedule-audit', 'Book a 30-minute working session with a security architect.'),
    link('About', '/about', 'Company story, values, and team.'),
    link('Insights', '/insights', 'Field notes, explainers, and practical security guides.'),
    link('Trust center', '/trust', 'Certifications, security practices, subprocessors, and responsible disclosure.'),
    link('Careers', '/careers', 'Open roles and hiring process.'),
    '',
    '## Services',
    '',
    ...services.map((service) =>
      link(service.meta.split(' / ').pop() ?? service.slug, `/services/${service.slug}`, service.summary)
    ),
    '',
    '## Case studies',
    '',
    ...caseStudies.map((study) =>
      link(study.titleLines.join(' '), `/cases/${study.slug}`, study.summary)
    ),
    '',
    '## Insights',
    '',
    ...insightArticles.map((article) =>
      link(article.title, `/insights/${article.slug}`, article.description)
    ),
    '',
    '## Documentation',
    '',
    link('Documentation — Getting started', '/documentation', 'Design system overview, how to use it, how to ship a page and the AI/agent workflow with AGENTS.md and the project skill.'),
    link('Documentation — Foundations', '/documentation/foundations', 'Grid, color tokens, typography, spacing, motion, rules and accessibility QA.'),
    link('Documentation — UI Kit', '/documentation/ui-kit', 'Available UI Kit masters, Nuxt components and page patterns.'),
    '',
    '## Optional',
    '',
    '',
    link('Privacy Policy', '/privacy', 'How personal information submitted through the site is handled.'),
    link('Terms & Conditions', '/terms', 'Terms for using the website and services.'),
    ''
  ]

  setHeader(event, 'content-type', 'text/plain; charset=utf-8')

  return lines.join('\n')
})
