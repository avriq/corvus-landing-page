<script setup lang="ts">
import CasesIndexHeroSection from '~/sections/cases/CasesIndexHeroSection.vue'
import CasesLibrarySection from '~/sections/cases/CasesLibrarySection.vue'
import CaseClosingCtaSection from '~/sections/cases/CaseClosingCtaSection.vue'
import { usePageSeo } from '~/composables/usePageSeo'
import { caseStudies } from '~/data/cases'

const title = 'Case studies — Corvus®'
const description =
  'How Corvus teams closed exposure, passed audits and kept delivery moving across banking, healthcare and cloud.'
const ctaTitle: [string, string] = ['Bring us the exposure', 'you can’t see yet.']

usePageSeo({
  title,
  description,
  breadcrumbs: [{ name: 'Case studies', path: '/cases' }],
  jsonLd: {
    '@type': 'CollectionPage',
    name: 'Corvus case studies',
    description,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: caseStudies.map((study, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: study.titleLines.join(' '),
        url: `/cases/${study.slug}`
      }))
    }
  }
})
</script>

<template>
  <div id="top" aria-hidden="true" />
  <CasesIndexHeroSection />
  <CasesLibrarySection />
  <CaseClosingCtaSection
    eyebrow="YOUR CASE COULD BE NEXT"
    :title-lines="ctaTitle"
    body="Start with a 30-day exposure assessment. We’ll map the paths that matter and leave you with a plan either way."
  />
</template>
