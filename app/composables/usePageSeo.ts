export interface PageBreadcrumb {
  name: string
  path: string
}

export interface PageSeoOptions {
  title: string
  description: string
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
  breadcrumbs?: PageBreadcrumb[]
  type?: string
  path?: string
  image?: string
}

export function faqPageNode(items: { question: string; answer: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer
      }
    }))
  }
}

export function usePageSeo(options: PageSeoOptions) {
  const route = useRoute()
  const runtime = useRuntimeConfig()
  const siteUrl = String(runtime.public.siteUrl || '').replace(/\/+$/, '')
  const siteName = String(runtime.public.siteName || 'Corvus')
  const path = options.path ?? (route.path === '/' ? '/' : route.path.replace(/\/+$/, ''))
  const canonical = `${siteUrl}${path === '/' ? '/' : path}`
  const image = options.image
    ? options.image.startsWith('http')
      ? options.image
      : `${siteUrl}${options.image}`
    : `${siteUrl}/og-image.png`

  const organizationId = `${siteUrl}/#organization`
  const websiteId = `${siteUrl}/#website`

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      '@id': organizationId,
      name: siteName,
      url: `${siteUrl}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/favicon.svg`
      },
      description:
        'Enterprise-grade cybersecurity solutions designed to secure infrastructure, reduce risk, and keep your business moving.'
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: `${siteUrl}/`,
      name: siteName,
      publisher: { '@id': organizationId },
      inLanguage: 'en'
    }
  ]

  const breadcrumbs = options.breadcrumbs
    ? options.breadcrumbs[0]?.path === '/'
      ? options.breadcrumbs
      : [{ name: 'Home', path: '/' }, ...options.breadcrumbs]
    : []

  if (breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${canonical}#breadcrumb`,
      itemListElement: breadcrumbs.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: `${siteUrl}${item.path === '/' ? '/' : item.path}`
      }))
    })
  }

  const pageNodes = options.jsonLd
    ? Array.isArray(options.jsonLd)
      ? options.jsonLd
      : [options.jsonLd]
    : []
  graph.push(...pageNodes)

  useHead({
    title: options.title,
    meta: [
      { name: 'description', content: options.description },
      { property: 'og:type', content: options.type ?? 'website' },
      { property: 'og:title', content: options.title },
      { property: 'og:description', content: options.description },
      { property: 'og:url', content: canonical },
      { property: 'og:site_name', content: siteName },
      { property: 'og:locale', content: 'en_US' },
      { property: 'og:image', content: image },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: options.title },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: options.title },
      { name: 'twitter:description', content: options.description },
      { name: 'twitter:image', content: image },
      { name: 'robots', content: 'index, follow, max-image-preview:large' }
    ],
    link: [{ rel: 'canonical', href: canonical }],
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': graph
        })
      }
    ]
  })
}
