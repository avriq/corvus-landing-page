<script setup lang="ts">
import GettingStartedContent from '~/sections/documentation/GettingStartedContent.vue'

usePageSeo({
  title: 'Documentation — Corvus® Design System',
  description:
    'The operating manual for the Corvus template: design tokens, rules, UI kit, page patterns and the AI-friendly agent workflow.',
  breadcrumbs: [
    { name: 'Documentation', path: '/documentation' }
  ],
  jsonLd: {
    '@type': 'TechArticle',
    headline: 'Corvus Documentation — Getting started',
    description:
      'Design system, tokens, rules, UI kit and AI workflow for the Corvus Nuxt template.',
    inLanguage: 'en'
  }
})
</script>

<template>
  <DocsLayout>
    <GettingStartedContent />
  </DocsLayout>
</template>
