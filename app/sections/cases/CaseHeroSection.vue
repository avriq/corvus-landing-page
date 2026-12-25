<script setup lang="ts">
import type { Component } from 'vue'
import { Cloud, HeartPulse, Landmark, ShieldCheck } from 'lucide-vue-next'
import type { CaseDetail, CaseVariant } from '~/data/cases'

const props = defineProps<{
  study: CaseDetail
}>()

const icons: Record<CaseVariant, Component> = {
  finance: Landmark,
  health: HeartPulse,
  cloud: Cloud
}

const visualIcon = icons[props.study.variant]
</script>

<template>
  <section class="case-hero" aria-labelledby="case-title">
    <div class="case-hero__bg" aria-hidden="true">
      <span class="case-hero__glow" />
      <span class="case-hero__ring" />
      <span class="case-hero__grid" />
    </div>

    <div class="container case-hero__inner">
      <div class="case-hero__main">
        <div class="case-hero__copy" v-reveal>
          <p class="case-hero__eyebrow">
            <span aria-hidden="true" />
            {{ study.meta }}
          </p>
          <h1 id="case-title" class="case-hero__title">
            {{ study.titleLines[0] }}<br />
            {{ study.titleLines[1] }}
          </h1>
          <p class="case-hero__summary">{{ study.summary }}</p>
          <ul class="case-hero__tags" aria-label="Engagement focus">
            <li v-for="tag in study.tags" :key="tag">{{ tag }}</li>
          </ul>
        </div>

        <div
          class="case-hero__visual"
          :class="`case-hero__visual--${study.variant}`"
          v-reveal="80"
          aria-hidden="true"
        >
          <span class="case-hero__visual-glow" />
          <span class="case-hero__visual-ring case-hero__visual-ring--outer" />
          <span class="case-hero__visual-ring case-hero__visual-ring--inner" />
          <span class="case-hero__visual-core" />

          <div class="case-hero__visual-top">
            <span class="case-hero__visual-label">{{ study.visual.label }}</span>
            <span class="case-hero__visual-icon">
              <component :is="visualIcon" :size="22" :stroke-width="1.8" />
            </span>
          </div>

          <span class="case-hero__visual-emblem">
            <component :is="visualIcon" :size="34" :stroke-width="1.8" />
          </span>

          <div class="case-hero__visual-outcome">
            <div>
              <p class="case-hero__visual-value">{{ study.visual.outcomeValue }}</p>
              <p class="case-hero__visual-caption">{{ study.visual.outcomeLabel }}</p>
            </div>
            <span class="case-hero__visual-chip">
              <span aria-hidden="true" />
              {{ study.visual.outcomeChip }}
            </span>
          </div>
        </div>
      </div>

      <div class="case-hero__meta" v-reveal>
        <div class="case-hero__rule" aria-hidden="true" />
        <dl class="case-hero__meta-row">
          <div v-for="item in study.metaStrip" :key="item.label">
            <dt>{{ item.label }}</dt>
            <dd>{{ item.value }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>

<style scoped>
.case-hero {
  position: relative;
  overflow: hidden;
  padding-top: 168px;
  padding-bottom: 80px;
  background: var(--ink-950);
  color: #ffffff;
}

.case-hero__bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.case-hero__glow {
  position: absolute;
  top: -180px;
  right: 40px;
  width: 760px;
  height: 760px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 90, 42, 0.14), transparent 68%);
}

.case-hero__ring {
  position: absolute;
  top: 80px;
  right: 120px;
  width: 620px;
  height: 620px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 50%;
}

.case-hero__grid {
  position: absolute;
  top: 0;
  right: 20%;
  bottom: 0;
  width: 1px;
  background: rgba(255, 255, 255, 0.05);
}

.case-hero__inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 56px;
}

.case-hero__main {
  display: flex;
  align-items: center;
  gap: 56px;
}

.case-hero__copy {
  display: flex;
  max-width: 760px;
  flex: 1;
  flex-direction: column;
  gap: 24px;
}

.case-hero__eyebrow {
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

.case-hero__eyebrow > span {
  width: 8px;
  height: 8px;
  flex: none;
  border-radius: 2px;
  background: var(--accent-500);
}

.case-hero__title {
  color: #ffffff;
  font-size: clamp(44px, 4vw, 54px);
  font-weight: 500;
  letter-spacing: -0.043em;
  line-height: 1.08;
}

.case-hero__summary {
  max-width: 580px;
  color: var(--neutral-300);
  font-size: 17px;
  line-height: 26px;
}

.case-hero__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.case-hero__tags li {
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

.case-hero__visual {
  --visual-ink: #ffe4d1;
  --visual-line: rgba(246, 179, 138, 0.28);
  --visual-glow: rgba(192, 130, 80, 0.5);
  position: relative;
  display: flex;
  width: 560px;
  min-height: 430px;
  flex: none;
  flex-direction: column;
  justify-content: space-between;
  padding: 32px;
  overflow: hidden;
  border-radius: var(--radius-2xl);
  background:
    radial-gradient(420px 420px at 18% 12%, rgba(255, 192, 139, 0.45), transparent 70%),
    linear-gradient(155deg, #8a2b12 0%, #37110b 55%, #140908 100%);
  color: var(--visual-ink);
}

.case-hero__visual--health {
  --visual-ink: #dce8ff;
  --visual-line: rgba(162, 190, 255, 0.28);
  background:
    radial-gradient(420px 420px at 18% 12%, rgba(185, 208, 255, 0.45), transparent 70%),
    linear-gradient(155deg, #31486e 0%, #18243b 55%, #0c121e 100%);
}

.case-hero__visual--cloud {
  --visual-ink: #f2dfff;
  --visual-line: rgba(226, 170, 255, 0.28);
  background:
    radial-gradient(420px 420px at 18% 12%, rgba(255, 176, 226, 0.4), transparent 70%),
    linear-gradient(155deg, #553a86 0%, #281b45 55%, #100c1c 100%);
}

.case-hero__visual-glow {
  position: absolute;
  top: -120px;
  left: -40px;
  width: 420px;
  height: 420px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--visual-glow), transparent 68%);
  opacity: 0.55;
}

.case-hero__visual-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  border: 1px solid var(--visual-line);
  border-radius: 50%;
  transform: translate(-50%, -50%);
}

.case-hero__visual-ring--outer {
  width: 300px;
  height: 300px;
}

.case-hero__visual-ring--inner {
  width: 200px;
  height: 200px;
  opacity: 0.8;
}

.case-hero__visual-core {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--visual-ink) 0%, rgba(255, 255, 255, 0.2) 40%, transparent 72%);
  transform: translate(-50%, -50%);
  filter: blur(1px);
}

.case-hero__visual-top,
.case-hero__visual-outcome {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.case-hero__visual-top {
  align-items: flex-start;
}

.case-hero__visual-label {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.case-hero__visual-icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.1);
}

.case-hero__visual-emblem {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  transform: translate(-50%, -50%);
}

.case-hero__visual-outcome {
  align-items: flex-end;
}

.case-hero__visual-value {
  color: #ffffff;
  font-size: 46px;
  font-weight: 500;
  letter-spacing: -0.04em;
  line-height: 50px;
}

.case-hero__visual-caption {
  margin-top: 4px;
  color: var(--visual-ink);
  font-size: 12px;
  line-height: 18px;
}

.case-hero__visual-chip {
  display: inline-flex;
  min-height: 32px;
  align-items: center;
  gap: 8px;
  padding: 0 12px;
  border: 1px solid rgba(255, 228, 209, 0.33);
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  white-space: nowrap;
}

.case-hero__visual-chip span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--success);
}

.case-hero__meta {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.case-hero__rule {
  height: 1px;
  background: #242424;
}

.case-hero__meta-row {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
}

.case-hero__meta-row dt {
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.case-hero__meta-row dd {
  margin: 6px 0 0;
  color: #dedede;
  font-size: 15px;
  line-height: 23px;
}

@media (max-width: 1120px) {
  .case-hero {
    padding-top: 150px;
    padding-bottom: 68px;
  }

  .case-hero__main {
    flex-direction: column;
    align-items: stretch;
    gap: 40px;
  }

  .case-hero__copy {
    max-width: 720px;
  }

  .case-hero__visual {
    width: 100%;
    min-height: 380px;
  }
}

@media (max-width: 760px) {
  .case-hero {
    padding-top: 128px;
    padding-bottom: 56px;
  }

  .case-hero__inner {
    gap: 40px;
  }

  .case-hero__title {
    font-size: 40px;
  }

  .case-hero__summary {
    font-size: 16px;
    line-height: 24px;
  }

  .case-hero__visual {
    min-height: 330px;
    padding: 24px;
    border-radius: 24px;
  }

  .case-hero__visual-ring--outer {
    width: 240px;
    height: 240px;
  }

  .case-hero__visual-ring--inner {
    width: 160px;
    height: 160px;
  }

  .case-hero__meta-row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }
}

@media (max-width: 460px) {
  .case-hero__meta-row {
    grid-template-columns: 1fr;
  }

  .case-hero__visual-outcome {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
