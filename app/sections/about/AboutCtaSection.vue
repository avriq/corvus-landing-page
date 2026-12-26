<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
</script>

<template>
  <section id="about-cta" class="section about-cta" aria-labelledby="about-cta-title">
    <span class="about-cta__glow" aria-hidden="true" />
    <span class="about-cta__ring" aria-hidden="true" />

    <div class="container about-cta__inner">
      <div class="about-cta__copy" v-reveal>
        <p class="section-label section-label--soft about-cta__eyebrow">
          <span class="section-label__mark" aria-hidden="true" />
          WORK WITH CORVUS
        </p>
        <h2 id="about-cta-title" class="section-title about-cta__title">
          Make security calmer.<br />
          <span class="dim">Make it count.</span>
        </h2>
        <p class="about-cta__body">
          Bring us the environment that keeps you up at night. We’ll bring senior practitioners,
          Nebula and a plan your team can run.
        </p>
      </div>

      <div class="about-cta__actions" v-reveal="80">
        <SplitButton
          label="Schedule audit"
          tone="light"
          size="lg"
          icon="chevron"
          href="/schedule-audit"
        />
        <a class="about-cta__link" href="mailto:careers@corvus.security?subject=Open%20roles">
          See open roles
          <ArrowUpRight :size="16" :stroke-width="2" aria-hidden="true" />
        </a>
        <p class="about-cta__proof">
          <span aria-hidden="true" />
          48 specialists · 6 countries
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-cta {
  position: relative;
  overflow: hidden;
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--ink-950);
  color: #ffffff;
}

.about-cta__glow {
  position: absolute;
  top: -200px;
  right: 40px;
  width: 640px;
  height: 640px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 90, 42, 0.12), transparent 68%);
  pointer-events: none;
}

.about-cta__ring {
  position: absolute;
  top: -60px;
  right: 100px;
  width: 360px;
  height: 360px;
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 50%;
  pointer-events: none;
}

.about-cta__inner {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 48px;
}

.about-cta__copy {
  display: flex;
  max-width: 760px;
  flex-direction: column;
  gap: 20px;
}

.about-cta__eyebrow {
  padding-top: 0;
}

.about-cta__title {
  font-size: clamp(36px, 3.8vw, 48px);
  line-height: 1.12;
}

.about-cta__body {
  max-width: 560px;
  color: #9c9c9c;
  font-size: 15px;
  line-height: 23px;
}

.about-cta__actions {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
}

.about-cta__link {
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

.about-cta__link svg {
  color: var(--accent-500);
  transition: transform 0.24s var(--ease-out);
}

.about-cta__proof {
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

.about-cta__proof span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--success);
}

@media (hover: hover) {
  .about-cta__link:hover {
    color: #ffd7c9;
  }

  .about-cta__link:hover svg {
    transform: translate(2px, -2px);
  }
}

@media (max-width: 980px) {
  .about-cta__inner {
    align-items: flex-start;
    flex-direction: column;
    gap: 32px;
  }
}

@media (max-width: 760px) {
  .about-cta {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .about-cta__ring {
    right: -160px;
  }
}
</style>
