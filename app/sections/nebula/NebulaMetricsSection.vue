<script setup lang="ts">
import { productMetrics } from '~/data/nebula'
</script>

<template>
  <section class="section section--light nmetrics" aria-label="Nebula results in production">
    <div class="container nmetrics__inner">
      <div class="nmetrics__head" v-reveal>
        <p class="section-label">
          <span class="section-label__mark" aria-hidden="true" />
          PROOF IN PRODUCTION
        </p>
        <p class="nmetrics__note">Measured across active Nebula deployments.</p>
      </div>

      <div class="nmetrics__grid">
        <article
          v-for="(metric, index) in productMetrics"
          :key="metric.kicker"
          class="nmetrics__card"
          v-reveal="index * 70"
        >
          <p class="nmetrics__kicker">
            <span aria-hidden="true" />
            {{ metric.kicker }}
          </p>
          <div class="nmetrics__body">
            <p class="nmetrics__value">{{ metric.value }}</p>
            <p class="nmetrics__desc">{{ metric.description }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.nmetrics {
  padding-top: 72px;
  padding-bottom: 72px;
}

.nmetrics__inner {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.nmetrics__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.nmetrics__head .section-label {
  padding-top: 0;
}

.nmetrics__note {
  color: var(--neutral-600);
  font-size: 15px;
  line-height: 23px;
  text-align: right;
}

.nmetrics__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
}

.nmetrics__card {
  display: flex;
  min-height: 240px;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  padding: 28px;
  border-radius: var(--radius-xl);
  background: var(--paper-50);
}

.nmetrics__kicker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--neutral-600);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.nmetrics__kicker span {
  width: 6px;
  height: 6px;
  flex: none;
  border-radius: 10%;
  background: var(--accent-500);
}

.nmetrics__body {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nmetrics__value {
  color: var(--ink-900);
  font-size: clamp(34px, 3.2vw, 46px);
  font-weight: 500;
  letter-spacing: -0.04em;
  line-height: 1.08;
}

.nmetrics__desc {
  color: var(--neutral-600);
  font-size: 15px;
  line-height: 23px;
}

@media (max-width: 1100px) {
  .nmetrics__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .nmetrics__card {
    min-height: 210px;
  }
}

@media (max-width: 760px) {
  .nmetrics {
    padding-top: 56px;
    padding-bottom: 56px;
  }

  .nmetrics__head {
    align-items: flex-start;
    flex-direction: column;
    gap: 12px;
  }

  .nmetrics__note {
    font-size: 14px;
    line-height: 21px;
    text-align: left;
  }

  .nmetrics__grid {
    gap: 14px;
  }

  .nmetrics__card {
    min-height: 190px;
    padding: 22px;
    border-radius: 20px;
  }
}

@media (max-width: 520px) {
  .nmetrics__grid {
    grid-template-columns: 1fr;
  }

  .nmetrics__card {
    min-height: 0;
  }
}
</style>
