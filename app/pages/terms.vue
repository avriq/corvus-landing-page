<script setup lang="ts">
import type { LegalSection } from '~/components/LegalDocument.vue'
import { usePageSeo } from '~/composables/usePageSeo'

const title = 'Terms & Conditions — Corvus®'
const description =
  'The ground rules for using this website and for understanding how our services, content, and pricing are presented.'

usePageSeo({
  title,
  description,
  breadcrumbs: [{ name: 'Terms & Conditions', path: '/terms' }],
  jsonLd: { '@type': 'WebPage', name: 'Terms & Conditions', description }
})

const sections: LegalSection[] = [
  {
    heading: 'Overview',
    paragraphs: [
      'These Terms & Conditions govern your use of the Corvus website. By browsing this site or submitting an audit request, you agree to these terms. If you use our services under a separate agreement, that agreement controls the engagement.'
    ]
  },
  {
    heading: 'Use of this website',
    paragraphs: [
      'You may use this website for lawful, informational purposes. You agree not to interfere with the site’s operation, attempt to bypass its security controls, or submit false or misleading information through its forms.'
    ]
  },
  {
    heading: 'Services and engagements',
    paragraphs: [
      'Information on this website describes our capabilities and does not itself create a client relationship. Security assessments, managed services, and incident response are provided only under a signed statement of work or master services agreement.',
      'Pricing shown on this site is indicative and may change based on scope, environment size, and service levels.'
    ]
  },
  {
    heading: 'Intellectual property',
    paragraphs: [
      'The Corvus name, wordmark, visual system, illustrations, copy, and website code are owned by Corvus or its licensors. You may not reproduce or redistribute them without written permission, except for normal browsing and sharing links to this site.'
    ]
  },
  {
    heading: 'Limitation of liability',
    paragraphs: [
      'This website is provided “as is” without warranties of any kind. To the maximum extent permitted by law, Corvus is not liable for indirect, incidental, or consequential damages arising from your use of the website or reliance on its general information.'
    ]
  },
  {
    heading: 'Third-party links',
    paragraphs: [
      'Links to third-party websites, social platforms, or tools are provided for convenience. We do not control those services and are not responsible for their content, security, or privacy practices.'
    ]
  },
  {
    heading: 'Changes to these terms',
    paragraphs: [
      'We may update these terms as our website and services evolve. The “Last updated” date at the top of this page shows when the current version took effect. Continued use of the website after an update means you accept the revised terms.'
    ]
  },
  {
    heading: 'Contact',
    paragraphs: [
      'Questions about these terms can be sent through the Schedule audit form on the home page. We will route legal and commercial questions to the right owner.'
    ]
  }
]
</script>

<template>
  <LegalDocument
    title="Terms & Conditions"
    updated="December 19, 2026"
    intro="The ground rules for using this website and for understanding how our services, content, and pricing are presented."
    :sections="sections"
  />
</template>
