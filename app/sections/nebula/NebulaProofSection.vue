<script setup lang="ts">
import { nebulaTestimonial } from '~/data/nebula'
</script>

<template>
  <section id="proof" class="section nproof" aria-labelledby="nebula-proof-title">
    <div class="container nproof__grid">
      <div class="nproof__copy" v-reveal>
        <p class="section-label">
          <span class="section-label__mark" aria-hidden="true" />
          FIELD PROOF
        </p>
        <h2 id="nebula-proof-title" class="section-title nproof__title">
          Less noise.<br />
          <span class="dim">Faster containment.</span>
        </h2>
        <p class="nproof__body">
          Teams running Nebula turn scattered alerts into a ranked, explainable queue — and act
          before an exposure becomes an incident.
        </p>
        <div class="nproof__action">
          <SplitButton
            label="Read customer stories"
            tone="dark"
            size="md"
            icon="diagonal"
            href="/#cases"
          />
        </div>
      </div>

      <div class="nproof__cards" v-reveal="80">
        <TestimonialCard v-bind="nebulaTestimonial" />

        <aside class="nproof__results" aria-label="Net results in the first 90 days">
          <div class="nproof__results-head">
            <p>NET RESULTS</p>
            <h3>What changes in the first 90 days.</h3>
            <span>Median across 24 active deployments.</span>
          </div>

          <dl class="nproof__metrics">
            <div>
              <dt>68%</dt>
              <dd>fewer duplicate alerts</dd>
            </div>
            <div>
              <dt>4.2 min</dt>
              <dd>median time to contain</dd>
            </div>
            <div>
              <dt>2.3×</dt>
              <dd>faster analyst decisions</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.nproof {
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--paper-100);
}

.nproof__grid {
  display: grid;
  grid-template-columns: minmax(0, 560px) minmax(0, 744px);
  gap: 48px;
  align-items: center;
}

.nproof__copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
}

.nproof__copy .section-label {
  padding-top: 0;
}

.nproof__title {
  font-size: clamp(36px, 3.8vw, 48px);
  line-height: 1.12;
}

.nproof__body {
  max-width: 500px;
  color: var(--neutral-600);
  font-size: 15px;
  line-height: 23px;
}

.nproof__action {
  margin-top: 0;
}

.nproof__cards {
  display: grid;
  grid-template-columns: minmax(0, 432px) minmax(0, 288px);
  gap: 24px;
  align-items: stretch;
}

.nproof__cards > * {
  min-height: 430px;
}

.nproof__results {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;
  padding: 28px;
  border-radius: var(--radius-xl);
  background: var(--ink-800);
  color: #ffffff;
}

.nproof__results-head {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.nproof__results-head p {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.nproof__results-head h3 {
  color: #ffffff;
  font-size: 26px;
  font-weight: 500;
  letter-spacing: -0.03em;
  line-height: 32px;
}

.nproof__results-head span {
  color: #9c9c9c;
  font-size: 12px;
  line-height: 18px;
}

.nproof__metrics {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.nproof__metrics div {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-top: 14px;
  border-top: 1px solid var(--line-dark);
}

.nproof__metrics div:first-child {
  padding-top: 0;
  border-top: 0;
}

.nproof__metrics dt {
  color: #ffffff;
  font-size: 28px;
  font-weight: 500;
  letter-spacing: -0.028em;
  line-height: 34px;
}

.nproof__metrics dd {
  margin: 0;
  color: #9c9c9c;
  font-size: 12px;
  line-height: 18px;
}

@media (max-width: 1180px) {
  .nproof__grid {
    grid-template-columns: 1fr;
    gap: 44px;
  }

  .nproof__copy {
    max-width: 620px;
  }
}

@media (max-width: 900px) {
  .nproof__cards {
    grid-template-columns: 1fr;
  }

  .nproof__cards > * {
    min-height: 0;
  }

  .nproof__results {
    min-height: 0;
  }
}

@media (max-width: 760px) {
  .nproof {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .nproof__copy {
    gap: 20px;
  }

  .nproof__results {
    padding: 24px;
    border-radius: 24px;
  }
}
</style>
