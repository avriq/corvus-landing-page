<script setup lang="ts">
import TrustHeroSection from '~/sections/trust/TrustHeroSection.vue'
import TrustCertificationsSection from '~/sections/trust/TrustCertificationsSection.vue'
import TrustPracticesSection from '~/sections/trust/TrustPracticesSection.vue'
import TrustSubprocessorsSection from '~/sections/trust/TrustSubprocessorsSection.vue'
import TrustReportSection from '~/sections/trust/TrustReportSection.vue'
import TrustDisclosureSection from '~/sections/trust/TrustDisclosureSection.vue'
import { usePageSeo } from '~/composables/usePageSeo'

const title = 'Trust Center — Corvus®'
const description =
  'Review Corvus certifications, security practices, subprocessors, request the latest audit reports under NDA and report a vulnerability responsibly.'

usePageSeo({
  title,
  description,
  breadcrumbs: [{ name: 'Trust Center', path: '/trust' }],
  jsonLd: {
    '@type': 'WebPage',
    name: 'Corvus Trust Center',
    description,
    publisher: { '@type': 'Organization', name: 'Corvus' }
  }
})
</script>

<template>
  <div id="top" aria-hidden="true" />
  <TrustHeroSection />
  <TrustCertificationsSection />
  <TrustPracticesSection />
  <TrustSubprocessorsSection />
  <TrustReportSection />
  <TrustDisclosureSection />
</template>
