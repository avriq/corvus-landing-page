<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { caseStudies } from '~/data/cases'

const rows = caseStudies.map((study, index) => {
  const sector = study.meta.split('/').pop()?.trim() ?? ''
  const duration = study.metaStrip[1]?.value.split(' · ')[0]?.toUpperCase() ?? ''
  return {
    index: String(index + 1).padStart(2, '0'),
    slug: study.slug,
    title: study.titleLines.join(' '),
    meta: `${sector} · ${duration}`
  }
})
</script>

<template>
  <section class="cases-hero" aria-labelledby="cases-hero-title">
    <span class="cases-hero__glow" aria-hidden="true" />
    <span class="cases-hero__ring" aria-hidden="true" />
    <span class="cases-hero__grid" aria-hidden="true" />

    <div class="container cases-hero__inner">
      <div class="cases-hero__copy" v-reveal>
        <p class="cases-hero__eyebrow">
          <span aria-hidden="true" />
          CASE LIBRARY / 2026
        </p>
        <h1 id="cases-hero-title" class="cases-hero__title">
          Proof from the front line.<br />
          <span>Across three industries.</span>
        </h1>
        <p class="cases-hero__body">
          How security teams closed exposure, passed audits and kept delivery moving — with
          evidence behind every move. Explore the field work behind Nebula.
        </p>
      </div>

      <nav class="cases-hero__index" aria-label="Case index" v-reveal="80">
        <div class="cases-hero__index-head">
          <span>CASE INDEX</span>
          <span>03 STUDIES</span>
        </div>
        <div class="cases-hero__index-rule" aria-hidden="true" />
        <div class="cases-hero__index-list">
          <NuxtLink
            v-for="(row, i) in rows"
            :key="row.slug"
            class="cases-hero__index-row"
            :class="{ 'has-rule': i < rows.length - 1 }"
            :to="`/cases/${row.slug}`"
          >
            <span class="cases-hero__index-number">{{ row.index }}</span>
            <span class="cases-hero__index-copy">
              <strong>{{ row.title }}</strong>
              <small>{{ row.meta }}</small>
            </span>
            <span class="cases-hero__index-arrow" aria-hidden="true">
              <ArrowUpRight :size="15" :stroke-width="1.8" />
            </span>
          </NuxtLink>
        </div>
      </nav>
    </div>
  </section>
</template>

<style scoped>
.cases-hero {
  position: relative;
  overflow: hidden;
  padding-top: 168px;
  padding-bottom: 80px;
  background: var(--ink-950);
  color: #ffffff;
}

.cases-hero__glow {
  position: absolute;
  top: -220px;
  right: 40px;
  width: 760px;
  height: 760px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 90, 42, 0.13), transparent 68%);
  pointer-events: none;
}

.cases-hero__ring {
  position: absolute;
  top: 40px;
  right: 120px;
  width: 540px;
  height: 540px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 50%;
  pointer-events: none;
}

.cases-hero__grid {
  position: absolute;
  top: 0;
  right: 22%;
  bottom: 0;
  width: 1px;
  background: rgba(255, 255, 255, 0.05);
  pointer-events: none;
}

.cases-hero__inner {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 64px;
}

.cases-hero__copy {
  display: flex;
  max-width: 780px;
  flex-direction: column;
  gap: 24px;
}

.cases-hero__eyebrow {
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

.cases-hero__eyebrow > span {
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: var(--accent-500);
}

.cases-hero__title {
  color: #ffffff;
  font-size: clamp(44px, 4.3vw, 62px);
  font-weight: 500;
  letter-spacing: -0.043em;
  line-height: 1.08;
}

.cases-hero__title span {
  color: #9c9c9c;
}

.cases-hero__body {
  max-width: 560px;
  color: var(--neutral-300);
  font-size: 17px;
  line-height: 26px;
}

.cases-hero__index {
  display: flex;
  width: 460px;
  flex: none;
  flex-direction: column;
  gap: 18px;
  padding: 28px;
  border: 1px solid var(--line-dark);
  border-radius: var(--radius-2xl);
  background: var(--ink-700);
}

.cases-hero__index-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.cases-hero__index-head span:first-child {
  color: #ffffff;
}

.cases-hero__index-head span:last-child {
  color: var(--neutral-500);
}

.cases-hero__index-rule {
  height: 1px;
  background: var(--ink-500);
}

.cases-hero__index-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.cases-hero__index-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding-bottom: 14px;
}

.cases-hero__index-row:last-child {
  padding-bottom: 0;
}

.cases-hero__index-row.has-rule {
  border-bottom: 1px solid var(--ink-500);
}

.cases-hero__index-number {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.cases-hero__index-copy {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  gap: 2px;
}

.cases-hero__index-copy strong {
  color: #ffffff;
  font-size: 16px;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 21px;
}

.cases-hero__index-copy small {
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.cases-hero__index-arrow {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  flex: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.05);
  color: #dedede;
  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    transform 0.24s var(--ease-out);
}

@media (hover: hover) {
  .cases-hero__index-row:hover .cases-hero__index-arrow {
    background: var(--accent-500);
    color: #ffffff;
    transform: translate(2px, -2px);
  }
}

@media (max-width: 1120px) {
  .cases-hero {
    padding-top: 150px;
    padding-bottom: 68px;
  }

  .cases-hero__inner {
    align-items: stretch;
    flex-direction: column;
    gap: 40px;
  }

  .cases-hero__index {
    width: 100%;
    max-width: 560px;
  }
}

@media (max-width: 760px) {
  .cases-hero {
    padding-top: 128px;
    padding-bottom: 56px;
  }

  .cases-hero__title {
    font-size: 40px;
  }

  .cases-hero__body {
    font-size: 16px;
    line-height: 24px;
  }

  .cases-hero__index {
    padding: 22px;
    border-radius: 24px;
  }
}
</style>
