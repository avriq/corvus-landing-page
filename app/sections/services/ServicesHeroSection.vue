<script setup lang="ts">
import { ArrowDown, ArrowUpRight, ChevronRight, Compass } from 'lucide-vue-next'
import { serviceIndexItems } from '~/data/servicesIndex'
</script>

<template>
  <section class="services-hero" aria-labelledby="services-hero-title">
    <span class="services-hero__glow" aria-hidden="true" />
    <span class="services-hero__ring" aria-hidden="true" />

    <div class="container services-hero__inner">
      <div class="services-hero__top">
        <nav class="services-hero__breadcrumb" aria-label="Breadcrumb">
          <NuxtLink to="/">HOME</NuxtLink>
          <ChevronRight :size="12" :stroke-width="1.8" aria-hidden="true" />
          <span class="is-current" aria-current="page">SERVICES</span>
        </nav>
        <p class="services-hero__mark">
          <span aria-hidden="true" />
          FOUR PRACTICES · ONE STANDARD
        </p>
      </div>

      <div class="services-hero__content">
        <div class="services-hero__copy" v-reveal>
          <h1 id="services-hero-title" class="services-hero__title">
            <span>Security that keeps</span>
            <span class="dim">the business moving.</span>
          </h1>
          <p class="services-hero__deck">
            Four practices, one operating standard: senior practitioners, evidence you can
            inspect and outcomes your board can see.
          </p>

          <div class="services-hero__actions">
            <SplitButton
              label="Schedule audit"
              tone="light"
              size="lg"
              icon="chevron"
              href="/schedule-audit"
            />
            <a class="services-hero__explore" href="#service-index">
              Explore services
              <ArrowDown :size="16" :stroke-width="1.8" aria-hidden="true" />
            </a>
          </div>

          <div class="services-hero__proof">
            <span class="services-hero__proof-chip">
              <span aria-hidden="true" />
              48 specialists · 6 countries
            </span>
            <span>Senior people on the work, not just the pitch.</span>
          </div>
        </div>

        <aside class="services-hero__panel" aria-label="Service index" v-reveal="80">
          <div class="services-hero__panel-head">
            <span>SERVICE INDEX / 04</span>
            <span>CORVUS / 2026</span>
          </div>

          <div class="services-hero__list">
            <NuxtLink
              v-for="item in serviceIndexItems"
              :key="item.slug"
              class="services-hero__row"
              :to="`/services/${item.slug}`"
            >
              <span class="services-hero__row-main">
                <span class="services-hero__row-index">{{ item.index }}</span>
                <span class="services-hero__row-label">{{ item.title }}</span>
              </span>
              <ArrowUpRight :size="16" :stroke-width="1.8" aria-hidden="true" />
            </NuxtLink>
          </div>

          <p class="services-hero__panel-note">
            <Compass :size="16" :stroke-width="1.8" aria-hidden="true" />
            <span>Not sure where to start? A 30-minute audit scopes the right first move.</span>
          </p>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services-hero {
  position: relative;
  overflow: hidden;
  padding-top: 136px;
  padding-bottom: 88px;
  background: var(--ink-950);
  color: #ffffff;
}

.services-hero__glow {
  position: absolute;
  top: -300px;
  right: -120px;
  width: 820px;
  height: 820px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 90, 42, 0.13), transparent 68%);
  pointer-events: none;
}

.services-hero__ring {
  position: absolute;
  top: -80px;
  right: 20px;
  width: 560px;
  height: 560px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 50%;
  pointer-events: none;
}

.services-hero__inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.services-hero__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px 24px;
}

.services-hero__breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.services-hero__breadcrumb a {
  color: var(--neutral-500);
  transition: color 0.2s ease;
}

.services-hero__breadcrumb svg {
  color: #5a5a5a;
}

.services-hero__breadcrumb .is-current {
  color: var(--accent-500);
}

.services-hero__mark {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.services-hero__mark > span {
  width: 6px;
  height: 6px;
  background: var(--accent-500);
}

.services-hero__content {
  display: flex;
  align-items: center;
  gap: 48px;
}

.services-hero__copy {
  display: flex;
  width: 780px;
  flex: none;
  flex-direction: column;
  gap: 24px;
}

.services-hero__title {
  margin: 0;
  color: #ffffff;
  font-size: clamp(44px, 4.45vw, 64px);
  font-weight: 500;
  letter-spacing: -0.041em;
  line-height: 1.047;
}

.services-hero__title span {
  display: block;
}

.services-hero__title .dim {
  color: #9c9c9c;
}

.services-hero__deck {
  max-width: 620px;
  margin: 0;
  color: var(--neutral-300);
  font-size: 19px;
  line-height: 30px;
}

.services-hero__actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px 22px;
  padding-top: 6px;
}

.services-hero__explore {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  gap: 6px;
  color: #ffffff;
  font-size: 14px;
  font-weight: 500;
  line-height: 17px;
  transition: color 0.2s ease;
}

.services-hero__explore svg {
  color: var(--accent-500);
  transition: transform 0.24s var(--ease-out);
}

.services-hero__proof {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  padding-top: 4px;
  color: var(--neutral-500);
  font-size: 12px;
  line-height: 18px;
}

.services-hero__proof-chip {
  display: inline-flex;
  height: 32px;
  align-items: center;
  gap: 8px;
  padding: 0 12px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.06);
  color: #ffffff;
  font-weight: 500;
  line-height: 16px;
}

.services-hero__proof-chip > span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--success);
}

.services-hero__panel {
  display: flex;
  width: 524px;
  flex: none;
  flex-direction: column;
  gap: 20px;
  padding: 28px;
  border: 1px solid var(--line-dark);
  border-radius: var(--radius-2xl);
  background: var(--ink-800);
}

.services-hero__panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.services-hero__panel-head span:first-child {
  color: var(--accent-500);
}

.services-hero__panel-head span:last-child {
  color: var(--neutral-500);
  font-size: 10px;
  line-height: 14px;
}

.services-hero__list {
  display: flex;
  flex-direction: column;
}

.services-hero__row {
  display: flex;
  height: 66px;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  border-bottom: 1px solid var(--line-dark);
  color: #ffffff;
  transition: color 0.2s ease;
}

.services-hero__row-main {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
}

.services-hero__row-index {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.05em;
}

.services-hero__row-label {
  color: #ffffff;
  font-size: 18px;
  font-weight: 500;
  letter-spacing: -0.016em;
  line-height: 23px;
}

.services-hero__row svg {
  flex: none;
  color: var(--accent-500);
  transition: transform 0.24s var(--ease-out);
}

.services-hero__panel-note {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin: 0;
  color: var(--neutral-500);
  font-size: 12px;
  line-height: 19px;
}

.services-hero__panel-note svg {
  flex: none;
  margin-top: 1px;
  color: var(--neutral-500);
}

@media (hover: hover) {
  .services-hero__breadcrumb a:hover,
  .services-hero__explore:hover {
    color: #ffffff;
  }

  .services-hero__explore:hover svg {
    transform: translateY(2px);
  }

  .services-hero__row:hover {
    color: var(--accent-glow);
  }

  .services-hero__row:hover .services-hero__row-label {
    color: #ffd7c9;
  }

  .services-hero__row:hover svg {
    transform: translate(2px, -2px);
  }
}

@media (max-width: 1180px) {
  .services-hero {
    padding-top: 128px;
    padding-bottom: 72px;
  }

  .services-hero__content {
    align-items: stretch;
    flex-direction: column;
    gap: 44px;
  }

  .services-hero__copy {
    width: auto;
    max-width: 780px;
  }

  .services-hero__panel {
    width: 100%;
    max-width: 620px;
  }
}

@media (max-width: 760px) {
  .services-hero {
    padding-top: 112px;
    padding-bottom: 56px;
  }

  .services-hero__top {
    align-items: flex-start;
    flex-direction: column;
    gap: 12px;
  }

  .services-hero__title {
    font-size: 42px;
  }

  .services-hero__deck {
    font-size: 17px;
    line-height: 27px;
  }

  .services-hero__panel {
    padding: 22px;
  }

  .services-hero__row {
    height: 58px;
  }

  .services-hero__row-label {
    font-size: 16px;
  }
}
</style>
