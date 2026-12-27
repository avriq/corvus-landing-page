<script setup lang="ts">
import HeroSection from '~/sections/HeroSection.vue'
import AboutSection from '~/sections/AboutSection.vue'
import CasesSection from '~/sections/CasesSection.vue'
import ServicesSection from '~/sections/ServicesSection.vue'
import MissionSection from '~/sections/MissionSection.vue'
import CapabilitiesSection from '~/sections/CapabilitiesSection.vue'
import TestimonialsSection from '~/sections/TestimonialsSection.vue'
import ProcessSection from '~/sections/ProcessSection.vue'
import TeamSection from '~/sections/TeamSection.vue'
import PricingSection from '~/sections/PricingSection.vue'
import InsightsSection from '~/sections/InsightsSection.vue'
import FaqSection from '~/sections/FaqSection.vue'
import CtaSection from '~/sections/CtaSection.vue'
import { faqPageNode, usePageSeo } from '~/composables/usePageSeo'
import { faqs } from '~/data/landing'

const title = 'Corvus® — Enterprise Cybersecurity'
const description =
  'Enterprise-grade cybersecurity solutions designed to secure infrastructure, reduce risk, and keep your business moving.'

usePageSeo({
  title,
  description,
  jsonLd: [
    {
      '@type': 'WebPage',
      name: title,
      description
    },
    faqPageNode(faqs)
  ]
})
</script>

<template>
  <div id="top" aria-hidden="true" />
  <HeroSection />
  <AboutSection />
  <CasesSection />
  <ServicesSection />
  <MissionSection />
  <CapabilitiesSection />
  <TestimonialsSection />
  <ProcessSection />
  <TeamSection />
  <PricingSection />
  <InsightsSection />
  <FaqSection />
  <CtaSection />
</template>
