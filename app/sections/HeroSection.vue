<script setup lang="ts">
import { ArrowUpRight, Landmark } from 'lucide-vue-next'
import { heroCase } from '~/data/landing'

const gridLines = [57, 71.5, 86]
</script>

<template>
  <section id="hero" class="hero" aria-labelledby="hero-title">
    <div class="hero__bg" aria-hidden="true" />
    <div class="hero__grid" aria-hidden="true">
      <span v-for="left in gridLines" :key="left" :style="{ left: `${left}%` }" />
      <span class="hero__grid-h" />
    </div>
    <div class="hero__signal" aria-hidden="true">
      <span class="hero__ring hero__ring--outer" />
      <span class="hero__ring hero__ring--inner" />
      <span class="hero__core" />
    </div>

    <div class="container hero__inner">
      <div class="hero__copy">
        <p class="hero__eyebrow hero-anim" style="--delay: 0.08s">
          <span class="hero__dot" aria-hidden="true" />
          ENTERPRISE CYBERSECURITY · 24/7 SOC
        </p>
        <h1 id="hero-title" class="hero__title hero-anim" style="--delay: 0.16s">
          Protect your business.<br />
          Stay ahead of threats.
        </h1>
        <p class="hero__lede hero-anim" style="--delay: 0.26s">
          Enterprise-grade cybersecurity solutions designed to secure infrastructure, reduce risk,
          and keep your business moving.
        </p>
      </div>

      <div class="hero__actions hero-anim" style="--delay: 0.38s">
        <SplitButton
          label="Schedule audit"
          tone="light"
          size="lg"
          icon="chevron"
          href="/schedule-audit"
        />
        <p class="status-chip">
          <span class="status-chip__dot" aria-hidden="true" />
          Threat level: monitored
        </p>
      </div>

      <div class="hero__feature hero-anim" style="--delay: 0.5s">
        <div class="hero__thumb" aria-hidden="true">
          <Landmark :size="22" :stroke-width="1.8" />
          <div class="hero__thumb-meta">
            <span>FEATURED CASE</span>
            <span>{{ heroCase.meta }}</span>
          </div>
        </div>
        <NuxtLink class="hero__case" :to="heroCase.href">
          <div class="hero__case-copy">
            <span class="hero__case-kicker">{{ heroCase.kicker }}</span>
            <span class="hero__case-title">{{ heroCase.title }}</span>
          </div>
          <span class="hero__case-result">{{ heroCase.result }}</span>
          <span class="hero__case-link">
            {{ heroCase.cta }}
            <span class="hero__case-arrow" aria-hidden="true">
              <ArrowUpRight :size="13" :stroke-width="2" />
            </span>
          </span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  display: flex;
  min-height: 720px;
  min-height: max(720px, 100vh);
  min-height: max(720px, 100svh);
  overflow: hidden;
  background: #17120f;
  color: #ffffff;
}

.hero__bg {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(520px 520px at 72% 48%, rgba(255, 90, 42, 0.3), transparent 66%),
    radial-gradient(360px 300px at 90% 80%, rgba(255, 138, 76, 0.16), transparent 72%),
    linear-gradient(112deg, #060606 0%, #0d0907 42%, #1e120c 72%, #0b0908 100%);
}

.hero__grid {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.hero__grid > span {
  position: absolute;
  top: 96px;
  bottom: 0;
  width: 1px;
  background: rgba(255, 255, 255, 0.06);
}

.hero__grid > span.hero__grid-h {
  top: 72.6%;
  left: 0;
  right: 0;
  bottom: auto;
  width: auto;
  height: 1px;
}

.hero__signal {
  position: absolute;
  z-index: 0;
  top: clamp(100px, 14vh, 160px);
  right: 100px;
  width: 620px;
  aspect-ratio: 1;
  pointer-events: none;
}

.hero__ring {
  position: absolute;
  border-radius: 50%;
}

.hero__ring--outer {
  inset: 0;
  border: 1px solid rgba(255, 255, 255, 0.12);
}

.hero__ring--inner {
  inset: 19.35%;
  border: 1px solid rgba(255, 90, 42, 0.3);
}

.hero__core {
  position: absolute;
  inset: 39.5%;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(255, 138, 76, 0.95) 0%,
    rgba(255, 77, 26, 0.75) 45%,
    rgba(255, 77, 26, 0) 72%
  );
  filter: blur(4px);
}

.hero__inner {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(360px, 480px);
  grid-template-rows: auto auto;
  align-content: center;
  align-items: start;
  column-gap: 40px;
  row-gap: 28px;
  min-height: 720px;
  min-height: max(720px, 100vh);
  min-height: max(720px, 100svh);
  padding-top: 132px;
  padding-bottom: 48px;
}

.hero__copy {
  display: flex;
  grid-column: 1;
  grid-row: 1;
  flex-direction: column;
  gap: 20px;
  max-width: 800px;
}

.hero__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  width: fit-content;
  padding: 6px 12px;
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.06em;
  line-height: 16px;
}

.hero__dot {
  width: 6px;
  height: 6px;
  flex: none;
  border-radius: 50%;
  background: var(--accent-500);
}

.hero__title {
  color: #ffffff;
  font-size: clamp(44px, 4.3vw, 62px);
  font-weight: 500;
  letter-spacing: -0.043em;
  line-height: 1.08;
}

.hero__lede {
  max-width: 520px;
  color: #e9e4e0;
  font-size: 18px;
  line-height: 27px;
}

.hero__actions {
  display: flex;
  grid-column: 1;
  grid-row: 2;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
}

.status-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 14px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.06);
  color: #ffffff;
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
  white-space: nowrap;
}

.status-chip__dot {
  width: 7px;
  height: 7px;
  flex: none;
  border-radius: 50%;
  background: var(--success);
  box-shadow: 0 0 0 3px rgba(123, 242, 168, 0.14);
}

.hero__feature {
  display: flex;
  grid-column: 2;
  grid-row: 1 / span 2;
  align-self: center;
  justify-self: end;
  align-items: stretch;
  gap: 12px;
  max-width: 100%;
  translate: 0 0;
  transition:
    gap 0.32s var(--ease-out),
    translate 0.32s var(--ease-out);
}

.hero__thumb {
  display: flex;
  width: 168px;
  min-height: 126px;
  flex: none;
  flex-direction: column;
  justify-content: space-between;
  padding: 18px 20px;
  overflow: hidden;
  border-radius: 20px;
  transition: border-radius 0.32s var(--ease-out);
  background:
    radial-gradient(120px 120px at 82% 22%, rgba(255, 210, 166, 0.82), transparent 70%),
    linear-gradient(135deg, #d7471c 0%, #1a0b08 55%, #7e2a16 100%);
  color: #ffffff;
}

.hero__thumb-meta {
  display: flex;
  flex-direction: column;
  gap: 3px;
  font-family: var(--font-mono);
  font-weight: 500;
  letter-spacing: 0.04em;
}

.hero__thumb-meta span:first-child {
  color: var(--accent-soft-text);
  font-size: 9px;
  letter-spacing: 0.06em;
}

.hero__thumb-meta span:last-child {
  font-size: 11px;
}

.hero__case {
  display: flex;
  width: 300px;
  min-height: 160px;
  flex-direction: column;
  gap: 10px;
  padding: 18px;
  border-radius: 22px;
  background: var(--paper-100);
  color: var(--ink-900);
  text-decoration: none;
  transition:
    border-radius 0.32s var(--ease-out),
    box-shadow 0.32s var(--ease-out);
}

.hero__case-copy {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.hero__case-kicker {
  color: var(--accent-700);
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 500;
  line-height: 13px;
  letter-spacing: 0.06em;
}

.hero__case-title {
  font-size: 17px;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 22px;
}

.hero__case-result {
  color: var(--neutral-600);
  font-size: 11px;
  line-height: 16px;
}

.hero__case-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
  font-size: 12px;
  font-weight: 500;
}

.hero__case-arrow {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--ink-900);
  color: #ffffff;
  transition: transform 0.28s var(--ease-out);
}

.hero-anim {
  opacity: 0;
  transform: translate3d(0, 18px, 0);
  animation: hero-in 0.9s var(--ease-out) forwards;
  animation-delay: var(--delay, 0s);
}

@keyframes hero-in {
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@media (hover: hover) {
  .hero__feature:hover {
    gap: 0;
    translate: 0 -3px;
  }

  .hero__feature:hover .hero__thumb {
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  }

  .hero__feature:hover .hero__case {
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.32);
    transform: none;
  }

  .hero__feature:hover .hero__case-arrow {
    transform: translate(2px, -2px);
  }
}

@media (max-width: 1320px) {
  .hero {
    min-height: 760px;
    min-height: max(760px, 100vh);
    min-height: max(760px, 100svh);
  }

  .hero__feature {
    align-self: flex-start;
  }

  .hero__inner {
    display: flex;
    min-height: 760px;
    min-height: max(760px, 100vh);
    min-height: max(760px, 100svh);
    flex-direction: column;
    justify-content: center;
    gap: 24px;
  }
}

@media (max-width: 1100px) {
  .hero__signal {
    top: 14%;
    right: 2vw;
    width: min(54vw, 560px);
    opacity: 0.8;
  }
}

@media (max-width: 760px) {
  .hero {
    min-height: 100vh;
    min-height: 100svh;
  }

  .hero__signal {
    top: 12%;
    right: -22%;
    width: 78vw;
    opacity: 0.55;
  }

  .hero__inner {
    min-height: 100vh;
    min-height: 100svh;
    gap: 22px;
    padding-top: 132px;
    padding-bottom: 40px;
  }

  .hero__copy {
    gap: 16px;
  }

  .hero__lede {
    font-size: 16px;
    line-height: 24px;
  }

  .hero__feature {
    flex-wrap: wrap;
    gap: 10px;
  }

  .hero__thumb {
    width: 144px;
    height: 108px;
    padding: 15px 16px;
    border-radius: 18px;
  }

  .hero__case {
    flex: 1;
    min-width: 190px;
    min-height: 108px;
    padding: 15px 16px;
    border-radius: 18px;
  }

  .hero__case-title {
    font-size: 15px;
    line-height: 20px;
  }
}

@media (max-width: 420px) {
  .hero__title {
    font-size: 40px;
  }

  .hero__actions {
    align-items: flex-start;
    flex-direction: column;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-anim {
    opacity: 1;
    transform: none;
    animation: none;
  }
}
</style>
