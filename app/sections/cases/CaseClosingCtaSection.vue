<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'

withDefaults(
  defineProps<{
    eyebrow?: string
    titleLines?: [string, string]
    body?: string
  }>(),
  {
    eyebrow: 'YOUR NEXT CASE',
    titleLines: () => ['Your next audit starts with', 'what’s exposed today.'],
    body: 'Start with a 30-day exposure assessment. We’ll map the paths that matter and leave you with a plan either way.'
  }
)
</script>

<template>
  <section id="case-cta" class="section case-cta" aria-labelledby="case-cta-title">
    <span class="case-cta__glow" aria-hidden="true" />
    <span class="case-cta__ring" aria-hidden="true" />

    <div class="container case-cta__inner">
      <div class="case-cta__copy" v-reveal>
        <p class="section-label section-label--soft case-cta__eyebrow">
          <span class="section-label__mark" aria-hidden="true" />
          {{ eyebrow }}
        </p>
        <h2 id="case-cta-title" class="section-title case-cta__title">
          {{ titleLines[0] }}<br />
          <span class="dim">{{ titleLines[1] }}</span>
        </h2>
        <p class="case-cta__body">{{ body }}</p>
      </div>

      <div class="case-cta__actions" v-reveal="80">
        <SplitButton
          label="Schedule audit"
          tone="light"
          size="lg"
          icon="chevron"
          href="/schedule-audit"
        />
        <NuxtLink class="case-cta__link" to="/nebula">
          Explore Nebula
          <ArrowUpRight :size="16" :stroke-width="2" aria-hidden="true" />
        </NuxtLink>
        <p class="case-cta__proof">
          <span aria-hidden="true" />
          Live in under 15 minutes
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.case-cta {
  position: relative;
  overflow: hidden;
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--ink-950);
  color: #ffffff;
}

.case-cta__glow {
  position: absolute;
  top: -200px;
  right: 40px;
  width: 640px;
  height: 640px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 90, 42, 0.12), transparent 68%);
  pointer-events: none;
}

.case-cta__ring {
  position: absolute;
  top: -60px;
  right: 100px;
  width: 360px;
  height: 360px;
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 50%;
  pointer-events: none;
}

.case-cta__inner {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 48px;
}

.case-cta__copy {
  display: flex;
  max-width: 760px;
  flex-direction: column;
  gap: 20px;
}

.case-cta__eyebrow {
  padding-top: 0;
}

.case-cta__title {
  font-size: clamp(36px, 3.8vw, 48px);
  line-height: 1.12;
}

.case-cta__body {
  max-width: 560px;
  color: #9c9c9c;
  font-size: 15px;
  line-height: 23px;
}

.case-cta__actions {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
}

.case-cta__link {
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

.case-cta__link svg {
  color: var(--accent-500);
  transition: transform 0.24s var(--ease-out);
}

.case-cta__proof {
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
  white-space: nowrap;
}

.case-cta__proof span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--success);
}

@media (hover: hover) {
  .case-cta__link:hover {
    color: var(--accent-soft-text);
  }

  .case-cta__link:hover svg {
    transform: translate(2px, -2px);
  }
}

@media (max-width: 980px) {
  .case-cta__inner {
    align-items: flex-start;
    flex-direction: column;
    gap: 32px;
  }
}

@media (max-width: 760px) {
  .case-cta {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .case-cta__ring {
    right: -160px;
  }
}
</style>
