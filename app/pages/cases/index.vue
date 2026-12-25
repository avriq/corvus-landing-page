<script setup lang="ts">
import CasesIndexHeroSection from '~/sections/cases/CasesIndexHeroSection.vue'
import CasesLibrarySection from '~/sections/cases/CasesLibrarySection.vue'
import CaseClosingCtaSection from '~/sections/cases/CaseClosingCtaSection.vue'

const title = 'Case studies — Corvus®'
const description =
  'How Corvus teams closed exposure, passed audits and kept delivery moving across banking, healthcare and cloud.'
const ctaTitle: [string, string] = ['Bring us the exposure', 'you can’t see yet.']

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
        '@type': 'CollectionPage',
        name: 'Corvus case studies',
        description
      })
    }
  ]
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
