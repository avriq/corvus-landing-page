<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
</script>

<template>
  <section id="insights-cta" class="section insights-cta" aria-labelledby="insights-cta-title">
    <span class="insights-cta__glow" aria-hidden="true" />
    <span class="insights-cta__ring" aria-hidden="true" />

    <div class="container insights-cta__inner">
      <div class="insights-cta__copy" v-reveal>
        <p class="section-label section-label--soft insights-cta__eyebrow">
          <span class="section-label__mark" aria-hidden="true" />
          THE CORVUS BRIEF
        </p>
        <h2 id="insights-cta-title" class="section-title insights-cta__title">
          Turn field notes into<br />
          <span class="dim">fewer surprises.</span>
        </h2>
        <p class="insights-cta__body">
          Get one practical security idea twice a month — or bring us the environment you’re
          trying to see clearly.
        </p>
      </div>

      <div class="insights-cta__actions" v-reveal="80">
        <SplitButton
          label="Subscribe to the brief"
          tone="light"
          size="lg"
          icon="chevron"
          href="#brief"
        />
        <NuxtLink class="insights-cta__link" to="/schedule-audit">
          Schedule audit
          <ArrowUpRight :size="16" :stroke-width="2" aria-hidden="true" />
        </NuxtLink>
        <p class="insights-cta__proof">
          <span aria-hidden="true" />
          Twice a month · Unsubscribe anytime
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.insights-cta {
  position: relative;
  overflow: hidden;
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--ink-950);
  color: #ffffff;
}

.insights-cta__glow {
  position: absolute;
  top: -200px;
  right: 40px;
  width: 640px;
  height: 640px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 90, 42, 0.12), transparent 68%);
  pointer-events: none;
}

.insights-cta__ring {
  position: absolute;
  top: -60px;
  right: 100px;
  width: 360px;
  height: 360px;
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 50%;
  pointer-events: none;
}

.insights-cta__inner {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 48px;
}

.insights-cta__copy {
  display: flex;
  max-width: 760px;
  flex-direction: column;
  gap: 20px;
}

.insights-cta__eyebrow {
  padding-top: 0;
}

.insights-cta__title {
  font-size: clamp(36px, 3.8vw, 48px);
  line-height: 1.12;
}

.insights-cta__body {
  max-width: 560px;
  color: #9c9c9c;
  font-size: 15px;
  line-height: 23px;
}

.insights-cta__actions {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
}

.insights-cta__link {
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

.insights-cta__link svg {
  color: var(--accent-500);
  transition: transform 0.24s var(--ease-out);
}

.insights-cta__proof {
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

.insights-cta__proof span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--success);
}

@media (hover: hover) {
  .insights-cta__link:hover {
    color: var(--accent-soft-text);
  }

  .insights-cta__link:hover svg {
    transform: translate(2px, -2px);
  }
}

@media (max-width: 980px) {
  .insights-cta__inner {
    align-items: flex-start;
    flex-direction: column;
    gap: 32px;
  }
}

@media (max-width: 760px) {
  .insights-cta {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .insights-cta__ring {
    right: -160px;
  }
}
</style>
