<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
</script>

<template>
  <section id="services-cta" class="services-cta" aria-labelledby="services-cta-title">
    <span class="services-cta__glow" aria-hidden="true" />
    <span class="services-cta__ring" aria-hidden="true" />

    <div class="container services-cta__inner">
      <div class="services-cta__copy" v-reveal>
        <p class="section-label section-label--soft services-cta__eyebrow">
          <span class="section-label__mark" aria-hidden="true" />
          THE NEXT STEP
        </p>
        <h2 id="services-cta-title" class="services-cta__title">
          Bring us the environment<br />
          <span class="dim">that keeps you up at night.</span>
        </h2>
        <p class="services-cta__body">
          A 30-minute audit is enough to scope the risk, the right practice and the first move.
          No pitch deck required.
        </p>
      </div>

      <div class="services-cta__actions" v-reveal="80">
        <SplitButton
          label="Schedule audit"
          tone="light"
          size="lg"
          icon="chevron"
          href="/schedule-audit"
        />
        <NuxtLink class="services-cta__link" to="/cases">
          Explore cases
          <ArrowUpRight :size="16" :stroke-width="2" aria-hidden="true" />
        </NuxtLink>
        <p class="services-cta__proof">
          <span aria-hidden="true" />
          SOC 2 · ISO 27001 · 24/7 coverage
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services-cta {
  position: relative;
  overflow: hidden;
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--ink-950);
  color: #ffffff;
}

.services-cta__glow {
  position: absolute;
  top: -200px;
  right: 40px;
  width: 640px;
  height: 640px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 90, 42, 0.12), transparent 68%);
  pointer-events: none;
}

.services-cta__ring {
  position: absolute;
  top: -60px;
  right: 100px;
  width: 360px;
  height: 360px;
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 50%;
  pointer-events: none;
}

.services-cta__inner {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 48px;
}

.services-cta__copy {
  display: flex;
  max-width: 760px;
  flex-direction: column;
  gap: 20px;
}

.services-cta__eyebrow {
  padding-top: 0;
}

.services-cta__title {
  margin: 0;
  color: #ffffff;
  font-size: clamp(36px, 3.8vw, 48px);
  font-weight: 500;
  letter-spacing: -0.042em;
  line-height: 1.12;
}

.services-cta__title .dim {
  color: #9c9c9c;
}

.services-cta__body {
  max-width: 560px;
  margin: 0;
  color: #9c9c9c;
  font-size: 15px;
  line-height: 23px;
}

.services-cta__actions {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
}

.services-cta__link {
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

.services-cta__link svg {
  color: var(--accent-500);
  transition: transform 0.24s var(--ease-out);
}

.services-cta__proof {
  display: inline-flex;
  min-height: 32px;
  align-items: center;
  gap: 8px;
  margin: 0;
  padding: 0 12px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.06);
  color: #ffffff;
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
}

.services-cta__proof span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--success);
}

@media (hover: hover) {
  .services-cta__link:hover {
    color: var(--accent-soft-text);
  }

  .services-cta__link:hover svg {
    transform: translate(2px, -2px);
  }
}

@media (max-width: 980px) {
  .services-cta__inner {
    align-items: flex-start;
    flex-direction: column;
    gap: 32px;
  }
}

@media (max-width: 760px) {
  .services-cta {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .services-cta__ring {
    right: -160px;
  }
}
</style>
