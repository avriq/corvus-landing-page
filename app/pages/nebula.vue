<script setup lang="ts">
import NebulaHeroSection from '~/sections/nebula/NebulaHeroSection.vue'
import NebulaOperatingLayerSection from '~/sections/nebula/NebulaOperatingLayerSection.vue'
import NebulaMetricsSection from '~/sections/nebula/NebulaMetricsSection.vue'
import NebulaPlatformSection from '~/sections/nebula/NebulaPlatformSection.vue'
import NebulaIntegrationsSection from '~/sections/nebula/NebulaIntegrationsSection.vue'
import NebulaProofSection from '~/sections/nebula/NebulaProofSection.vue'
import NebulaTrustSection from '~/sections/nebula/NebulaTrustSection.vue'
import NebulaFaqSection from '~/sections/nebula/NebulaFaqSection.vue'
import NebulaCtaSection from '~/sections/nebula/NebulaCtaSection.vue'
import { faqPageNode, usePageSeo } from '~/composables/usePageSeo'
import { productFaqs } from '~/data/nebula'

const title = 'Nebula by Corvus® — Unified Exposure Visibility & Response'
const description =
  'Nebula unifies exposure visibility, AI-assisted triage and guided response in one operating layer — so security teams move from signal to containment in minutes.'

usePageSeo({
  title,
  description,
  breadcrumbs: [{ name: 'Nebula', path: '/nebula' }],
  jsonLd: [
    {
      '@type': 'SoftwareApplication',
      name: 'Nebula',
      applicationCategory: 'SecurityApplication',
      operatingSystem: 'Web',
      description,
      brand: { '@type': 'Brand', name: 'Corvus' }
    },
    faqPageNode(productFaqs)
  ]
})
</script>

<template>
  <div id="top" aria-hidden="true" />
  <NebulaHeroSection />
  <NebulaOperatingLayerSection />
  <NebulaMetricsSection />
  <NebulaPlatformSection />
  <NebulaIntegrationsSection />
  <NebulaProofSection />
  <NebulaTrustSection />
  <NebulaFaqSection />
  <NebulaCtaSection />
</template>
