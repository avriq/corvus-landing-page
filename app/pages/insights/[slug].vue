<script setup lang="ts">
import InsightDetailHeroSection from '~/sections/insights/InsightDetailHeroSection.vue'
import InsightArticleBody from '~/sections/insights/InsightArticleBody.vue'
import InsightsCtaSection from '~/sections/insights/InsightsCtaSection.vue'
import { getInsightArticle } from '~/data/insights'

const route = useRoute()
const entry = getInsightArticle(String(route.params.slug))

if (!entry) {
  throw createError({ statusCode: 404, statusMessage: 'Insight not found', fatal: true })
}

const { article, detail, nextArticle } = entry
const title = `${article.title} — Corvus® Insights`

useHead({
  title,
  meta: [
    { name: 'description', content: article.description },
    { property: 'og:type', content: 'article' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: article.description },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: article.description }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.description,
        articleSection: detail.topics[0],
        keywords: detail.topics.join(', '),
        author: {
          '@type': 'Person',
          name: detail.author.name,
          jobTitle: detail.author.role
        },
        publisher: { '@type': 'Organization', name: 'Corvus' },
        isPartOf: { '@type': 'Blog', name: 'Corvus Insights' }
      })
    }
  ]
})
</script>

<template>
  <div id="top" aria-hidden="true" />
  <InsightDetailHeroSection :article="article" :detail="detail" />
  <InsightArticleBody :article="article" :detail="detail" :next-article="nextArticle" />
  <InsightsCtaSection />
</template>
