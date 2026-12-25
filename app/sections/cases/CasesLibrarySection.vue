<script setup lang="ts">
import { computed, ref, type Component } from 'vue'
import { ArrowUpRight, Cloud, HeartPulse, Landmark } from 'lucide-vue-next'
import { caseStudies, type CaseVariant } from '~/data/cases'
import { cases as caseSummaries } from '~/data/landing'

const filters = ['All cases', 'Finance', 'Healthcare', 'Cloud'] as const
type Filter = (typeof filters)[number]

const activeFilter = ref<Filter>('All cases')

const variantByFilter: Record<Exclude<Filter, 'All cases'>, CaseVariant> = {
  Finance: 'finance',
  Healthcare: 'health',
  Cloud: 'cloud'
}

const icons: Record<CaseVariant, Component> = {
  finance: Landmark,
  health: HeartPulse,
  cloud: Cloud
}

const outcomeLabels: Record<string, string> = {
  'global-banking-infrastructure-security': 'critical findings at audit',
  'healthcare-data-compliance': 'high-risk gaps at review',
  'cloud-infrastructure-hardening': 'admin paths removed'
}

const library = caseStudies.map((study) => {
  const summary = caseSummaries.find((item) => item.slug === study.slug)
  const metric = study.result.metrics[0]
  return {
    slug: study.slug,
    variant: study.variant,
    meta: study.meta,
    title: study.titleLines.join(' '),
    description: summary?.description ?? study.summary,
    value: metric?.value ?? '',
    label: outcomeLabels[study.slug] ?? metric?.label ?? ''
  }
})

const filtered = computed(() => {
  if (activeFilter.value === 'All cases') return library
  const variant = variantByFilter[activeFilter.value]
  return library.filter((item) => item.variant === variant)
})

const shownCount = computed(() => String(filtered.value.length).padStart(2, '0'))
const totalCount = String(library.length).padStart(2, '0')
</script>

<template>
  <section id="case-library" class="section cases-library" aria-labelledby="cases-library-title">
    <div class="container cases-library__inner">
      <h2 id="cases-library-title" class="sr-only">All case studies</h2>

      <div class="cases-library__toolbar" v-reveal>
        <div class="cases-library__filters" role="group" aria-label="Filter cases by industry">
          <button
            v-for="filter in filters"
            :key="filter"
            type="button"
            class="cases-library__filter"
            :class="{ 'is-active': activeFilter === filter }"
            :aria-pressed="activeFilter === filter"
            @click="activeFilter = filter"
          >
            {{ filter }}
            <span v-if="filter === 'All cases'" class="cases-library__filter-count">
              {{ totalCount }}
            </span>
          </button>
        </div>
        <p class="cases-library__count" aria-live="polite">
          SHOWING {{ shownCount }} OF {{ totalCount }}
        </p>
      </div>

      <div class="cases-library__grid">
        <NuxtLink
          v-for="item in filtered"
          :key="item.slug"
          class="case-library-card"
          :to="`/cases/${item.slug}`"
        >
          <div class="case-library-card__visual" :class="`case-library-card__visual--${item.variant}`">
            <span class="case-library-card__glow" aria-hidden="true" />
            <span class="case-library-card__ring case-library-card__ring--outer" aria-hidden="true" />
            <span class="case-library-card__ring case-library-card__ring--inner" aria-hidden="true" />
            <span class="case-library-card__core" aria-hidden="true" />
            <span class="case-library-card__emblem" aria-hidden="true">
              <component :is="icons[item.variant]" :size="24" :stroke-width="1.8" />
            </span>
            <span class="case-library-card__meta">{{ item.meta }}</span>
          </div>

          <div class="case-library-card__body">
            <div class="case-library-card__copy">
              <p class="case-library-card__kicker">{{ item.meta }}</p>
              <h3>{{ item.title }}</h3>
              <p class="case-library-card__desc">{{ item.description }}</p>
            </div>

            <div class="case-library-card__footer">
              <div class="case-library-card__rule" aria-hidden="true" />
              <div class="case-library-card__outcome">
                <div>
                  <strong>{{ item.value }}</strong>
                  <span>{{ item.label }}</span>
                </div>
                <span class="case-library-card__arrow" aria-hidden="true">
                  <ArrowUpRight :size="17" :stroke-width="1.8" />
                </span>
              </div>
            </div>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cases-library {
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--paper-100);
}

.cases-library__inner {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.cases-library__toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}

.cases-library__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.cases-library__filter {
  display: inline-flex;
  height: 40px;
  align-items: center;
  gap: 8px;
  padding: 0 16px;
  border: 1px solid var(--neutral-200);
  border-radius: var(--radius-full);
  background: var(--paper-50);
  color: var(--neutral-600);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;
}

.cases-library__filter.is-active {
  border-color: var(--ink-900);
  background: var(--ink-900);
  color: #ffffff;
}

.cases-library__filter-count {
  color: rgba(255, 255, 255, 0.6);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.cases-library__count {
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.cases-library__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

.case-library-card {
  display: flex;
  height: 100%;
  min-height: 510px;
  flex-direction: column;
  padding: 10px;
  border-radius: var(--radius-2xl);
  background: var(--paper-50);
  transition:
    transform 0.35s var(--ease-out),
    box-shadow 0.35s var(--ease-out);
}

.case-library-card__visual {
  --visual-ink: #ffe4d1;
  --visual-line: rgba(246, 179, 138, 0.28);
  --visual-glow: rgba(255, 192, 139, 0.45);
  position: relative;
  height: 240px;
  flex: none;
  overflow: hidden;
  border-radius: 18px;
  background:
    radial-gradient(260px 260px at 18% 10%, var(--visual-glow), transparent 70%),
    linear-gradient(155deg, #8a2b12 0%, #37110b 55%, #140908 100%);
  color: var(--visual-ink);
}

.case-library-card__visual--health {
  --visual-ink: #dce8ff;
  --visual-line: rgba(162, 190, 255, 0.28);
  --visual-glow: rgba(185, 208, 255, 0.45);
  background:
    radial-gradient(260px 260px at 18% 10%, var(--visual-glow), transparent 70%),
    linear-gradient(155deg, #31486e 0%, #18243b 55%, #0c121e 100%);
}

.case-library-card__visual--cloud {
  --visual-ink: #f2dfff;
  --visual-line: rgba(226, 170, 255, 0.28);
  --visual-glow: rgba(255, 176, 226, 0.4);
  background:
    radial-gradient(260px 260px at 18% 10%, var(--visual-glow), transparent 70%),
    linear-gradient(155deg, #553a86 0%, #281b45 55%, #100c1c 100%);
}

.case-library-card__glow {
  position: absolute;
  top: -100px;
  left: -20px;
  width: 260px;
  height: 260px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--visual-glow), transparent 68%);
  opacity: 0.4;
  filter: blur(4px);
}

.case-library-card__ring {
  position: absolute;
  top: 50%;
  left: 50%;
  border: 1px solid var(--visual-line);
  border-radius: 50%;
  transform: translate(-50%, -50%);
}

.case-library-card__ring--outer {
  width: 180px;
  height: 180px;
  opacity: 0.28;
}

.case-library-card__ring--inner {
  width: 120px;
  height: 120px;
  opacity: 0.22;
}

.case-library-card__core {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 74px;
  height: 74px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    var(--visual-ink) 0%,
    var(--visual-glow) 45%,
    transparent 72%
  );
  transform: translate(-50%, -50%);
  opacity: 0.95;
}

.case-library-card__emblem {
  position: absolute;
  top: 50%;
  left: 50%;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  transform: translate(-50%, -50%);
}

.case-library-card__meta {
  position: absolute;
  top: 16px;
  left: 16px;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.case-library-card__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 12px 14px;
}

.case-library-card__copy {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.case-library-card__kicker {
  color: var(--accent-700);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.case-library-card__copy h3 {
  color: var(--ink-900);
  font-size: 22px;
  font-weight: 500;
  letter-spacing: -0.023em;
  line-height: 28px;
}

.case-library-card__desc {
  color: var(--neutral-600);
  font-size: 15px;
  line-height: 23px;
}

.case-library-card__footer {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.case-library-card__rule {
  height: 1px;
  background: var(--neutral-100);
}

.case-library-card__outcome {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.case-library-card__outcome > div {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.case-library-card__outcome strong {
  color: var(--ink-900);
  font-size: 28px;
  font-weight: 500;
  letter-spacing: -0.028em;
  line-height: 34px;
}

.case-library-card__outcome span:not(.case-library-card__arrow) {
  color: var(--neutral-600);
  font-size: 12px;
  line-height: 18px;
}

.case-library-card__arrow {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  flex: none;
  border-radius: 50%;
  background: var(--ink-900);
  color: #ffffff;
  transition:
    background-color 0.2s ease,
    transform 0.24s var(--ease-out);
}

@media (hover: hover) {
  .case-library-card:hover {
    box-shadow: 0 18px 46px rgba(17, 17, 17, 0.08);
    transform: translateY(-4px);
  }

  .case-library-card:hover .case-library-card__arrow {
    background: var(--accent-700);
    transform: translate(2px, -2px);
  }

  .cases-library__filter:not(.is-active):hover {
    border-color: var(--neutral-300);
    color: var(--ink-900);
  }
}

@media (max-width: 1080px) {
  .cases-library__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 760px) {
  .cases-library {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .cases-library__grid {
    grid-template-columns: 1fr;
  }

  .case-library-card {
    min-height: 0;
  }

  .case-library-card__visual {
    height: 220px;
  }
}
</style>
