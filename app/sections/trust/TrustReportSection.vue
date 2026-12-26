<script setup lang="ts">
import { CircleCheck } from 'lucide-vue-next'
import { trustReportDocuments } from '~/data/trust'
</script>

<template>
  <section id="report" class="section trust-report" aria-labelledby="trust-report-title">
    <span class="trust-report__glow" aria-hidden="true" />

    <div class="container trust-report__grid">
      <div class="trust-report__copy" v-reveal>
        <p class="section-label section-label--soft trust-report__eyebrow">
          <span class="section-label__mark" aria-hidden="true" />
          REQUEST A REPORT
        </p>
        <h2 id="trust-report-title" class="section-title trust-report__title">
          Due diligence,<br />
          <span class="dim">without the treasure hunt.</span>
        </h2>
        <p class="trust-report__body">
          Tell us where to send the pack. We’ll reply with the right documents under NDA —
          usually within two business days.
        </p>
        <ul class="trust-report__docs">
          <li v-for="doc in trustReportDocuments" :key="doc">
            <CircleCheck :size="17" :stroke-width="1.8" aria-hidden="true" />
            <span>{{ doc }}</span>
          </li>
        </ul>
        <p class="trust-report__target">RESPONSE TARGET / 2 BUSINESS DAYS</p>
      </div>

      <div class="trust-report__form-wrap" v-reveal="80">
        <TrustReportForm />
      </div>
    </div>
  </section>
</template>

<style scoped>
.trust-report {
  position: relative;
  overflow: hidden;
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--ink-950);
  color: #ffffff;
}

.trust-report__glow {
  position: absolute;
  top: -200px;
  right: 40px;
  width: 640px;
  height: 640px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 90, 42, 0.12), transparent 68%);
  pointer-events: none;
}

.trust-report__grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 460px;
  gap: 64px;
  align-items: center;
}

.trust-report__copy {
  display: flex;
  max-width: 760px;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
}

.trust-report__eyebrow {
  padding-top: 0;
}

.trust-report__title {
  font-size: clamp(36px, 3.8vw, 48px);
  line-height: 1.12;
}

.trust-report__body {
  max-width: 560px;
  color: #9c9c9c;
  font-size: 15px;
  line-height: 23px;
}

.trust-report__docs {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.trust-report__docs li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  color: #dedede;
  font-size: 15px;
  line-height: 23px;
}

.trust-report__docs svg {
  flex: none;
  margin-top: 3px;
  color: var(--accent-500);
}

.trust-report__target {
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.trust-report__form-wrap {
  display: flex;
  justify-content: flex-end;
}

@media (max-width: 1080px) {
  .trust-report__grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .trust-report__form-wrap {
    justify-content: flex-start;
  }
}

@media (max-width: 760px) {
  .trust-report {
    padding-top: 84px;
    padding-bottom: 84px;
  }
}
</style>
