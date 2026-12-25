<script setup lang="ts">
import type { Component } from 'vue'
import { ListChecks, Map as MapIcon, MessageSquare } from 'lucide-vue-next'
import { auditSteps, type AuditStep } from '~/data/audit'

const icons: Record<AuditStep['icon'], Component> = {
  message: MessageSquare,
  map: MapIcon,
  plan: ListChecks
}
</script>

<template>
  <section class="section audit-session" aria-labelledby="audit-session-title">
    <div class="container audit-session__inner">
      <div class="audit-session__head" v-reveal>
        <div class="audit-session__heading">
          <p class="section-label audit-session__eyebrow">
            <span class="section-label__mark" aria-hidden="true" />
            THE WORKING SESSION
          </p>
          <h2 id="audit-session-title" class="section-title audit-session__title">
            Thirty minutes.<br />
            <span class="dim">Three clear moves.</span>
          </h2>
        </div>
        <p class="audit-session__intro">
          No slides, no generic maturity score. A focused conversation about where your environment
          is exposed — and what to fix first.
        </p>
      </div>

      <div class="audit-session__cards">
        <article
          v-for="(step, index) in auditSteps"
          :key="step.title"
          class="audit-session__card"
          v-reveal="index * 70"
        >
          <div class="audit-session__card-top">
            <p class="audit-session__index">{{ step.index }}</p>
            <span class="audit-session__icon">
              <component :is="icons[step.icon]" :size="22" :stroke-width="1.8" aria-hidden="true" />
            </span>
          </div>
          <div class="audit-session__copy">
            <h3>{{ step.title }}</h3>
            <p>{{ step.body }}</p>
          </div>
          <div class="audit-session__foot">
            <div class="audit-session__rule" aria-hidden="true" />
            <div class="audit-session__foot-row">
              <span>{{ step.tag }}</span>
              <em>{{ step.note }}</em>
            </div>
          </div>
        </article>
      </div>

      <div class="audit-session__note" v-reveal>
        <span>TYPICAL TURNAROUND</span>
        <p>Written summary delivered within one business day.</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.audit-session {
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--paper-100);
}

.audit-session__inner {
  display: flex;
  flex-direction: column;
  gap: 56px;
}

.audit-session__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 48px;
}

.audit-session__heading {
  display: flex;
  max-width: 680px;
  flex-direction: column;
  gap: 20px;
}

.audit-session__eyebrow {
  padding-top: 0;
}

.audit-session__title {
  font-size: clamp(36px, 3.8vw, 48px);
  line-height: 1.12;
}

.audit-session__intro {
  max-width: 400px;
  color: var(--neutral-600);
  font-size: 15px;
  line-height: 23px;
}

.audit-session__cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

.audit-session__card {
  display: flex;
  min-height: 300px;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;
  padding: 28px;
  border-radius: var(--radius-xl);
  background: var(--paper-50);
}

.audit-session__card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.audit-session__index {
  color: var(--accent-700);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.audit-session__icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: var(--paper-100);
  color: var(--accent-500);
}

.audit-session__copy {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 16px;
}

.audit-session__copy h3 {
  color: var(--ink-900);
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 26px;
}

.audit-session__copy p {
  color: var(--neutral-600);
  font-size: 15px;
  line-height: 23px;
}

.audit-session__foot {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.audit-session__rule {
  height: 1px;
  background: var(--neutral-100);
}

.audit-session__foot-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.audit-session__foot-row span {
  color: var(--neutral-600);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.audit-session__foot-row em {
  color: var(--neutral-600);
  font-size: 12px;
  font-style: normal;
  line-height: 18px;
  text-align: right;
}

.audit-session__note {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.audit-session__note span {
  color: var(--neutral-600);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.audit-session__note p {
  color: var(--neutral-600);
  font-size: 13px;
  line-height: 20px;
}

@media (max-width: 1080px) {
  .audit-session__head {
    align-items: flex-start;
    flex-direction: column;
    gap: 24px;
  }

  .audit-session__cards {
    grid-template-columns: 1fr;
  }

  .audit-session__card {
    min-height: 0;
  }
}

@media (max-width: 760px) {
  .audit-session {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .audit-session__inner {
    gap: 40px;
  }

  .audit-session__card {
    padding: 24px;
    border-radius: 24px;
  }

  .audit-session__note {
    align-items: flex-start;
    flex-direction: column;
    gap: 8px;
  }
}
</style>
