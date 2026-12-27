<script setup lang="ts">
import type { Component } from 'vue'
import { Compass, Lightbulb, Users } from 'lucide-vue-next'
import { careerValues, type CareerValue } from '~/data/careers'

const icons: Record<CareerValue['icon'], Component> = {
  compass: Compass,
  lightbulb: Lightbulb,
  users: Users
}
</script>

<template>
  <section id="why-corvus" class="careers-values" aria-labelledby="careers-values-title">
    <div class="container careers-values__inner">
      <div class="careers-values__head" v-reveal>
        <div class="careers-values__heading">
          <p class="careers-values__eyebrow">
            <span aria-hidden="true" />
            WHY CORVUS
          </p>
          <h2 id="careers-values-title" class="careers-values__title">
            <span>Small team.</span>
            <span class="dim">Senior work.</span>
          </h2>
        </div>
        <p class="careers-values__intro">
          We stay intentionally small. That means less hierarchy, closer client work and more
          trust placed in the people doing the job.
        </p>
      </div>

      <div class="careers-values__grid">
        <article
          v-for="(value, index) in careerValues"
          :key="value.title"
          class="careers-values__card"
          v-reveal="index * 60"
        >
          <div class="careers-values__card-top">
            <span class="careers-values__card-tag">{{ value.index }}</span>
            <span class="careers-values__card-icon">
              <component :is="icons[value.icon]" :size="18" :stroke-width="1.8" aria-hidden="true" />
            </span>
          </div>
          <div class="careers-values__card-copy">
            <h3>{{ value.title }}</h3>
            <p>{{ value.body }}</p>
          </div>
          <div class="careers-values__card-foot">
            <span aria-hidden="true" />
            <p>{{ value.footer }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.careers-values {
  padding-top: 104px;
  padding-bottom: 112px;
  background: var(--paper-100);
}

.careers-values__inner {
  display: flex;
  flex-direction: column;
  gap: 56px;
}

.careers-values__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 48px;
}

.careers-values__heading {
  display: flex;
  max-width: 680px;
  flex-direction: column;
  gap: 18px;
}

.careers-values__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  color: var(--ink-900);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.careers-values__eyebrow > span {
  width: 8px;
  height: 8px;
  background: var(--accent-500);
}

.careers-values__title {
  display: flex;
  flex-direction: column;
  margin: 0;
  color: var(--ink-900);
  font-size: clamp(36px, 3.8vw, 48px);
  font-weight: 500;
  letter-spacing: -0.042em;
  line-height: 1.12;
}

.careers-values__title .dim {
  color: var(--neutral-500);
}

.careers-values__intro {
  max-width: 400px;
  margin: 0;
  color: var(--neutral-600);
  font-size: 15px;
  line-height: 24px;
}

.careers-values__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 25px;
}

.careers-values__card {
  display: flex;
  min-height: 320px;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  padding: 28px;
  border: 1px solid var(--neutral-100);
  border-radius: var(--radius-2xl);
  background: var(--paper-50);
}

.careers-values__card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.careers-values__card-tag {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.careers-values__card-icon {
  display: grid;
  width: 40px;
  height: 40px;
  flex: none;
  place-items: center;
  border-radius: 12px;
  background: var(--accent-soft);
  color: var(--accent-500);
}

.careers-values__card-copy {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.careers-values__card-copy h3 {
  margin: 0;
  color: var(--ink-900);
  font-size: 24px;
  font-weight: 500;
  letter-spacing: -0.023em;
  line-height: 30px;
}

.careers-values__card-copy p {
  margin: 0;
  color: var(--neutral-600);
  font-size: 14px;
  line-height: 22px;
}

.careers-values__card-foot {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.careers-values__card-foot > span {
  width: 100%;
  height: 1px;
  background: var(--neutral-200);
}

.careers-values__card-foot p {
  margin: 0;
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.05em;
}

@media (max-width: 1000px) {
  .careers-values__head {
    align-items: flex-start;
    flex-direction: column;
    gap: 24px;
  }

  .careers-values__grid {
    grid-template-columns: 1fr;
  }

  .careers-values__card {
    min-height: 0;
  }
}

@media (max-width: 760px) {
  .careers-values {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .careers-values__inner {
    gap: 40px;
  }

  .careers-values__card {
    padding: 24px;
    border-radius: 24px;
  }
}
</style>
