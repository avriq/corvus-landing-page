<script setup lang="ts">
import ServiceHeroSection from '~/sections/services/ServiceHeroSection.vue'
import ServiceSurfacesSection from '~/sections/services/ServiceSurfacesSection.vue'
import ServiceEngagementSection from '~/sections/services/ServiceEngagementSection.vue'
import ServiceDeliverablesSection from '~/sections/services/ServiceDeliverablesSection.vue'
import ServiceFaqSection from '~/sections/services/ServiceFaqSection.vue'
import ServiceClosingCtaSection from '~/sections/services/ServiceClosingCtaSection.vue'
import { faqPageNode, usePageSeo } from '~/composables/usePageSeo'
import { getService } from '~/data/services'

const route = useRoute()
const service = getService(String(route.params.slug))

if (!service) {
  throw createError({ statusCode: 404, statusMessage: 'Service not found', fatal: true })
}

const serviceTitle = service.titleLines.join(' ')
const serviceName = service.meta.split(' / ').pop() ?? service.slug
const title = `${serviceTitle} — Corvus® Services`

usePageSeo({
  title,
  description: service.summary,
  breadcrumbs: [
    { name: 'Services', path: '/services' },
    { name: serviceName, path: `/services/${service.slug}` }
  ],
  jsonLd: [
    {
      '@type': 'Service',
      name: serviceName,
      serviceType: serviceName,
      description: service.summary,
      provider: { '@type': 'Organization', name: 'Corvus' }
    },
    faqPageNode(service.faq.items)
  ]
})
</script>

<template>
  <div id="top" aria-hidden="true" />
  <ServiceHeroSection :service="service" />
  <ServiceSurfacesSection :service="service" />
  <ServiceEngagementSection :service="service" />
  <ServiceDeliverablesSection :service="service" />
  <ServiceFaqSection :service="service" />
  <ServiceClosingCtaSection :service="service" />
</template>
