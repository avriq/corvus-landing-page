<script setup lang="ts">
import CaseHeroSection from '~/sections/cases/CaseHeroSection.vue'
import CaseChallengeSection from '~/sections/cases/CaseChallengeSection.vue'
import CaseApproachSection from '~/sections/cases/CaseApproachSection.vue'
import CaseResultSection from '~/sections/cases/CaseResultSection.vue'
import CaseClosingCtaSection from '~/sections/cases/CaseClosingCtaSection.vue'
import { getCaseStudy } from '~/data/cases'

const route = useRoute()
const study = getCaseStudy(String(route.params.slug))

if (!study) {
  throw createError({ statusCode: 404, statusMessage: 'Case study not found', fatal: true })
}

const title = `${study.titleLines.join(' ')} — Corvus® Case Study`

useHead({
  title,
  meta: [
    { name: 'description', content: study.summary },
    { property: 'og:title', content: title },
    { property: 'og:description', content: study.summary },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: study.summary }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: study.titleLines.join(' '),
        description: study.summary,
        articleSection: 'Case study',
        author: { '@type': 'Organization', name: 'Corvus' }
      })
    }
  ]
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
