<script setup lang="ts">
import type { Component } from 'vue'
import { CircleCheck, Fingerprint, Gauge, ScanSearch } from 'lucide-vue-next'
import { aboutValues, type AboutValue } from '~/data/about'

const icons: Record<AboutValue['icon'], Component> = {
  scan: ScanSearch,
  fingerprint: Fingerprint,
  gauge: Gauge,
  check: CircleCheck
}
</script>

<template>
  <section id="values" class="section about-values" aria-labelledby="about-values-title">
    <span class="about-values__glow" aria-hidden="true" />

    <div class="container about-values__inner">
      <div class="about-values__head" v-reveal>
        <div class="about-values__heading">
          <p class="section-label section-label--soft about-values__eyebrow">
            <span class="section-label__mark" aria-hidden="true" />
            HOW WE WORK
          </p>
          <h2 id="about-values-title" class="section-title about-values__title">
            Principles for<br />
            <span class="dim">the hard days.</span>
          </h2>
        </div>
        <p class="about-values__intro">
          They shape who we hire, how we scope an engagement and when we tell a client the
          uncomfortable truth.
        </p>
      </div>

      <div class="about-values__grid">
        <article
          v-for="(value, index) in aboutValues"
          :key="value.title"
          class="about-values__card"
          v-reveal="index * 60"
        >
          <div class="about-values__card-top">
            <p>{{ value.index }}</p>
            <span class="about-values__icon">
              <component :is="icons[value.icon]" :size="20" :stroke-width="1.8" aria-hidden="true" />
            </span>
          </div>
          <div class="about-values__copy">
            <h3>{{ value.title }}</h3>
            <p>{{ value.body }}</p>
          </div>
          <p class="about-values__tag">{{ value.tag }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-values {
  position: relative;
  overflow: hidden;
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--ink-950);
  color: #ffffff;
}

.about-values__glow {
  position: absolute;
  top: -240px;
  right: 40px;
  width: 640px;
  height: 640px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 90, 42, 0.1), transparent 68%);
  pointer-events: none;
}

.about-values__inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 56px;
}

.about-values__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 48px;
}

.about-values__heading {
  display: flex;
  max-width: 680px;
  flex-direction: column;
  gap: 20px;
}

.about-values__eyebrow {
  padding-top: 0;
}

.about-values__title {
  font-size: clamp(36px, 3.8vw, 48px);
  line-height: 1.12;
}

.about-values__intro {
  max-width: 400px;
  color: #9c9c9c;
  font-size: 15px;
  line-height: 23px;
}

.about-values__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
}

.about-values__card {
  display: flex;
  min-height: 300px;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  padding: 24px;
  border: 1px solid var(--line-dark);
  border-radius: var(--radius-xl);
  background: var(--ink-700);
}

.about-values__card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.about-values__card-top > p {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.about-values__icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  flex: none;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
  color: #ffffff;
}

.about-values__copy {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.about-values__copy h3 {
  color: #ffffff;
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 26px;
}

.about-values__copy p {
  color: #9c9c9c;
  font-size: 13px;
  line-height: 20px;
}

.about-values__tag {
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

@media (max-width: 1080px) {
  .about-values__head {
    align-items: flex-start;
    flex-direction: column;
    gap: 24px;
  }

  .about-values__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 760px) {
  .about-values {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .about-values__inner {
    gap: 40px;
  }

  .about-values__grid {
    grid-template-columns: 1fr;
  }

  .about-values__card {
    min-height: 0;
    padding: 22px;
    border-radius: 20px;
  }
}
</style>
