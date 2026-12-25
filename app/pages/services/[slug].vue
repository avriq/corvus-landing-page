<script setup lang="ts">
import ServiceHeroSection from '~/sections/services/ServiceHeroSection.vue'
import ServiceSurfacesSection from '~/sections/services/ServiceSurfacesSection.vue'
import ServiceEngagementSection from '~/sections/services/ServiceEngagementSection.vue'
import ServiceDeliverablesSection from '~/sections/services/ServiceDeliverablesSection.vue'
import ServiceFaqSection from '~/sections/services/ServiceFaqSection.vue'
import ServiceClosingCtaSection from '~/sections/services/ServiceClosingCtaSection.vue'
import { getService } from '~/data/services'

const route = useRoute()
const service = getService(String(route.params.slug))

if (!service) {
  throw createError({ statusCode: 404, statusMessage: 'Service not found', fatal: true })
}

const title = `${service.titleLines.join(' ')} — Corvus® Services`

useHead({
  title,
  meta: [
    { name: 'description', content: service.summary },
    { property: 'og:title', content: title },
    { property: 'og:description', content: service.summary },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: service.summary }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: service.meta.split(' / ').pop(),
        description: service.summary,
        provider: { '@type': 'Organization', name: 'Corvus' }
      })
    }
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
