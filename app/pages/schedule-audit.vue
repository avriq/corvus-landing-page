<script setup lang="ts">
import AuditHeroSection from '~/sections/audit/AuditHeroSection.vue'
import AuditSessionSection from '~/sections/audit/AuditSessionSection.vue'
import AuditPromiseSection from '~/sections/audit/AuditPromiseSection.vue'
import AuditFaqSection from '~/sections/audit/AuditFaqSection.vue'
import { faqPageNode, usePageSeo } from '~/composables/usePageSeo'
import { auditFaqs } from '~/data/audit'

const title = 'Schedule a security audit — Corvus®'
const description =
  'Book a 30-minute working session with a Corvus security architect. We’ll review your environment, map the paths that matter and leave you with a prioritized 30-day assessment plan.'

usePageSeo({
  title,
  description,
  breadcrumbs: [{ name: 'Schedule audit', path: '/schedule-audit' }],
  jsonLd: [
    {
      '@type': 'ContactPage',
      name: 'Schedule a security audit',
      description,
      publisher: { '@type': 'Organization', name: 'Corvus' }
    },
    faqPageNode(auditFaqs)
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
