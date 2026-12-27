<script setup lang="ts">
import UiKitContent from '~/sections/documentation/UiKitContent.vue'

usePageSeo({
  title: 'UI Kit — Corvus® Documentation',
  description:
    'Available UI Kit components, Nuxt component patterns and page assembly blueprints for the Corvus template.',
  breadcrumbs: [
    { name: 'Documentation', path: '/documentation' },
    { name: 'UI Kit', path: '/documentation/ui-kit' }
  ],
  jsonLd: {
    '@type': 'TechArticle',
    headline: 'Corvus Documentation — UI Kit',
    description:
      'UI Kit inventory, component usage and page patterns for the Corvus Nuxt template.',
    inLanguage: 'en'
  }
})
</script>

<template>
  <DocsLayout>
    <UiKitContent />
  </DocsLayout>
</template>
