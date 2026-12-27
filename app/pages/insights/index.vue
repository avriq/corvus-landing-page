<script setup lang="ts">
import InsightsHeroSection from '~/sections/insights/InsightsHeroSection.vue'
import InsightsLibrarySection from '~/sections/insights/InsightsLibrarySection.vue'
import InsightsCtaSection from '~/sections/insights/InsightsCtaSection.vue'
import { usePageSeo } from '~/composables/usePageSeo'

const title = 'Insights — Corvus® Field Notes'
const description =
  'Field notes, explainers and practical guides from the people who defend, test and run security operations.'

usePageSeo({
  title,
  description,
  breadcrumbs: [{ name: 'Insights', path: '/insights' }],
  jsonLd: {
    '@type': 'Blog',
    name: 'Corvus Insights',
    description,
    publisher: { '@type': 'Organization', name: 'Corvus' }
  }
})
</script>

<template>
  <div id="top" aria-hidden="true" />
  <InsightsHeroSection />
  <InsightsLibrarySection />
  <InsightsCtaSection />
</template>
