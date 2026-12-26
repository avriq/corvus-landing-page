<script setup lang="ts">
import ServicesHeroSection from '~/sections/services/ServicesHeroSection.vue'
import ServicesIndexSection from '~/sections/services/ServicesIndexSection.vue'
import ServicesEngagementSection from '~/sections/services/ServicesEngagementSection.vue'
import ServicesCtaSection from '~/sections/services/ServicesCtaSection.vue'
import { serviceIndexItems } from '~/data/servicesIndex'

const title = 'Services — Corvus® Cybersecurity Practices'
const description =
  'Penetration testing, security monitoring, incident response and compliance & governance. Four practices, one operating standard: senior practitioners, evidence you can inspect and outcomes your board can see.'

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
        '@type': 'ItemList',
        name: 'Corvus Services',
        description,
        itemListElement: serviceIndexItems.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.title,
          description: item.body,
          url: `/services/${item.slug}`
        }))
      })
    }
  ]
})
</script>

<template>
  <div id="top" aria-hidden="true" />
  <ServicesHeroSection />
  <ServicesIndexSection />
  <ServicesEngagementSection />
  <ServicesCtaSection />
</template>
