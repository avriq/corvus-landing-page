<script setup lang="ts">
import type { Component } from 'vue'
import { CircleCheck, ClipboardCheck, MessageCircle, Users } from 'lucide-vue-next'
import { hiringSteps, type HiringStep } from '~/data/careers'

const icons: Record<HiringStep['icon'], Component> = {
  'message-circle': MessageCircle,
  users: Users,
  'clipboard-check': ClipboardCheck,
  'circle-check': CircleCheck
}
</script>

<template>
  <section id="how-we-hire" class="careers-process" aria-labelledby="careers-process-title">
    <div class="container careers-process__inner">
      <div class="careers-process__head" v-reveal>
        <div class="careers-process__heading">
          <p class="careers-process__eyebrow">
            <span aria-hidden="true" />
            HOW WE HIRE
          </p>
          <h2 id="careers-process-title" class="careers-process__title">
            <span>No games.</span>
            <span class="dim">Just good conversations.</span>
          </h2>
        </div>
        <p class="careers-process__intro">
          A short, respectful process. You meet the people you’d work with, see a real problem
          and get a clear answer.
        </p>
      </div>

      <div class="careers-process__grid">
        <article
          v-for="(step, index) in hiringSteps"
          :key="step.index"
          class="careers-process__card"
          v-reveal="index * 60"
        >
          <div class="careers-process__card-top">
            <span class="careers-process__card-index">{{ step.index }}</span>
            <span class="careers-process__card-icon">
              <component :is="icons[step.icon]" :size="18" :stroke-width="1.8" aria-hidden="true" />
            </span>
          </div>
          <div class="careers-process__card-copy">
            <h3>{{ step.title }}</h3>
            <p>{{ step.body }}</p>
          </div>
          <p class="careers-process__card-meta">{{ step.meta }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.careers-process {
  padding-top: 104px;
  padding-bottom: 112px;
  background: var(--paper-100);
  scroll-margin-top: 96px;
}

.careers-process__inner {
  display: flex;
  flex-direction: column;
  gap: 56px;
}

.careers-process__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 48px;
}

.careers-process__heading {
  display: flex;
  max-width: 700px;
  flex-direction: column;
  gap: 18px;
}

.careers-process__eyebrow {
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

.careers-process__eyebrow > span {
  width: 8px;
  height: 8px;
  background: var(--accent-500);
}

.careers-process__title {
  display: flex;
  flex-direction: column;
  margin: 0;
  color: var(--ink-900);
  font-size: clamp(36px, 3.8vw, 48px);
  font-weight: 500;
  letter-spacing: -0.042em;
  line-height: 1.12;
}

.careers-process__title .dim {
  color: var(--neutral-500);
}

.careers-process__intro {
  max-width: 400px;
  margin: 0;
  color: var(--neutral-600);
  font-size: 15px;
  line-height: 24px;
}

.careers-process__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
}

.careers-process__card {
  display: flex;
  min-height: 250px;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  padding: 24px;
  border: 1px solid var(--neutral-100);
  border-radius: var(--radius-xl);
  background: var(--paper-50);
}

.careers-process__card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.careers-process__card-index {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.careers-process__card-icon {
  display: grid;
  width: 36px;
  height: 36px;
  flex: none;
  place-items: center;
  border-radius: 10px;
  background: var(--accent-soft);
  color: var(--accent-500);
}

.careers-process__card-copy {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.careers-process__card-copy h3 {
  margin: 0;
  color: var(--ink-900);
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 26px;
}

.careers-process__card-copy p {
  margin: 0;
  color: var(--neutral-600);
  font-size: 13px;
  line-height: 20px;
}

.careers-process__card-meta {
  margin: 0;
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.05em;
}

@media (max-width: 1080px) {
  .careers-process__head {
    align-items: flex-start;
    flex-direction: column;
    gap: 24px;
  }

  .careers-process__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .careers-process {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .careers-process__inner {
    gap: 40px;
  }

  .careers-process__grid {
    grid-template-columns: 1fr;
  }

  .careers-process__card {
    min-height: 0;
  }
}
</style>
