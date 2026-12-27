<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { jobOpenings } from '~/data/careers'
</script>

<template>
  <section id="open-roles" class="careers-roles" aria-labelledby="careers-roles-title">
    <span class="careers-roles__glow" aria-hidden="true" />

    <div class="container careers-roles__inner">
      <div class="careers-roles__head" v-reveal>
        <div class="careers-roles__heading">
          <p class="careers-roles__eyebrow">
            <span aria-hidden="true" />
            OPEN ROLES
          </p>
          <h2 id="careers-roles-title" class="careers-roles__title">
            <span>Find your next</span>
            <span class="dim">hard problem.</span>
          </h2>
        </div>
        <p class="careers-roles__intro">
          We hire all year for people who raise the bar. Each role has a named hiring lead and
          a clear process.
        </p>
      </div>

      <div class="careers-roles__rows">
        <a
          v-for="(job, index) in jobOpenings"
          :key="job.id"
          class="careers-roles__row"
          :href="job.applyHref"
          v-reveal="index * 50"
        >
          <div class="careers-roles__row-main">
            <span class="careers-roles__row-index">{{ job.index }}</span>
            <div class="careers-roles__row-copy">
              <h3>{{ job.title }}</h3>
              <p>{{ job.meta }}</p>
            </div>
          </div>
          <div class="careers-roles__row-side">
            <span class="careers-roles__type">{{ job.type }}</span>
            <span class="careers-roles__arrow" aria-hidden="true">
              <ArrowUpRight :size="18" :stroke-width="1.8" />
            </span>
          </div>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.careers-roles {
  position: relative;
  overflow: hidden;
  padding-top: 104px;
  padding-bottom: 112px;
  background: var(--ink-950);
  color: #ffffff;
  scroll-margin-top: 96px;
}

.careers-roles__glow {
  position: absolute;
  top: -220px;
  right: -20px;
  width: 680px;
  height: 680px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 90, 42, 0.1), transparent 68%);
  pointer-events: none;
}

.careers-roles__inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 48px;
}

.careers-roles__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 48px;
}

.careers-roles__heading {
  display: flex;
  max-width: 760px;
  flex-direction: column;
  gap: 18px;
}

.careers-roles__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  color: var(--neutral-400);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.careers-roles__eyebrow > span {
  width: 8px;
  height: 8px;
  background: var(--accent-500);
}

.careers-roles__title {
  display: flex;
  flex-direction: column;
  margin: 0;
  color: #ffffff;
  font-size: clamp(36px, 3.8vw, 48px);
  font-weight: 500;
  letter-spacing: -0.042em;
  line-height: 1.12;
}

.careers-roles__title .dim {
  color: #9c9c9c;
}

.careers-roles__intro {
  max-width: 400px;
  margin: 0;
  color: #9c9c9c;
  font-size: 15px;
  line-height: 24px;
}

.careers-roles__rows {
  display: flex;
  flex-direction: column;
}

.careers-roles__row {
  display: flex;
  min-height: 96px;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  border-top: 1px solid var(--line-dark);
  color: #ffffff;
  text-decoration: none;
}

.careers-roles__row:last-child {
  border-bottom: 1px solid var(--line-dark);
}

.careers-roles__row-main {
  display: flex;
  min-width: 0;
  flex: 1;
  align-items: center;
  gap: 24px;
}

.careers-roles__row-index {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.05em;
}

.careers-roles__row-copy {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 5px;
}

.careers-roles__row-copy h3 {
  margin: 0;
  color: #ffffff;
  font-size: 24px;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 30px;
}

.careers-roles__row-copy p {
  margin: 0;
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  letter-spacing: 0.05em;
}

.careers-roles__row-side {
  display: flex;
  flex: none;
  align-items: center;
  gap: 14px;
}

.careers-roles__type {
  display: inline-flex;
  height: 32px;
  align-items: center;
  padding: 0 12px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.06);
  color: #ffffff;
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
}

.careers-roles__arrow {
  display: grid;
  width: 44px;
  height: 44px;
  place-items: center;
  border: 1px solid var(--line-dark);
  border-radius: 12px;
  background: var(--ink-700);
  color: var(--accent-500);
  transition: transform 0.24s var(--ease-out);
}

@media (hover: hover) {
  .careers-roles__row:hover .careers-roles__row-copy h3 {
    color: var(--accent-soft-text);
  }

  .careers-roles__row:hover .careers-roles__arrow {
    transform: translate(2px, -2px);
  }
}

@media (max-width: 900px) {
  .careers-roles__head {
    align-items: flex-start;
    flex-direction: column;
    gap: 24px;
  }
}

@media (max-width: 680px) {
  .careers-roles {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .careers-roles__inner {
    gap: 36px;
  }

  .careers-roles__row {
    min-height: 0;
    align-items: flex-start;
    flex-direction: column;
    gap: 16px;
    padding: 22px 0;
  }

  .careers-roles__row-main {
    gap: 14px;
  }

  .careers-roles__row-copy h3 {
    font-size: 21px;
    line-height: 27px;
  }

  .careers-roles__row-side {
    width: 100%;
    justify-content: space-between;
    padding-left: 30px;
  }
}
</style>
