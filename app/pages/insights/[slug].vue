<script setup lang="ts">
import InsightDetailHeroSection from '~/sections/insights/InsightDetailHeroSection.vue'
import InsightArticleBody from '~/sections/insights/InsightArticleBody.vue'
import InsightsCtaSection from '~/sections/insights/InsightsCtaSection.vue'
import { usePageSeo } from '~/composables/usePageSeo'
import { getInsightArticle } from '~/data/insights'

const route = useRoute()
const entry = getInsightArticle(String(route.params.slug))

if (!entry) {
  throw createError({ statusCode: 404, statusMessage: 'Insight not found', fatal: true })
}

const { article, detail, nextArticle } = entry
const title = `${article.title} — Corvus® Insights`

const publishedDate = new Date(`1 ${detail.published} 00:00:00 UTC`)
const datePublished = Number.isNaN(publishedDate.getTime())
  ? undefined
  : publishedDate.toISOString().slice(0, 10)

usePageSeo({
  title,
  description: article.description,
  type: 'article',
  breadcrumbs: [
    { name: 'Insights', path: '/insights' },
    { name: article.title, path: `/insights/${article.slug}` }
  ],
  jsonLd: {
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    articleSection: detail.topics[0],
    keywords: detail.topics.join(', '),
    inLanguage: 'en',
    ...(datePublished ? { datePublished, dateModified: datePublished } : {}),
    author: {
      '@type': 'Person',
      name: detail.author.name,
      jobTitle: detail.author.role
    },
    publisher: { '@type': 'Organization', name: 'Corvus' },
    isPartOf: { '@type': 'Blog', name: 'Corvus Insights' }
  }
})
</script>

<template>
  <div id="top" aria-hidden="true" />
  <InsightDetailHeroSection :article="article" :detail="detail" />
  <InsightArticleBody :article="article" :detail="detail" :next-article="nextArticle" />
  <InsightsCtaSection />
</template>
