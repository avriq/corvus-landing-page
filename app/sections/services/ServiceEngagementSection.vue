<script setup lang="ts">
import { LockKeyhole } from 'lucide-vue-next'
import type { ServiceDetail } from '~/data/services'

defineProps<{
  service: ServiceDetail
}>()
</script>

<template>
  <section id="engagement" class="section service-engagement" aria-labelledby="service-engagement-title">
    <span class="service-engagement__glow" aria-hidden="true" />

    <div class="container service-engagement__grid">
      <div class="service-engagement__intro" v-reveal>
        <p class="section-label section-label--soft service-engagement__eyebrow">
          <span class="section-label__mark" aria-hidden="true" />
          HOW IT RUNS
        </p>
        <h2 id="service-engagement-title" class="section-title service-engagement__title">
          {{ service.engagementSection.titleLines[0] }}<br />
          <span class="dim">{{ service.engagementSection.titleLines[1] }}</span>
        </h2>
        <p class="service-engagement__body">{{ service.engagementSection.body }}</p>
        <p class="service-engagement__note">
          <LockKeyhole :size="17" :stroke-width="1.8" aria-hidden="true" />
          <span>{{ service.engagementSection.note }}</span>
        </p>
      </div>

      <ol class="service-engagement__phases">
        <li
          v-for="(phase, index) in service.engagementSection.phases"
          :key="phase.index"
          class="service-engagement__phase"
          v-reveal="index * 70"
        >
          <span class="service-engagement__phase-index">{{ phase.index }}</span>
          <div class="service-engagement__phase-copy">
            <h3>{{ phase.title }}</h3>
            <p>{{ phase.body }}</p>
          </div>
          <span class="service-engagement__phase-tag">{{ phase.tag }}</span>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.service-engagement {
  position: relative;
  overflow: hidden;
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--ink-950);
  color: #ffffff;
}

.service-engagement__glow {
  position: absolute;
  top: -220px;
  left: -180px;
  width: 640px;
  height: 640px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 90, 42, 0.1), transparent 68%);
  pointer-events: none;
}

.service-engagement__grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 520px) minmax(0, 1fr);
  gap: 64px;
  align-items: start;
}

.service-engagement__intro {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
}

.service-engagement__eyebrow {
  padding-top: 0;
}

.service-engagement__title {
  font-size: clamp(36px, 3.8vw, 48px);
  line-height: 1.12;
}

.service-engagement__body {
  max-width: 460px;
  color: #9c9c9c;
  font-size: 15px;
  line-height: 23px;
}

.service-engagement__note {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 18px;
  border: 1px solid var(--line-dark);
  border-radius: 16px;
  background: var(--ink-700);
  color: #dedede;
  font-size: 13px;
  line-height: 20px;
}

.service-engagement__note svg {
  flex: none;
  color: var(--accent-500);
}

.service-engagement__phases {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.service-engagement__phase {
  display: flex;
  align-items: flex-start;
  gap: 24px;
  padding: 24px;
  border: 1px solid var(--line-dark);
  border-radius: var(--radius-xl);
  background: var(--ink-700);
}

.service-engagement__phase-index {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.service-engagement__phase-copy {
  display: flex;
  flex: 1;
  min-width: 0;
  flex-direction: column;
  gap: 6px;
}

.service-engagement__phase-copy h3 {
  color: #ffffff;
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 26px;
}

.service-engagement__phase-copy p {
  color: #9c9c9c;
  font-size: 14px;
  line-height: 22px;
}

.service-engagement__phase-tag {
  flex: none;
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
  white-space: nowrap;
}

@media (max-width: 1040px) {
  .service-engagement__grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .service-engagement__intro {
    max-width: 620px;
  }
}

@media (max-width: 760px) {
  .service-engagement {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .service-engagement__phase {
    align-items: flex-start;
    flex-wrap: wrap;
    gap: 12px;
    padding: 20px;
    border-radius: 20px;
  }

  .service-engagement__phase-copy {
    flex-basis: calc(100% - 44px);
  }

  .service-engagement__phase-tag {
    margin-left: 34px;
  }
}
</style>
