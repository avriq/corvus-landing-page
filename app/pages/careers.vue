<script setup lang="ts">
import CareersHeroSection from '~/sections/careers/CareersHeroSection.vue'
import CareersValuesSection from '~/sections/careers/CareersValuesSection.vue'
import CareersRolesSection from '~/sections/careers/CareersRolesSection.vue'
import CareersProcessSection from '~/sections/careers/CareersProcessSection.vue'
import CareersCtaSection from '~/sections/careers/CareersCtaSection.vue'
import { usePageSeo } from '~/composables/usePageSeo'
import { jobOpenings } from '~/data/careers'

const title = 'Careers — Corvus® Field Team'
const description =
  'Corvus is a small, independent team of security practitioners. We hire people who like the hard question, own the outcome and make the team around them better.'

usePageSeo({
  title,
  description,
  breadcrumbs: [{ name: 'Careers', path: '/careers' }],
  jsonLd: {
    '@type': 'CollectionPage',
    name: 'Careers at Corvus',
    description,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: jobOpenings.map((job, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'JobPosting',
          title: job.title,
          employmentType: 'FULL_TIME',
          description: `${job.team} · ${job.location}`,
          hiringOrganization: { '@type': 'Organization', name: 'Corvus' },
          jobLocationType: 'TELECOMMUTE'
        }
      }))
    }
  }
})
</script>

<template>
  <div id="top" aria-hidden="true" />
  <CareersHeroSection />
  <CareersValuesSection />
  <CareersRolesSection />
  <CareersProcessSection />
  <CareersCtaSection />
</template>
