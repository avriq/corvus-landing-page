<script setup lang="ts">
import type { CaseDetail } from '~/data/cases'

defineProps<{
  study: CaseDetail
}>()
</script>

<template>
  <section id="result" class="section case-result" aria-labelledby="case-result-title">
    <div class="container case-result__grid">
      <div class="case-result__content" v-reveal>
        <p class="section-label case-result__eyebrow">
          <span class="section-label__mark" aria-hidden="true" />
          THE RESULT
        </p>
        <h2 id="case-result-title" class="section-title case-result__title">
          {{ study.result.titleLines[0] }}<br />
          <span class="dim">{{ study.result.titleLines[1] }}</span>
        </h2>
        <p class="case-result__body">{{ study.result.body }}</p>

        <div class="case-result__metrics">
          <article
            v-for="(metric, index) in study.result.metrics"
            :key="metric.kicker"
            class="case-result__metric"
            v-reveal="index * 70"
          >
            <p>{{ metric.kicker }}</p>
            <div>
              <strong>{{ metric.value }}</strong>
              <span>{{ metric.label }}</span>
            </div>
          </article>
        </div>
      </div>

      <div class="case-result__quote" v-reveal="80">
        <TestimonialCard
          :quote="study.result.testimonial.quote"
          :name="study.result.testimonial.name"
          :role="study.result.testimonial.role"
          :monogram="study.result.testimonial.monogram"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.case-result {
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--paper-100);
}

.case-result__grid {
  display: grid;
  grid-template-columns: minmax(0, 824px) minmax(0, 432px);
  gap: 48px;
  align-items: center;
  justify-content: space-between;
}

.case-result__content {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.case-result__eyebrow {
  padding-top: 0;
}

.case-result__title {
  font-size: clamp(36px, 3.8vw, 48px);
  line-height: 1.12;
}

.case-result__body {
  max-width: 640px;
  color: var(--neutral-600);
  font-size: 15px;
  line-height: 23px;
}

.case-result__metrics {
  display: grid;
  grid-template-columns: repeat(3, 264px);
  gap: 16px;
}

.case-result__metric {
  display: flex;
  min-height: 176px;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  padding: 24px;
  border-radius: var(--radius-xl);
  background: var(--paper-50);
}

.case-result__metric > p {
  color: var(--accent-700);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.case-result__metric div {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.case-result__metric strong {
  color: var(--ink-900);
  font-size: 38px;
  font-weight: 500;
  letter-spacing: -0.032em;
  line-height: 44px;
}

.case-result__metric span {
  color: var(--neutral-600);
  font-size: 13px;
  line-height: 20px;
}

.case-result__quote {
  min-height: 430px;
}

.case-result__quote > * {
  height: 100%;
}

@media (max-width: 1180px) {
  .case-result__grid {
    grid-template-columns: 1fr;
    gap: 44px;
  }

  .case-result__quote {
    max-width: 460px;
    min-height: 0;
  }
}

@media (max-width: 900px) {
  .case-result__metrics {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .case-result__metric {
    min-height: 150px;
  }
}

@media (max-width: 760px) {
  .case-result {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .case-result__metrics {
    grid-template-columns: 1fr;
  }

  .case-result__metric {
    min-height: 0;
  }
}
</style>
