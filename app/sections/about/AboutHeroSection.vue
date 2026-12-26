<script setup lang="ts">
import { ShieldCheck } from 'lucide-vue-next'
import { aboutGlance } from '~/data/about'
</script>

<template>
  <section class="about-hero" aria-labelledby="about-hero-title">
    <span class="about-hero__glow" aria-hidden="true" />
    <span class="about-hero__ring" aria-hidden="true" />
    <span class="about-hero__grid" aria-hidden="true" />

    <div class="container about-hero__inner">
      <div class="about-hero__copy" v-reveal>
        <p class="about-hero__eyebrow">
          <span aria-hidden="true" />
          ABOUT CORVUS / 01
        </p>
        <h1 id="about-hero-title" class="about-hero__title">
          We build the clarity<br />
          <span>behind calm teams.</span>
        </h1>
        <p class="about-hero__body">
          Corvus exists so security teams can see what matters first, act with evidence and keep
          the business moving. We pair senior advisory with Nebula, our operating layer.
        </p>
        <div class="about-hero__note">
          <span class="about-hero__chip">
            <span aria-hidden="true" />
            Independent since 2021
          </span>
          <span>Senior-led · Remote-first</span>
        </div>
      </div>

      <aside class="about-hero__glance" aria-label="Corvus at a glance" v-reveal="80">
        <div class="about-hero__glance-head">
          <span>AT A GLANCE</span>
          <span>2026</span>
        </div>
        <h2>Small enough to care. Senior enough to matter.</h2>
        <div class="about-hero__rule" aria-hidden="true" />
        <dl>
          <div v-for="row in aboutGlance" :key="row.label">
            <dt>{{ row.label }}</dt>
            <dd>{{ row.value }}</dd>
          </div>
        </dl>
        <div class="about-hero__rule" aria-hidden="true" />
        <p class="about-hero__foot">
          <ShieldCheck :size="15" :stroke-width="1.8" aria-hidden="true" />
          SOC 2 · ISO 27001 · 24/7 response
        </p>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.about-hero {
  position: relative;
  overflow: hidden;
  padding-top: 168px;
  padding-bottom: 80px;
  background: var(--ink-950);
  color: #ffffff;
}

.about-hero__glow {
  position: absolute;
  top: -220px;
  right: 40px;
  width: 760px;
  height: 760px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 90, 42, 0.13), transparent 68%);
  pointer-events: none;
}

.about-hero__ring {
  position: absolute;
  top: 40px;
  right: 120px;
  width: 540px;
  height: 540px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 50%;
  pointer-events: none;
}

.about-hero__grid {
  position: absolute;
  top: 0;
  right: 22%;
  bottom: 0;
  width: 1px;
  background: rgba(255, 255, 255, 0.05);
  pointer-events: none;
}

.about-hero__inner {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 64px;
}

.about-hero__copy {
  display: flex;
  max-width: 780px;
  flex: 1;
  flex-direction: column;
  gap: 24px;
}

.about-hero__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--neutral-400);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.about-hero__eyebrow > span {
  width: 8px;
  height: 8px;
  flex: none;
  border-radius: 2px;
  background: var(--accent-500);
}

.about-hero__title {
  color: #ffffff;
  font-size: clamp(44px, 4.3vw, 62px);
  font-weight: 500;
  letter-spacing: -0.043em;
  line-height: 1.08;
}

.about-hero__title span {
  color: #9c9c9c;
}

.about-hero__body {
  max-width: 560px;
  color: var(--neutral-300);
  font-size: 17px;
  line-height: 26px;
}

.about-hero__note {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 14px;
}

.about-hero__chip {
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
  line-height: 18px;
}

.about-hero__chip > span {
  width: 6px;
  height: 6px;
  border-radius: 2px;
  background: var(--accent-500);
}

.about-hero__note > span:last-child {
  color: var(--neutral-500);
  font-size: 12px;
  line-height: 18px;
}

.about-hero__glance {
  display: flex;
  width: 430px;
  flex: none;
  flex-direction: column;
  gap: 18px;
  padding: 28px;
  border: 1px solid var(--line-dark);
  border-radius: var(--radius-2xl);
  background: var(--ink-700);
}

.about-hero__glance-head {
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

.about-hero__glance-head span:first-child {
  color: var(--accent-500);
}

.about-hero__glance-head span:last-child {
  color: var(--neutral-500);
}

.about-hero__glance h2 {
  color: #ffffff;
  font-size: 22px;
  font-weight: 500;
  letter-spacing: -0.023em;
  line-height: 28px;
}

.about-hero__rule {
  height: 1px;
  background: var(--ink-500);
}

.about-hero__glance dl {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 0;
}

.about-hero__glance dl > div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.about-hero__glance dt {
  color: #dedede;
  font-size: 14px;
  line-height: 21px;
}

.about-hero__glance dd {
  margin: 0;
  color: #9c9c9c;
  font-size: 13px;
  line-height: 20px;
  text-align: right;
}

.about-hero__foot {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #9c9c9c;
  font-size: 12px;
  line-height: 18px;
}

.about-hero__foot svg {
  flex: none;
  color: var(--accent-500);
}

@media (max-width: 1120px) {
  .about-hero {
    padding-top: 150px;
    padding-bottom: 68px;
  }

  .about-hero__inner {
    align-items: stretch;
    flex-direction: column;
    gap: 40px;
  }

  .about-hero__copy {
    max-width: 720px;
  }

  .about-hero__glance {
    width: 100%;
    max-width: 520px;
  }
}

@media (max-width: 760px) {
  .about-hero {
    padding-top: 128px;
    padding-bottom: 56px;
  }

  .about-hero__title {
    font-size: 40px;
  }

  .about-hero__body {
    font-size: 16px;
    line-height: 24px;
  }

  .about-hero__glance {
    padding: 22px;
    border-radius: 24px;
  }
}
</style>
