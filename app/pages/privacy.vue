<script setup lang="ts">
import type { LegalSection } from '~/components/LegalDocument.vue'
import { usePageSeo } from '~/composables/usePageSeo'

const title = 'Privacy Policy — Corvus®'
const description =
  'How Corvus handles information you share through this website — written to be short, specific, and easy to act on.'

usePageSeo({
  title,
  description,
  breadcrumbs: [{ name: 'Privacy Policy', path: '/privacy' }],
  jsonLd: { '@type': 'WebPage', name: 'Privacy Policy', description }
})

const sections: LegalSection[] = [
  {
    heading: 'Overview',
    paragraphs: [
      'This Privacy Policy explains how Corvus collects, uses, and protects information submitted through this website. It applies to information you provide when you request a security audit, contact our team, or browse the site.',
      'We keep data collection limited to what is needed to respond to your request and operate the website reliably.'
    ]
  },
  {
    heading: 'Information we collect',
    paragraphs: ['When you submit the audit request form, we collect the details you choose to provide:'],
    bullets: [
      'Your name, work email address, and company.',
      'A short description of the environment or challenge you want to discuss.',
      'Basic technical information such as browser type, device type, and pages visited.'
    ]
  },
  {
    heading: 'How we use information',
    paragraphs: [
      'We use your details to respond to your request, prepare a relevant conversation about your security posture, and improve the clarity of our website. We do not sell personal information.',
      'We may share information with service providers that help us operate our website, CRM, or email systems, under appropriate confidentiality obligations.'
    ]
  },
  {
    id: 'cookies',
    heading: 'Cookies and analytics',
    paragraphs: [
      'This landing page is designed to work without advertising cookies. If analytics are enabled in the future, they will be configured to minimise collection and will be described here before launch.',
      'You can block or delete cookies in your browser settings without losing access to the core content of this site.'
    ]
  },
  {
    heading: 'Data retention and security',
    paragraphs: [
      'Audit request details are retained only as long as needed to handle the conversation and meet legal or contractual obligations. We use administrative, technical, and physical safeguards appropriate to the sensitivity of the information.'
    ]
  },
  {
    id: 'disclosure',
    heading: 'Responsible disclosure',
    paragraphs: [
      'If you believe you have found a security vulnerability in this website or one of our services, contact our team through the Schedule audit form and describe the issue, the steps to reproduce it, and any potential impact. Please give us a reasonable opportunity to investigate and remediate before public disclosure.'
    ]
  },
  {
    id: 'trust',
    heading: 'Trust center',
    paragraphs: [
      'Our security program is built around continuous monitoring, least-privilege access, and documented incident response. Enterprise customers can request current compliance documentation, security questionnaires, and subprocessors during the procurement process.'
    ]
  },
  {
    heading: 'Contact',
    paragraphs: [
      'For privacy questions or requests about your information, contact our team through the Schedule audit form on the home page. We will route the request to the appropriate owner and respond within a reasonable timeframe.'
    ]
  }
]
</script>

<template>
  <LegalDocument
    title="Privacy Policy"
    updated="December 19, 2026"
    intro="How Corvus handles information you share through this website — written to be short, specific, and easy to act on."
    :sections="sections"
  />
</template>
