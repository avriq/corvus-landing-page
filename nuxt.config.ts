export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css', '~/assets/css/themes.css', '~/assets/css/docs.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'en', 'data-theme': 'cybersecurity' },
      title: 'Corvus® — Enterprise Cybersecurity',
      meta: [
        {
          name: 'description',
          content:
            'Enterprise-grade cybersecurity solutions designed to secure infrastructure, reduce risk, and keep your business moving.'
        },
        { name: 'theme-color', content: '#141414' },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'Corvus® — Enterprise Cybersecurity' },
        {
          property: 'og:description',
          content:
            'Protect your business. Stay ahead of threats with enterprise-grade cybersecurity, 24/7 monitoring, and rapid incident response.'
        },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Corvus® — Enterprise Cybersecurity' },
        {
          name: 'twitter:description',
          content:
            'Protect your business. Stay ahead of threats with enterprise-grade cybersecurity, 24/7 monitoring, and rapid incident response.'
        }
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
    }
  },
  runtimeConfig: {
    // Server-only. Set NUXT_AUDIT_WEBHOOK_URL to forward audit requests.
    auditWebhookUrl: '',
    auditWebhookSecret: '',
    public: {
      siteUrl: 'https://corvus-sand.vercel.app',
      siteName: 'Corvus'
    }
  },
  routeRules: {
    '/': { prerender: true },
    '/nebula': { prerender: true },
    '/schedule-audit': { prerender: true },
    '/cases': { prerender: true },
    '/cases/global-banking-infrastructure-security': { prerender: true },
    '/cases/healthcare-data-compliance': { prerender: true },
    '/cases/cloud-infrastructure-hardening': { prerender: true },
    '/services': { prerender: true },
    '/services/penetration-testing': { prerender: true },
    '/services/security-monitoring': { prerender: true },
    '/services/incident-response': { prerender: true },
    '/services/compliance-governance': { prerender: true },
    '/about': { prerender: true },
    '/documentation': { prerender: true },
    '/documentation/foundations': { prerender: true },
    '/documentation/ui-kit': { prerender: true },

    '/careers': { prerender: true },
    '/insights': { prerender: true },
    '/insights/ransomware-resilience-2024': { prerender: true },
    '/insights/zero-trust-security-explained': { prerender: true },
    '/insights/cloud-security-fundamentals': { prerender: true },
    '/insights/what-good-ai-triage-looks-like': { prerender: true },
    '/insights/the-30-day-exposure-plan': { prerender: true },
    '/insights/audit-ready-every-day': { prerender: true },
    '/trust': { prerender: true },
    '/privacy': { prerender: true },
    '/terms': { prerender: true },
    '/robots.txt': { prerender: true },
    '/sitemap.xml': { prerender: true },
    '/llms.txt': { prerender: true }
  },
  typescript: {
    strict: true
  }
})
