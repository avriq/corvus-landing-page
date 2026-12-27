<script setup lang="ts">
import type { Component } from 'vue'
import { ArrowUpRight, ClipboardCheck, Radar, ScanSearch, ShieldAlert } from 'lucide-vue-next'
import { serviceIndexItems, type ServiceIndexIcon } from '~/data/servicesIndex'

const icons: Record<ServiceIndexIcon, Component> = {
  scan: ScanSearch,
  radar: Radar,
  'shield-alert': ShieldAlert,
  'clipboard-check': ClipboardCheck
}
</script>

<template>
  <section id="service-index" class="services-index" aria-labelledby="services-index-title">
    <div class="container services-index__inner">
      <div class="services-index__head" v-reveal>
        <div class="services-index__heading">
          <p class="services-index__eyebrow">
            <span aria-hidden="true" />
            SERVICES / THE PRACTICE
          </p>
          <h2 id="services-index-title" class="services-index__title">
            <span>Choose the outcome.</span>
            <span class="dim">We bring the team.</span>
          </h2>
        </div>
        <p class="services-index__intro">
          Four connected practices. Start with one engagement or combine them into a single
          operating rhythm for your security programme.
        </p>
      </div>

      <div class="services-index__grid">
        <NuxtLink
          v-for="(item, index) in serviceIndexItems"
          :key="item.slug"
          class="services-index__card"
          :to="`/services/${item.slug}`"
          v-reveal="index * 60"
        >
          <div class="services-index__card-top">
            <span class="services-index__card-tag">{{ item.tag }}</span>
            <span class="services-index__card-icon">
              <component :is="icons[item.icon]" :size="22" :stroke-width="1.8" aria-hidden="true" />
            </span>
          </div>

          <div class="services-index__card-copy">
            <h3>{{ item.title }}</h3>
            <p>{{ item.body }}</p>
          </div>

          <div class="services-index__tags">
            <span v-for="tag in item.tags" :key="tag">{{ tag }}</span>
          </div>

          <div class="services-index__card-foot">
            <span class="services-index__card-link">
              Explore service
              <ArrowUpRight :size="15" :stroke-width="1.8" aria-hidden="true" />
            </span>
            <span class="services-index__card-count">{{ item.index }} / 04</span>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services-index {
  padding-top: 104px;
  padding-bottom: 112px;
  background: var(--paper-100);
  scroll-margin-top: 96px;
}

.services-index__inner {
  display: flex;
  flex-direction: column;
  gap: 56px;
}

.services-index__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 48px;
}

.services-index__heading {
  display: flex;
  max-width: 680px;
  flex-direction: column;
  gap: 18px;
}

.services-index__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.services-index__eyebrow > span {
  width: 8px;
  height: 8px;
  background: var(--accent-500);
}

.services-index__title {
  display: flex;
  flex-direction: column;
  margin: 0;
  color: var(--ink-900);
  font-size: clamp(36px, 3.8vw, 48px);
  font-weight: 500;
  letter-spacing: -0.042em;
  line-height: 1.12;
}

.services-index__title .dim {
  color: var(--neutral-500);
}

.services-index__intro {
  max-width: 400px;
  margin: 0;
  color: var(--neutral-600);
  font-size: 15px;
  line-height: 24px;
}

.services-index__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.services-index__card {
  display: flex;
  min-height: 380px;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  padding: 32px;
  border: 1px solid var(--neutral-100);
  border-radius: var(--radius-2xl);
  background: var(--paper-50);
  color: inherit;
  text-decoration: none;
  transition:
    transform 0.35s var(--ease-out),
    box-shadow 0.35s var(--ease-out),
    border-color 0.2s ease;
}

.services-index__card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.services-index__card-tag {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.services-index__card-icon {
  display: grid;
  width: 48px;
  height: 48px;
  flex: none;
  place-items: center;
  border-radius: 14px;
  background: var(--accent-soft);
  color: var(--accent-500);
}

.services-index__card-copy {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.services-index__card-copy h3 {
  margin: 0;
  color: var(--ink-900);
  font-size: 28px;
  font-weight: 500;
  letter-spacing: -0.025em;
  line-height: 34px;
}

.services-index__card-copy p {
  margin: 0;
  color: var(--neutral-600);
  font-size: 15px;
  line-height: 24px;
}

.services-index__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.services-index__tags span {
  display: inline-flex;
  height: 30px;
  align-items: center;
  padding: 0 12px;
  border: 1px solid var(--neutral-100);
  border-radius: var(--radius-full);
  background: var(--paper-100);
  color: #4a4a4a;
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
}

.services-index__card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.services-index__card-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--accent-700);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
}

.services-index__card-link svg {
  color: var(--accent-500);
  transition: transform 0.24s var(--ease-out);
}

.services-index__card-count {
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

@media (hover: hover) {
  .services-index__card:hover {
    border-color: var(--neutral-200);
    box-shadow: 0 18px 46px rgba(17, 17, 17, 0.07);
    transform: translateY(-4px);
  }

  .services-index__card:hover .services-index__card-link svg {
    transform: translate(2px, -2px);
  }
}

@media (max-width: 980px) {
  .services-index__head {
    align-items: flex-start;
    flex-direction: column;
    gap: 24px;
  }

  .services-index__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 760px) {
  .services-index {
    padding-top: 84px;
    padding-bottom: 84px;
    scroll-margin-top: 72px;
  }

  .services-index__inner {
    gap: 40px;
  }

  .services-index__card {
    min-height: 0;
    padding: 24px;
    border-radius: 24px;
  }

  .services-index__card-copy h3 {
    font-size: 25px;
    line-height: 31px;
  }
}
</style>
