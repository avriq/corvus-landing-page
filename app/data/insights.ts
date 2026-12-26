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
