<script setup lang="ts">
import type { Component } from 'vue'
import {
  KeyRound,
  Layers,
  Radar,
  Route,
  ScrollText,
  ShieldCheck
} from 'lucide-vue-next'
import type { CaseApproachStep, CaseDetail } from '~/data/cases'

defineProps<{
  study: CaseDetail
}>()

const icons: Record<CaseApproachStep['icon'], Component> = {
  radar: Radar,
  route: Route,
  shield: ShieldCheck,
  scroll: ScrollText,
  layers: Layers,
  key: KeyRound
}
</script>

<template>
  <section id="approach" class="section case-approach" aria-labelledby="case-approach-title">
    <span class="case-approach__glow" aria-hidden="true" />

    <div class="container case-approach__inner">
      <div class="case-approach__head" v-reveal>
        <div class="case-approach__heading">
          <p class="section-label section-label--soft case-approach__eyebrow">
            <span class="section-label__mark" aria-hidden="true" />
            THE APPROACH
          </p>
          <h2 id="case-approach-title" class="section-title case-approach__title">
            {{ study.approach.titleLines[0] }}<br />
            <span class="dim">{{ study.approach.titleLines[1] }}</span>
          </h2>
        </div>
        <p class="case-approach__intro">{{ study.approach.intro }}</p>
      </div>

      <div class="case-approach__steps">
        <article
          v-for="(step, index) in study.approach.steps"
          :key="step.title"
          class="case-approach__card"
          v-reveal="index * 70"
        >
          <div class="case-approach__card-top">
            <p class="case-approach__index">{{ step.index }}</p>
            <span class="case-approach__icon">
              <component :is="icons[step.icon]" :size="20" :stroke-width="1.8" aria-hidden="true" />
            </span>
          </div>
          <div class="case-approach__copy">
            <h3>{{ step.title }}</h3>
            <p>{{ step.body }}</p>
          </div>
          <p class="case-approach__tag">{{ step.tag }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.case-approach {
  position: relative;
  overflow: hidden;
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--ink-950);
  color: #ffffff;
}

.case-approach__glow {
  position: absolute;
  top: -240px;
  right: 40px;
  width: 640px;
  height: 640px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 90, 42, 0.1), transparent 68%);
  pointer-events: none;
}

.case-approach__inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 56px;
}

.case-approach__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 48px;
}

.case-approach__heading {
  display: flex;
  max-width: 680px;
  flex-direction: column;
  gap: 20px;
}

.case-approach__eyebrow {
  padding-top: 0;
}

.case-approach__title {
  font-size: clamp(36px, 3.8vw, 48px);
  line-height: 1.12;
}

.case-approach__intro {
  max-width: 400px;
  color: #9c9c9c;
  font-size: 15px;
  line-height: 23px;
}

.case-approach__steps {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
}

.case-approach__card {
  display: flex;
  min-height: 300px;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;
  padding: 24px;
  border: 1px solid var(--line-dark);
  border-radius: var(--radius-xl);
  background: var(--ink-700);
}

.case-approach__card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.case-approach__index {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.case-approach__icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  flex: none;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
  color: #ffffff;
}

.case-approach__copy {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 12px;
}

.case-approach__copy h3 {
  color: #ffffff;
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 26px;
}

.case-approach__copy p {
  color: #9c9c9c;
  font-size: 13px;
  line-height: 20px;
}

.case-approach__tag {
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

@media (max-width: 1120px) {
  .case-approach__head {
    align-items: flex-start;
    flex-direction: column;
    gap: 24px;
  }

  .case-approach__steps {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 760px) {
  .case-approach {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .case-approach__inner {
    gap: 40px;
  }

  .case-approach__steps {
    grid-template-columns: 1fr;
  }

  .case-approach__card {
    min-height: 0;
  }
}
</style>
