<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { Menu, X } from 'lucide-vue-next'
import { navLinks } from '~/data/landing'

const route = useRoute()
const scrolled = ref(false)
const menuOpen = ref(false)
const onHome = computed(() => route.path === '/')
const isNebula = computed(() => route.path === '/nebula')
const isScheduleAudit = computed(() => route.path === '/schedule-audit')
const isCaseDetail = computed(
  () => route.path === '/cases' || route.path.startsWith('/cases/')
)
const isServiceDetail = computed(
  () => route.path === '/services' || route.path.startsWith('/services/')
)
const isTrustPage = computed(() => route.path === '/trust')
const isAboutPage = computed(() => route.path === '/about')
const isCareersPage = computed(() => route.path === '/careers')
const isDocsPage = computed(() => route.path.startsWith('/documentation'))
const isInsightsPage = computed(
  () => route.path === '/insights' || route.path.startsWith('/insights/')
)
const hasDarkHero = computed(
  () =>
    onHome.value ||
    isNebula.value ||
    isScheduleAudit.value ||
    isCaseDetail.value ||
    isServiceDetail.value ||
    isTrustPage.value ||
    isAboutPage.value ||
    isCareersPage.value ||
    isInsightsPage.value ||
    isDocsPage.value
)
const solid = computed(() => scrolled.value || menuOpen.value || !hasDarkHero.value)
const ctaLabel = computed(() => {
  if (onHome.value) return 'See documentation'
  if (isNebula.value) return 'Book a demo'
  if (
    isScheduleAudit.value ||
    isCaseDetail.value ||
    isServiceDetail.value ||
    isTrustPage.value ||
    isAboutPage.value ||
    isCareersPage.value ||
    isInsightsPage.value ||
    isDocsPage.value
  ) {
    return 'Talk to an expert'
  }
  return 'Get Template'
})
const ctaHref = computed(() => {
  if (onHome.value) return '/documentation'
  if (isScheduleAudit.value) return '#audit-form'
  if (
    isNebula.value ||
    isCaseDetail.value ||
    isServiceDetail.value ||
    isTrustPage.value ||
    isAboutPage.value ||
    isCareersPage.value ||
    isInsightsPage.value ||
    isDocsPage.value
  ) {
    return '/schedule-audit'
  }
  return hrefFor('#pricing')
})

function hrefFor(href: string) {
  return onHome.value || !href.startsWith('#') ? href : `/${href}`
}

function navHref(href: string, label: string) {
  if (isScheduleAudit.value && label === 'Contact') return '#audit-form'
  if (isCaseDetail.value && label === 'Cases') return '/cases'
  if (isAboutPage.value && label === 'About') return '/about'
  if (isInsightsPage.value && label === 'Insights') return '/insights'
  return hrefFor(href)
}

function isActive(label: string) {
  return (
    (isNebula.value && label === 'Product') ||
    (isScheduleAudit.value && label === 'Contact') ||
    (isCaseDetail.value && label === 'Cases') ||
    (isAboutPage.value && label === 'About') ||
    (isInsightsPage.value && label === 'Insights')
  )
}

function onScroll() {
  scrolled.value = window.scrollY > 24
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') menuOpen.value = false
}

function closeMenu() {
  menuOpen.value = false
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div class="site-header-wrap" :class="{ 'is-solid': solid }">
    <header class="site-header">
      <div class="container site-header__inner">
        <a
          class="site-header__logo"
          :href="onHome ? '#top' : '/'"
          aria-label="Corvus home"
          @click="closeMenu"
        >
          Corvus®
        </a>

        <nav class="site-header__nav" aria-label="Primary">
          <a
            v-for="link in navLinks"
            :key="link.href"
            class="site-header__link"
            :class="{ 'is-active': isActive(link.label) }"
            :href="navHref(link.href, link.label)"
          >
            {{ link.label }}
          </a>
          <SplitButton
            :label="ctaLabel"
            :tone="solid ? 'dark' : 'light'"
            size="md"
            icon="chevron"
            :href="ctaHref"
          />
        </nav>

        <button
          class="site-header__toggle"
          type="button"
          :aria-expanded="menuOpen"
          aria-controls="mobile-nav"
          :aria-label="menuOpen ? 'Close navigation menu' : 'Open navigation menu'"
          @click="menuOpen = !menuOpen"
        >
          <X v-if="menuOpen" :size="22" :stroke-width="1.8" aria-hidden="true" />
          <Menu v-else :size="22" :stroke-width="1.8" aria-hidden="true" />
        </button>
      </div>

      <Transition name="menu">
        <nav v-if="menuOpen" id="mobile-nav" class="mobile-nav" aria-label="Mobile">
          <a
            v-for="link in navLinks"
            :key="link.href"
            class="mobile-nav__link"
            :class="{ 'is-active': isActive(link.label) }"
            :href="navHref(link.href, link.label)"
            @click="closeMenu"
          >
            {{ link.label }}
            <span aria-hidden="true">↗</span>
          </a>
          <div class="mobile-nav__cta">
            <SplitButton
              :label="ctaLabel"
              :tone="solid ? 'dark' : 'light'"
              size="md"
              icon="chevron"
              :href="ctaHref"
              @click="closeMenu"
            />
          </div>
        </nav>
      </Transition>
    </header>

    <button
      v-if="menuOpen"
      class="mobile-scrim"
      type="button"
      aria-label="Close navigation menu"
      tabindex="-1"
      @click="closeMenu"
    />
  </div>
</template>

<style scoped>
.site-header-wrap {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  color: #ffffff;
}

.site-header {
  position: relative;
  z-index: 1;
  border-bottom: 1px solid transparent;
  transition:
    background-color 0.3s ease,
    border-color 0.3s ease,
    color 0.3s ease;
}

.site-header-wrap.is-solid {
  color: var(--ink-900);
}

.site-header-wrap.is-solid .site-header {
  background: rgba(247, 247, 247, 0.92);
  border-bottom-color: rgba(0, 0, 0, 0.06);
  backdrop-filter: blur(16px);
}

.site-header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  height: 96px;
}

.site-header__logo {
  color: currentColor;
  font-size: 30px;
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 1;
  white-space: nowrap;
}

.site-header__nav {
  display: flex;
  align-items: center;
  gap: 28px;
}

.site-header__link {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: currentColor;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  opacity: 0.92;
  transition: opacity 0.2s ease;
}

.site-header__link.is-active::before {
  content: '';
  width: 5px;
  height: 5px;
  flex: none;
  background: var(--accent-500);
}

.site-header__link::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -5px;
  height: 1px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.28s var(--ease-out);
}

.site-header__toggle {
  display: none;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  flex: none;
  border: 1px solid currentColor;
  border-radius: 50%;
  color: currentColor;
  opacity: 0.9;
}

.mobile-nav {
  position: absolute;
  top: calc(100% + 8px);
  left: 12px;
  right: 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px;
  border: 1px solid rgba(0, 0, 0, 0.07);
  border-radius: 24px;
  background: #ffffff;
  color: var(--ink-900);
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.24);
}

.mobile-nav__link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 48px;
  padding: 10px 12px;
  border-radius: 14px;
  color: var(--ink-900);
  font-size: 17px;
  font-weight: 500;
  letter-spacing: -0.01em;
  transition: background-color 0.2s ease;
}

.mobile-nav__link.is-active {
  color: var(--accent-700);
}

.mobile-nav__link span {
  color: var(--neutral-500);
  font-size: 15px;
}

.mobile-nav__cta {
  margin-top: 8px;
  padding-top: 14px;
  border-top: 1px solid var(--neutral-200);
}

.mobile-scrim {
  position: fixed;
  inset: 0;
  z-index: -1;
  width: 100%;
  height: 100%;
  background: rgba(6, 6, 6, 0.42);
  cursor: default;
}

.menu-enter-active,
.menu-leave-active {
  transition:
    opacity 0.22s ease,
    transform 0.3s var(--ease-out);
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-10px) scale(0.985);
}

@media (hover: hover) {
  .site-header__link:hover {
    opacity: 1;
  }

  .site-header__link:hover::after {
    transform: scaleX(1);
    transform-origin: left;
  }

  .mobile-nav__link:hover {
    background: var(--paper-100);
  }
}

@media (max-width: 1040px) {
  .site-header__nav {
    display: none;
  }

  .site-header__toggle {
    display: inline-flex;
  }

  .site-header__inner {
    height: 78px;
  }

  .site-header__logo {
    font-size: 27px;
  }
}

@media (max-width: 420px) {
  .site-header__logo {
    font-size: 24px;
  }
}
</style>
