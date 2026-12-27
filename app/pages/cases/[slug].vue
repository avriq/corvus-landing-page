<script setup lang="ts">
import CaseHeroSection from '~/sections/cases/CaseHeroSection.vue'
import CaseChallengeSection from '~/sections/cases/CaseChallengeSection.vue'
import CaseApproachSection from '~/sections/cases/CaseApproachSection.vue'
import CaseResultSection from '~/sections/cases/CaseResultSection.vue'
import CaseClosingCtaSection from '~/sections/cases/CaseClosingCtaSection.vue'
import { usePageSeo } from '~/composables/usePageSeo'
import { getCaseStudy } from '~/data/cases'

const route = useRoute()
const study = getCaseStudy(String(route.params.slug))

if (!study) {
  throw createError({ statusCode: 404, statusMessage: 'Case study not found', fatal: true })
}

const studyTitle = study.titleLines.join(' ')
const title = `${studyTitle} — Corvus® Case Study`

usePageSeo({
  title,
  description: study.summary,
  type: 'article',
  breadcrumbs: [
    { name: 'Case studies', path: '/cases' },
    { name: studyTitle, path: `/cases/${study.slug}` }
  ],
  jsonLd: {
    '@type': 'Article',
    headline: studyTitle,
    description: study.summary,
    articleSection: 'Case study',
    author: { '@type': 'Organization', name: 'Corvus' },
    publisher: { '@type': 'Organization', name: 'Corvus' },
    inLanguage: 'en'
  }
})
</script>

<template>
  <div id="top" aria-hidden="true" />
  <CaseHeroSection :study="study" />
  <CaseChallengeSection :study="study" />
  <CaseApproachSection :study="study" />
  <CaseResultSection :study="study" />
  <CaseClosingCtaSection />
</template>
