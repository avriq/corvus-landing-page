<script setup lang="ts">
import { CircleCheck } from 'lucide-vue-next'

const gridLines = [43.1, 59.7, 76.4, 93.1]
</script>

<template>
  <section id="audit" class="audit-hero" aria-labelledby="audit-hero-title">
    <div class="audit-hero__bg" aria-hidden="true">
      <span class="audit-hero__glow" />
      <span class="audit-hero__ring audit-hero__ring--outer" />
      <span class="audit-hero__ring audit-hero__ring--inner" />
    </div>
    <div class="audit-hero__grid" aria-hidden="true">
      <span v-for="left in gridLines" :key="left" :style="{ left: `${left}%` }" />
      <span class="audit-hero__grid-h" />
    </div>

    <div class="container audit-hero__inner">
      <div class="audit-hero__copy" v-reveal>
        <p class="audit-hero__eyebrow">
          <span aria-hidden="true" />
          SCHEDULE AUDIT / 30-DAY EXPOSURE ASSESSMENT
        </p>
        <h1 id="audit-hero-title" class="audit-hero__title">
          Know what’s exposed.<br />
          <span>Before it’s exploited.</span>
        </h1>
        <p class="audit-hero__body">
          Book a 30-minute working session with a Corvus security architect. We’ll review your
          environment, map the paths that matter and leave you with a prioritized 30-day assessment
          plan — whether or not we work together.
        </p>
        <div class="audit-hero__proof">
          <span class="audit-hero__chip">
            <span class="audit-hero__chip-dot" aria-hidden="true" />
            Response within one business day
          </span>
          <span class="audit-hero__proof-note">NDA available on request</span>
        </div>

        <div class="audit-hero__rule" aria-hidden="true" />

        <div class="audit-hero__takeaways">
          <p class="audit-hero__takeaways-title">WHAT YOU LEAVE WITH</p>
          <ul>
            <li>
              <CircleCheck :size="17" :stroke-width="1.8" aria-hidden="true" />
              Three priority moves ranked by business impact
            </li>
            <li>
              <CircleCheck :size="17" :stroke-width="1.8" aria-hidden="true" />
              Exposure paths mapped with the evidence behind them
            </li>
            <li>
              <CircleCheck :size="17" :stroke-width="1.8" aria-hidden="true" />
              A 30-day plan with owners and next steps
            </li>
          </ul>
        </div>
      </div>

      <div class="audit-hero__form">
        <AuditRequestForm />
      </div>
    </div>
  </section>
</template>

<style scoped>
.audit-hero {
  position: relative;
  overflow: hidden;
  padding-top: 168px;
  padding-bottom: 96px;
  background: var(--ink-950);
  color: #ffffff;
}

.audit-hero__bg,
.audit-hero__grid {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.audit-hero__glow {
  position: absolute;
  top: -180px;
  left: -280px;
  width: 760px;
  height: 760px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 90, 42, 0.16), transparent 68%);
}

.audit-hero__ring {
  position: absolute;
  border-radius: 50%;
}

.audit-hero__ring--outer {
  top: 200px;
  left: -200px;
  width: 640px;
  height: 640px;
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.audit-hero__ring--inner {
  top: 320px;
  left: -80px;
  width: 400px;
  height: 400px;
  border: 1px solid rgba(255, 90, 42, 0.14);
}

.audit-hero__grid > span {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background: rgba(255, 255, 255, 0.05);
}

.audit-hero__grid > span.audit-hero__grid-h {
  top: 76%;
  right: 0;
  bottom: auto;
  left: 0;
  width: auto;
  height: 1px;
}

.audit-hero__inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 580px;
  gap: 64px;
  align-items: center;
}

.audit-hero__copy {
  display: flex;
  max-width: 660px;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
}

.audit-hero__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--neutral-400);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.audit-hero__eyebrow > span {
  width: 8px;
  height: 8px;
  flex: none;
  border-radius: 2px;
  background: var(--accent-500);
}

.audit-hero__title {
  color: #ffffff;
  font-size: clamp(44px, 4.3vw, 62px);
  font-weight: 500;
  letter-spacing: -0.043em;
  line-height: 1.08;
}

.audit-hero__title span {
  color: #9c9c9c;
}

.audit-hero__body {
  max-width: 520px;
  color: var(--neutral-300);
  font-size: 17px;
  line-height: 26px;
}

.audit-hero__proof {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 14px;
}

.audit-hero__chip {
  display: inline-flex;
  min-height: 32px;
  align-items: center;
  gap: 8px;
  padding: 0 12px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.06);
  color: #ffffff;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  white-space: nowrap;
}

.audit-hero__chip-dot {
  width: 7px;
  height: 7px;
  flex: none;
  border-radius: 50%;
  background: var(--success);
  box-shadow: 0 0 0 3px rgba(123, 242, 168, 0.14);
}

.audit-hero__proof-note {
  color: var(--neutral-500);
  font-size: 12px;
  line-height: 18px;
}

.audit-hero__rule {
  width: 520px;
  max-width: 100%;
  height: 1px;
  background: #242424;
}

.audit-hero__takeaways {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.audit-hero__takeaways-title {
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.audit-hero__takeaways ul {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.audit-hero__takeaways li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  color: #dedede;
  font-size: 15px;
  line-height: 23px;
}

.audit-hero__takeaways svg {
  flex: none;
  margin-top: 3px;
  color: var(--accent-500);
}

@media (max-width: 1180px) {
  .audit-hero {
    padding-top: 154px;
    padding-bottom: 76px;
  }

  .audit-hero__inner {
    grid-template-columns: 1fr;
    gap: 48px;
  }

  .audit-hero__copy {
    max-width: 660px;
  }
}

@media (max-width: 760px) {
  .audit-hero {
    padding-top: 132px;
    padding-bottom: 56px;
  }

  .audit-hero__inner {
    gap: 36px;
  }

  .audit-hero__copy {
    gap: 20px;
  }

  .audit-hero__body {
    font-size: 16px;
    line-height: 24px;
  }

  .audit-hero__ring--outer {
    left: -260px;
  }

  .audit-hero__ring--inner {
    left: -160px;
  }
}

@media (max-width: 520px) {
  .audit-hero__title {
    font-size: 40px;
  }
}
</style>
