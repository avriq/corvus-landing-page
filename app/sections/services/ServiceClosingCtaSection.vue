<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import type { ServiceDetail } from '~/data/services'

defineProps<{
  service: ServiceDetail
}>()
</script>

<template>
  <section id="service-cta" class="section service-cta" aria-labelledby="service-cta-title">
    <span class="service-cta__glow" aria-hidden="true" />
    <span class="service-cta__ring" aria-hidden="true" />

    <div class="container service-cta__inner">
      <div class="service-cta__copy" v-reveal>
        <p class="section-label section-label--soft service-cta__eyebrow">
          <span class="section-label__mark" aria-hidden="true" />
          {{ service.cta.eyebrow }}
        </p>
        <h2 id="service-cta-title" class="section-title service-cta__title">
          {{ service.cta.titleLines[0] }}<br />
          <span class="dim">{{ service.cta.titleLines[1] }}</span>
        </h2>
        <p class="service-cta__body">{{ service.cta.body }}</p>
      </div>

      <div class="service-cta__actions" v-reveal="80">
        <SplitButton
          label="Schedule audit"
          tone="light"
          size="lg"
          icon="chevron"
          href="/schedule-audit"
        />
        <NuxtLink class="service-cta__link" :to="service.cta.secondary.href">
          {{ service.cta.secondary.label }}
          <ArrowUpRight :size="16" :stroke-width="2" aria-hidden="true" />
        </NuxtLink>
        <p class="service-cta__proof">
          <span aria-hidden="true" />
          {{ service.cta.proof }}
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.service-cta {
  position: relative;
  overflow: hidden;
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--ink-950);
  color: #ffffff;
}

.service-cta__glow {
  position: absolute;
  top: -200px;
  right: 40px;
  width: 640px;
  height: 640px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 90, 42, 0.12), transparent 68%);
  pointer-events: none;
}

.service-cta__ring {
  position: absolute;
  top: -60px;
  right: 100px;
  width: 360px;
  height: 360px;
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 50%;
  pointer-events: none;
}

.service-cta__inner {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 48px;
}

.service-cta__copy {
  display: flex;
  max-width: 760px;
  flex-direction: column;
  gap: 20px;
}

.service-cta__eyebrow {
  padding-top: 0;
}

.service-cta__title {
  font-size: clamp(36px, 3.8vw, 48px);
  line-height: 1.12;
}

.service-cta__body {
  max-width: 560px;
  color: #9c9c9c;
  font-size: 15px;
  line-height: 23px;
}

.service-cta__actions {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
}

.service-cta__link {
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

.service-cta__link svg {
  color: var(--accent-500);
  transition: transform 0.24s var(--ease-out);
}

.service-cta__proof {
  display: inline-flex;
  min-height: 32px;
  align-items: center;
  gap: 8px;
  padding: 0 12px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.06);
  color: #ffffff;
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
}

.service-cta__proof span {
  width: 6px;
  height: 6px;
  flex: none;
  border-radius: 50%;
  background: var(--success);
}

@media (hover: hover) {
  .service-cta__link:hover {
    color: var(--accent-soft-text);
  }

  .service-cta__link:hover svg {
    transform: translate(2px, -2px);
  }
}

@media (max-width: 980px) {
  .service-cta__inner {
    align-items: flex-start;
    flex-direction: column;
    gap: 32px;
  }
}

@media (max-width: 760px) {
  .service-cta {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .service-cta__ring {
    right: -160px;
  }
}
</style>
