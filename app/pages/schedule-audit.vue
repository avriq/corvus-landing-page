<script setup lang="ts">
import AuditHeroSection from '~/sections/audit/AuditHeroSection.vue'
import AuditSessionSection from '~/sections/audit/AuditSessionSection.vue'
import AuditPromiseSection from '~/sections/audit/AuditPromiseSection.vue'
import AuditFaqSection from '~/sections/audit/AuditFaqSection.vue'

const title = 'Schedule a security audit — Corvus®'
const description =
  'Book a 30-minute working session with a Corvus security architect. We’ll review your environment, map the paths that matter and leave you with a prioritized 30-day assessment plan.'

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
        '@type': 'ContactPage',
        name: 'Schedule a security audit',
        description,
        publisher: { '@type': 'Organization', name: 'Corvus' }
      })
    }
  ]
})
</script>

<template>
  <div id="top" aria-hidden="true" />
  <AuditHeroSection />
  <AuditSessionSection />
  <AuditPromiseSection />
  <AuditFaqSection />
</template>
