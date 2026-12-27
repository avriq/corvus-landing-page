<script setup lang="ts">
import { computed } from 'vue'
import { companyLinks, legalLinks, socialLinks, type NavLink } from '~/data/landing'
import { nebulaProductLinks } from '~/data/nebula'

interface FooterColumn {
  id: string
  title: string
  links: NavLink[]
}

const route = useRoute()
const onHome = computed(() => route.path === '/')
const isNebula = computed(() => route.path === '/nebula')

const rawColumns = computed<FooterColumn[]>(() => {
  if (isNebula.value) {
    return [
      { id: 'footer-product', title: 'Product', links: nebulaProductLinks },
      { id: 'footer-company', title: 'Company', links: companyLinks },
      {
        id: 'footer-legal',
        title: 'Legal & Trust',
        links: [
          { label: 'Trust Center', href: '/trust' },
          { label: 'Responsible Disclosure', href: '/trust#disclosure' },
          { label: 'Privacy Policy', href: '/privacy' },
          { label: 'Terms & Conditions', href: '/terms' },
          { label: 'System status', href: '/privacy#trust' }
        ]
      }
    ]
  }

  return [
    { id: 'footer-company', title: 'Company', links: companyLinks },
    { id: 'footer-legal', title: 'Legal', links: legalLinks },
    { id: 'footer-social', title: 'Social', links: socialLinks }
  ]
})

const columns = computed<FooterColumn[]>(() =>
  rawColumns.value
    .map((column) => ({
      ...column,
      links: column.links.filter((link) => link.href && link.href !== '#')
    }))
    .filter((column) => column.links.length > 0)
)

function hrefFor(href: string) {
  return onHome.value || !href.startsWith('#') ? href : `/${href}`
}

function externalProps(link: NavLink) {
  return link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {}
}
</script>

<template>
  <footer id="footer" class="site-footer">
    <div class="container site-footer__inner">
      <div class="site-footer__top">
        <div class="site-footer__brand">
          <a class="site-footer__logo" :href="onHome ? '#top' : '/'" aria-label="Corvus home">Corvus®</a>
          <p class="site-footer__desc">
            Enterprise-grade cybersecurity for organizations that refuse to slow down.
          </p>
          <p class="site-footer__status">
            <span class="site-footer__dot" aria-hidden="true" />
            SOC 2 · ISO 27001 · 24/7
          </p>
        </div>

        <nav
          v-for="column in columns"
          :key="column.id"
          class="site-footer__col"
          :aria-labelledby="column.id"
        >
          <h3 :id="column.id" class="site-footer__col-title">{{ column.title }}</h3>
          <ul class="site-footer__links">
            <li v-for="link in column.links" :key="link.label">
              <a
                class="site-footer__link"
                :href="hrefFor(link.href)"
                v-bind="externalProps(link)"
              >
                {{ link.label }}
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div class="site-footer__divider" aria-hidden="true" />

      <svg
        class="site-footer__wordmark"
        viewBox="0 0 1352 360"
        role="img"
        aria-label="Corvus®"
        preserveAspectRatio="xMidYMid meet"
      >
        <text
          x="0"
          y="300"
          textLength="1352"
          lengthAdjust="spacingAndGlyphs"
          fill="#2A2A2A"
          font-family="Inter, sans-serif"
          font-size="370"
          font-weight="600"
          letter-spacing="-17.2"
        >
          Corvus®
        </text>
      </svg>

      <div class="site-footer__bottom">
        <p class="site-footer__copyright">© 2026 Corvus®. All rights reserved.</p>
        <div class="site-footer__bottom-links">
          <a class="site-footer__link" href="/privacy">Privacy Policy</a>
          <a class="site-footer__link" href="/terms">Terms &amp; Conditions</a>
          <a class="site-footer__link" href="/privacy#cookies">Cookies</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background: var(--ink-800);
  color: #ffffff;
}

.site-footer__inner {
  display: flex;
  flex-direction: column;
  gap: 48px;
  padding-top: 72px;
  padding-bottom: 36px;
}

.site-footer__top {
  display: grid;
  grid-template-columns: minmax(260px, 1.35fr) repeat(3, minmax(0, 0.75fr));
  gap: 40px;
  align-items: start;
}

.site-footer__brand {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  max-width: 320px;
}

.site-footer__logo {
  color: #ffffff;
  font-size: 30px;
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 1;
}

.site-footer__desc {
  color: #9a9a9a;
  font-size: 14px;
  line-height: 22px;
}

.site-footer__status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 30px;
  padding: 5px 11px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.04);
  color: #e4e4e4;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.045em;
  line-height: 16px;
}

.site-footer__dot {
  width: 6px;
  height: 6px;
  flex: none;
  border-radius: 50%;
  background: var(--success);
}

.site-footer__col-title {
  margin-bottom: 16px;
  color: #7e7e7e;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.07em;
  line-height: 16px;
  text-transform: uppercase;
}

.site-footer__links {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.site-footer__link {
  color: #e5e5e5;
  font-size: 14px;
  line-height: 20px;
  text-underline-offset: 4px;
  transition: color 0.2s ease;
}

.site-footer__divider {
  width: 100%;
  height: 1px;
  background: #2a2a2a;
}

.site-footer__wordmark {
  display: block;
  width: 100%;
  height: auto;
}

.site-footer__bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}

.site-footer__copyright {
  color: #d7d7d7;
  font-size: 13px;
  line-height: 20px;
}

.site-footer__bottom-links {
  display: flex;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}

.site-footer__bottom-links .site-footer__link {
  font-size: 13px;
}

@media (hover: hover) {
  .site-footer__link:hover {
    color: #ffffff;
    text-decoration: underline;
  }
}

@media (max-width: 980px) {
  .site-footer__top {
    grid-template-columns: repeat(3, minmax(16px, 1fr));
    gap: 32px;
  }

  .site-footer__brand {
    grid-column: 1 / -1;
    max-width: 420px;
  }
}

@media (max-width: 640px) {
  .site-footer__inner {
    gap: 36px;
    padding-top: 56px;
    padding-bottom: 28px;
  }

  .site-footer__top {
    grid-template-columns: repeat(2, minmax(12px, 1fr));
    gap: 28px 20px;
  }

  .site-footer__col:last-of-type {
    grid-column: 1 / -1;
  }

  .site-footer__bottom {
    align-items: flex-start;
    flex-direction: column;
    gap: 14px;
  }

  .site-footer__bottom-links {
    gap: 12px 20px;
  }
}
</style>
