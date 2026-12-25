<script setup lang="ts">
import type { CaseDetail } from '~/data/cases'

defineProps<{
  study: CaseDetail
}>()
</script>

<template>
  <section id="challenge" class="section case-challenge" aria-labelledby="case-challenge-title">
    <div class="container case-challenge__grid">
      <div class="case-challenge__heading" v-reveal>
        <p class="section-label case-challenge__eyebrow">
          <span class="section-label__mark" aria-hidden="true" />
          THE CHALLENGE
        </p>
        <h2 id="case-challenge-title" class="section-title case-challenge__title">
          {{ study.challenge.titleLines[0] }}<br />
          <span class="dim">{{ study.challenge.titleLines[1] }}</span>
        </h2>
      </div>

      <div class="case-challenge__body" v-reveal="80">
        <p class="case-challenge__lead">{{ study.challenge.lead }}</p>
        <p v-for="paragraph in study.challenge.paragraphs" :key="paragraph" class="case-challenge__paragraph">
          {{ paragraph }}
        </p>
        <figure class="case-challenge__callout">
          <span class="case-challenge__mark" aria-hidden="true" />
          <blockquote>{{ study.challenge.quote }}</blockquote>
        </figure>
      </div>
    </div>
  </section>
</template>

<style scoped>
.case-challenge {
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--paper-100);
}

.case-challenge__grid {
  display: grid;
  grid-template-columns: 380px minmax(0, 1fr);
  gap: 64px;
  align-items: start;
}

.case-challenge__heading {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.case-challenge__eyebrow {
  padding-top: 0;
}

.case-challenge__title {
  font-size: clamp(32px, 3.2vw, 40px);
  line-height: 1.15;
}

.case-challenge__body {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.case-challenge__lead {
  color: var(--ink-900);
  font-size: 24px;
  font-weight: 500;
  letter-spacing: -0.022em;
  line-height: 34px;
}

.case-challenge__paragraph {
  color: var(--neutral-600);
  font-size: 15px;
  line-height: 24px;
}

.case-challenge__callout {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  margin: 0;
  padding: 24px;
  border: 1px solid var(--neutral-200);
  border-radius: 18px;
  background: var(--paper-50);
}

.case-challenge__mark {
  width: 3px;
  min-height: 46px;
  flex: none;
  align-self: stretch;
  background: var(--accent-500);
}

.case-challenge__callout blockquote {
  color: var(--ink-900);
  font-size: 17px;
  font-weight: 500;
  letter-spacing: -0.01em;
  line-height: 26px;
}

@media (max-width: 980px) {
  .case-challenge__grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .case-challenge__heading {
    max-width: 600px;
  }
}

@media (max-width: 760px) {
  .case-challenge {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .case-challenge__lead {
    font-size: 21px;
    line-height: 30px;
  }

  .case-challenge__callout {
    padding: 20px;
  }
}
</style>
