<script setup lang="ts">
import type { Component } from 'vue'
import { Fingerprint, Gauge, LockKeyhole, Network, Radar, Route } from 'lucide-vue-next'
import { trustPractices, type TrustPractice } from '~/data/trust'

const icons: Record<TrustPractice['icon'], Component> = {
  fingerprint: Fingerprint,
  lock: LockKeyhole,
  radar: Radar,
  route: Route,
  gauge: Gauge,
  network: Network
}
</script>

<template>
  <section id="practices" class="section trust-practices" aria-labelledby="trust-practices-title">
    <span class="trust-practices__glow" aria-hidden="true" />

    <div class="container trust-practices__inner">
      <div class="trust-practices__head" v-reveal>
        <div class="trust-practices__heading">
          <p class="section-label section-label--soft trust-practices__eyebrow">
            <span class="section-label__mark" aria-hidden="true" />
            SECURITY PRACTICES
          </p>
          <h2 id="trust-practices-title" class="section-title trust-practices__title">
            How we protect<br />
            <span class="dim">the platform.</span>
          </h2>
        </div>
        <p class="trust-practices__intro">
          Security is a product requirement at Corvus, not a policy PDF. These are the controls we
          run every day — and can evidence.
        </p>
      </div>

      <div class="trust-practices__grid">
        <article
          v-for="(practice, index) in trustPractices"
          :key="practice.title"
          class="trust-practices__card"
          v-reveal="index * 60"
        >
          <div class="trust-practices__card-top">
            <p>{{ practice.index }}</p>
            <span class="trust-practices__icon">
              <component :is="icons[practice.icon]" :size="20" :stroke-width="1.8" aria-hidden="true" />
            </span>
          </div>
          <div class="trust-practices__copy">
            <h3>{{ practice.title }}</h3>
            <p>{{ practice.body }}</p>
          </div>
          <p class="trust-practices__tag">{{ practice.tag }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.trust-practices {
  position: relative;
  overflow: hidden;
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--ink-950);
  color: #ffffff;
}

.trust-practices__glow {
  position: absolute;
  top: -240px;
  right: 40px;
  width: 640px;
  height: 640px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 90, 42, 0.1), transparent 68%);
  pointer-events: none;
}

.trust-practices__inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 56px;
}

.trust-practices__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 48px;
}

.trust-practices__heading {
  display: flex;
  max-width: 680px;
  flex-direction: column;
  gap: 20px;
}

.trust-practices__eyebrow {
  padding-top: 0;
}

.trust-practices__title {
  font-size: clamp(36px, 3.8vw, 48px);
  line-height: 1.12;
}

.trust-practices__intro {
  max-width: 400px;
  color: #9c9c9c;
  font-size: 15px;
  line-height: 23px;
}

.trust-practices__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

.trust-practices__card {
  display: flex;
  min-height: 236px;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  padding: 24px;
  border: 1px solid var(--line-dark);
  border-radius: var(--radius-xl);
  background: var(--ink-700);
}

.trust-practices__card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.trust-practices__card-top > p {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.trust-practices__icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  flex: none;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
  color: #ffffff;
}

.trust-practices__copy {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.trust-practices__copy h3 {
  color: #ffffff;
  font-size: 18px;
  font-weight: 500;
  letter-spacing: -0.018em;
  line-height: 24px;
}

.trust-practices__copy p {
  color: #9c9c9c;
  font-size: 13px;
  line-height: 20px;
}

.trust-practices__tag {
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

@media (max-width: 1080px) {
  .trust-practices__head {
    align-items: flex-start;
    flex-direction: column;
    gap: 24px;
  }

  .trust-practices__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 760px) {
  .trust-practices {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .trust-practices__inner {
    gap: 40px;
  }

  .trust-practices__grid {
    grid-template-columns: 1fr;
  }

  .trust-practices__card {
    min-height: 0;
    padding: 22px;
    border-radius: 20px;
  }
}
</style>
