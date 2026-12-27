import { caseStudies } from '~/data/cases'
import { insightArticles } from '~/data/insights'
import { services } from '~/data/services'

const staticPaths = [
  '/',
  '/nebula',
  '/schedule-audit',
  '/services',
  '/cases',
  '/about',
  '/careers',
  '/insights',
  '/trust',
  '/documentation',
  '/documentation/foundations',
  '/documentation/ui-kit',
  '/privacy',
  '/terms'
]

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)
  const siteUrl = String(config.public.siteUrl || '').replace(/\/+$/, '')

  const paths = [
    ...staticPaths,
    ...services.map((service) => `/services/${service.slug}`),
    ...caseStudies.map((study) => `/cases/${study.slug}`),
    ...insightArticles.map((article) => `/insights/${article.slug}`)
  ]

  const urls = [...new Set(paths)]
    .map((path) => {
      const loc = escapeXml(`${siteUrl}${path === '/' ? '/' : path}`)
      return `  <url>\n    <loc>${loc}</loc>\n  </url>`
    })
    .join('\n')

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    '</urlset>',
    ''
  ].join('\n')
})
