<script setup lang="ts">
import AboutHeroSection from '~/sections/about/AboutHeroSection.vue'
import AboutBeliefSection from '~/sections/about/AboutBeliefSection.vue'
import AboutValuesSection from '~/sections/about/AboutValuesSection.vue'
import AboutTeamSection from '~/sections/about/AboutTeamSection.vue'
import AboutCtaSection from '~/sections/about/AboutCtaSection.vue'

const title = 'About Corvus® — Senior security practitioners'
const description =
  'Corvus exists so security teams can see what matters first, act with evidence and keep the business moving. Meet the people, principles and belief behind our work.'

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
        '@type': 'AboutPage',
        name: 'About Corvus',
        description,
        publisher: { '@type': 'Organization', name: 'Corvus' }
      })
    }
  ]
})
</script>

<template>
  <div id="top" aria-hidden="true" />
  <AboutHeroSection />
  <AboutBeliefSection />
  <AboutValuesSection />
  <AboutTeamSection />
  <AboutCtaSection />
</template>
