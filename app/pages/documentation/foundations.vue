<script setup lang="ts">
import FoundationsContent from '~/sections/documentation/FoundationsContent.vue'

usePageSeo({
  title: 'Foundations — Corvus® Documentation',
  description:
    'Grid, color tokens, typography, spacing, motion, rules and accessibility for the Corvus design system.',
  breadcrumbs: [
    { name: 'Documentation', path: '/documentation' },
    { name: 'Foundations', path: '/documentation/foundations' }
  ],
  jsonLd: {
    '@type': 'TechArticle',
    headline: 'Corvus Documentation — Foundations',
    description:
      'Foundations, color tokens, typography & spacing, rules & motion, accessibility & QA.',
    inLanguage: 'en'
  }
})
</script>

<template>
  <DocsLayout>
    <FoundationsContent />
  </DocsLayout>
</template>
