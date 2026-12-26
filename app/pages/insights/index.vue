<script setup lang="ts">
import InsightsHeroSection from '~/sections/insights/InsightsHeroSection.vue'
import InsightsLibrarySection from '~/sections/insights/InsightsLibrarySection.vue'
import InsightsCtaSection from '~/sections/insights/InsightsCtaSection.vue'

const title = 'Insights — Corvus® Field Notes'
const description =
  'Field notes, explainers and practical guides from the people who defend, test and run security operations.'

useHead({
  title,
  meta: [
    { name: 'description', content: description },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'Corvus Insights',
        description,
        publisher: { '@type': 'Organization', name: 'Corvus' }
      })
    }
  ]
})
</script>

<template>
  <div id="top" aria-hidden="true" />
  <InsightsHeroSection />
  <InsightsLibrarySection />
  <InsightsCtaSection />
</template>
