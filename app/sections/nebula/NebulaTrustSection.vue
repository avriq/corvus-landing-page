<script setup lang="ts">
import type { Component } from 'vue'
import {
  ArrowUpRight,
  BadgeCheck,
  Gauge,
  LockKeyhole,
  PlugZap
} from 'lucide-vue-next'
import { trustCards, type TrustCard } from '~/data/nebula'

const icons: Record<TrustCard['icon'], Component> = {
  agentless: PlugZap,
  data: LockKeyhole,
  scrutiny: BadgeCheck,
  scale: Gauge
}

const badges = ['SOC 2 TYPE II', 'ISO 27001', 'GDPR', 'SSO / SCIM']
</script>

<template>
  <section id="trust" class="section ntrust" aria-labelledby="nebula-trust-title">
    <span class="ntrust__glow" aria-hidden="true" />

    <div class="container ntrust__grid">
      <div class="ntrust__copy" v-reveal>
        <p class="section-label section-label--soft ntrust__eyebrow">
          <span class="section-label__mark" aria-hidden="true" />
          DEPLOYMENT &amp; TRUST
        </p>
        <h2 id="nebula-trust-title" class="section-title ntrust__title">
          Live in days.<br />
          <span class="dim">Governed from day one.</span>
        </h2>
        <p class="ntrust__body">
          Connect read-only, prove value in the first week, then widen access with policy-backed
          controls and a complete audit trail.
        </p>
        <ul class="ntrust__badges" aria-label="Certifications and controls">
          <li v-for="badge in badges" :key="badge">{{ badge }}</li>
        </ul>
        <NuxtLink class="ntrust__link" to="/privacy#trust">
          Review security posture
          <ArrowUpRight :size="16" :stroke-width="2" aria-hidden="true" />
        </NuxtLink>
      </div>

      <div class="ntrust__grid-cards">
        <article
          v-for="(card, index) in trustCards"
          :key="card.title"
          class="ntrust__card"
          v-reveal="index * 70"
        >
          <div class="ntrust__card-top">
            <span class="ntrust__icon">
              <component :is="icons[card.icon]" :size="20" :stroke-width="1.8" />
            </span>
            <span class="ntrust__tag">{{ card.tag }}</span>
          </div>
          <div class="ntrust__card-copy">
            <h3>{{ card.title }}</h3>
            <p>{{ card.body }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ntrust {
  position: relative;
  overflow: hidden;
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--ink-950);
}

.ntrust__glow {
  position: absolute;
  top: -240px;
  right: 40px;
  width: 640px;
  height: 640px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 90, 42, 0.1), transparent 68%);
  pointer-events: none;
}

.ntrust__grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 520px) minmax(0, 784px);
  gap: 48px;
  align-items: center;
}

.ntrust__copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
}

.ntrust__eyebrow {
  padding-top: 0;
}

.ntrust__title {
  color: #ffffff;
  font-size: clamp(36px, 3.8vw, 48px);
  line-height: 1.12;
}

.ntrust__body {
  max-width: 470px;
  color: var(--neutral-400);
  font-size: 15px;
  line-height: 23px;
}

.ntrust__badges {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.ntrust__badges li {
  display: inline-flex;
  height: 32px;
  align-items: center;
  padding: 0 12px;
  border: 1px solid var(--line-dark);
  border-radius: var(--radius-full);
  background: var(--ink-700);
  color: #dedede;
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.ntrust__link {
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

.ntrust__link :deep(svg) {
  color: var(--accent-500);
  transition: transform 0.24s var(--ease-out);
}

.ntrust__grid-cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.ntrust__card {
  display: flex;
  min-height: 200px;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  padding: 24px;
  border: 1px solid var(--line-dark);
  border-radius: var(--radius-xl);
  background: var(--ink-700);
}

.ntrust__card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.ntrust__icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  flex: none;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
  color: #ffffff;
}

.ntrust__tag {
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
  text-align: right;
}

.ntrust__card-copy {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ntrust__card h3 {
  color: #ffffff;
  font-size: 18px;
  font-weight: 500;
  letter-spacing: -0.018em;
  line-height: 24px;
}

.ntrust__card p {
  color: #9c9c9c;
  font-size: 13px;
  line-height: 20px;
}

@media (hover: hover) {
  .ntrust__link:hover {
    color: var(--accent-soft-text);
  }

  .ntrust__link:hover :deep(svg) {
    transform: translate(2px, -2px);
  }
}

@media (max-width: 1120px) {
  .ntrust__grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .ntrust__copy {
    max-width: 620px;
  }
}

@media (max-width: 760px) {
  .ntrust {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .ntrust__grid-cards {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .ntrust__card {
    min-height: 0;
    padding: 22px;
    border-radius: 20px;
  }
}
</style>
