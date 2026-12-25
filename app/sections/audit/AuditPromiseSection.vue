<script setup lang="ts">
import { CircleCheck } from 'lucide-vue-next'
import {
  auditBadges,
  auditPromiseMetrics,
  auditTestimonial
} from '~/data/audit'
</script>

<template>
  <section id="promise" class="section audit-promise" aria-labelledby="audit-promise-title">
    <span class="audit-promise__glow" aria-hidden="true" />

    <div class="container audit-promise__grid">
      <div class="audit-promise__copy" v-reveal>
        <p class="section-label section-label--soft audit-promise__eyebrow">
          <span class="section-label__mark" aria-hidden="true" />
          HOW WE HANDLE YOUR REQUEST
        </p>
        <h2 id="audit-promise-title" class="section-title audit-promise__title">
          No pitch.<br />
          No agent.<br />
          <span class="dim">No obligation.</span>
        </h2>
        <p class="audit-promise__body">
          We treat the first call like a working session. You choose what to share, we sign your
          NDA first if you need one, and you leave with something useful either way.
        </p>

        <ul class="audit-promise__list">
          <li>
            <CircleCheck :size="17" :stroke-width="1.8" aria-hidden="true" />
            A senior security architect on the call — not a sales rep
          </li>
          <li>
            <CircleCheck :size="17" :stroke-width="1.8" aria-hidden="true" />
            NDA signed before any environment detail is shared
          </li>
          <li>
            <CircleCheck :size="17" :stroke-width="1.8" aria-hidden="true" />
            A written summary within one business day
          </li>
        </ul>

        <ul class="audit-promise__badges" aria-label="Certifications and controls">
          <li v-for="badge in auditBadges" :key="badge">{{ badge }}</li>
        </ul>
      </div>

      <div class="audit-promise__cards" v-reveal="80">
        <TestimonialCard
          :quote="auditTestimonial.quote"
          :name="auditTestimonial.name"
          :role="auditTestimonial.role"
          :monogram="auditTestimonial.monogram"
        />

        <aside class="audit-promise__panel" aria-label="What you can expect">
          <div class="audit-promise__panel-head">
            <p>THE REQUEST PROMISE</p>
            <h3>What you can expect.</h3>
            <span>Every request is read by a security architect, not routed through a sales queue.</span>
          </div>
          <dl class="audit-promise__metrics">
            <div v-for="(metric, index) in auditPromiseMetrics" :key="metric.label">
              <dt>{{ metric.value }}</dt>
              <dd>{{ metric.label }}</dd>
              <span v-if="index < auditPromiseMetrics.length - 1" aria-hidden="true" />
            </div>
          </dl>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.audit-promise {
  position: relative;
  overflow: hidden;
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--ink-950);
  color: #ffffff;
}

.audit-promise__glow {
  position: absolute;
  top: -240px;
  right: 40px;
  width: 640px;
  height: 640px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 90, 42, 0.1), transparent 68%);
  pointer-events: none;
}

.audit-promise__grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 560px) minmax(0, 744px);
  gap: 48px;
  align-items: center;
}

.audit-promise__copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
}

.audit-promise__eyebrow {
  padding-top: 0;
}

.audit-promise__title {
  font-size: clamp(36px, 3.8vw, 48px);
  line-height: 1.12;
}

.audit-promise__body {
  max-width: 510px;
  color: var(--neutral-400);
  font-size: 15px;
  line-height: 23px;
}

.audit-promise__list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.audit-promise__list li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  color: #dedede;
  font-size: 15px;
  line-height: 23px;
}

.audit-promise__list svg {
  flex: none;
  margin-top: 3px;
  color: var(--accent-500);
}

.audit-promise__badges {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.audit-promise__badges li {
  display: inline-flex;
  min-height: 32px;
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

.audit-promise__cards {
  display: grid;
  grid-template-columns: minmax(0, 432px) minmax(0, 288px);
  gap: 24px;
  align-items: stretch;
}

.audit-promise__cards > * {
  min-height: 430px;
}

.audit-promise__panel {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;
  padding: 28px;
  border: 1px solid var(--line-dark);
  border-radius: var(--radius-xl);
  background: var(--ink-700);
}

.audit-promise__panel-head {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.audit-promise__panel-head p {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.audit-promise__panel-head h3 {
  color: #ffffff;
  font-size: 24px;
  font-weight: 500;
  letter-spacing: -0.025em;
  line-height: 30px;
}

.audit-promise__panel-head span {
  color: #9c9c9c;
  font-size: 12px;
  line-height: 18px;
}

.audit-promise__metrics {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.audit-promise__metrics > div {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.audit-promise__metrics dt {
  color: #ffffff;
  font-size: 28px;
  font-weight: 500;
  letter-spacing: -0.028em;
  line-height: 34px;
}

.audit-promise__metrics dd {
  margin: 0;
  color: #9c9c9c;
  font-size: 12px;
  line-height: 18px;
}

.audit-promise__metrics > div > span {
  display: block;
  height: 1px;
  margin-top: 12px;
  background: var(--line-dark);
}

@media (max-width: 1180px) {
  .audit-promise__grid {
    grid-template-columns: 1fr;
    gap: 44px;
  }

  .audit-promise__copy {
    max-width: 620px;
  }
}

@media (max-width: 900px) {
  .audit-promise__cards {
    grid-template-columns: 1fr;
  }

  .audit-promise__cards > * {
    min-height: 0;
  }

  .audit-promise__panel {
    min-height: 0;
  }
}

@media (max-width: 760px) {
  .audit-promise {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .audit-promise__copy {
    gap: 20px;
  }

  .audit-promise__panel {
    padding: 24px;
    border-radius: 24px;
  }
}
</style>
