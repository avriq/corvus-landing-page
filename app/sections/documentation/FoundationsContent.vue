<script setup lang="ts">
import type { Component } from 'vue'
import {
  ArrowUpRight,
  Check,
  CircleCheck,
  LayoutGrid,
  Palette,
  X
} from 'lucide-vue-next'
import {
  colorTokens,
  foundationPrinciples,
  gridSpecs,
  motionTokens,
  qaChecklist,
  radiusNote,
  radiusScale,
  rulesDo,
  rulesDont,
  semanticRoles,
  spacingNote,
  spacingScale,
  themePresets,
  typographySpecimens,
  type FoundationPrinciple
} from '~/data/documentation'

const principleIcons: Record<FoundationPrinciple['icon'], Component> = {
  grid: LayoutGrid,
  palette: Palette,
  check: CircleCheck
}
</script>

<template>
  <div class="doc-stack">
    <section id="foundations" class="doc-section">
      <header class="doc-heading">
        <p class="doc-kicker">01 / FOUNDATIONS</p>
        <h2 class="doc-title">Built from constraints, not decoration.</h2>
        <p class="doc-desc">
          A shared system keeps every page recognisable and every new page cheaper to build.
          Start with the rule, then pick the component.
        </p>
      </header>

      <div class="fn-principles">
        <article v-for="item in foundationPrinciples" :key="item.index" class="fn-principle">
          <div class="fn-principle__top">
            <span class="fn-principle__index">{{ item.index }}</span>
            <span class="fn-principle__icon">
              <component :is="principleIcons[item.icon]" :size="18" :stroke-width="1.8" aria-hidden="true" />
            </span>
          </div>
          <div class="fn-principle__copy">
            <h3>{{ item.title }}</h3>
            <p>{{ item.body }}</p>
          </div>
        </article>
      </div>

      <div class="fn-grid-strip">
        <div class="fn-grid-strip__intro">
          <span>BASE GRID / 8PX</span>
          <p>The same rhythm from hero to footer.</p>
        </div>
        <div class="fn-grid-strip__specs">
          <div v-for="spec in gridSpecs" :key="spec.label" class="fn-grid-spec">
            <strong>{{ spec.value }}</strong>
            <span>{{ spec.label }}</span>
          </div>
        </div>
      </div>
    </section>

    <section id="color" class="doc-section">
      <header class="doc-heading">
        <p class="doc-kicker">02 / COLOR TOKENS</p>
        <h2 class="doc-title">Color, with a job.</h2>
        <p class="doc-desc">
          The palette is intentionally small. Ink carries structure, paper carries reading,
          accent carries action. Success is the only celebratory signal.
        </p>
      </header>

      <div class="fn-swatches">
        <article v-for="token in colorTokens" :key="token.name" class="fn-swatch">
          <span
            class="fn-swatch__color"
            :class="{ 'is-light': token.light }"
            :style="{ background: token.hex }"
            aria-hidden="true"
          />
          <div class="fn-swatch__copy">
            <strong>{{ token.name }}</strong>
            <span>{{ token.hex }} · {{ token.note }}</span>
          </div>
        </article>
      </div>

      <div class="fn-role-block">
        <p class="fn-mini-label">SEMANTIC ROLES / LIGHT ↔ DARK</p>
        <div class="fn-table-wrap">
          <div class="fn-table" role="table" aria-label="Semantic color roles">
            <div class="fn-table__row fn-table__row--head" role="row">
              <span role="columnheader">ROLE</span>
              <span role="columnheader">TOKEN</span>
              <span role="columnheader">WHERE TO USE</span>
            </div>
            <div v-for="role in semanticRoles" :key="role.role" class="fn-table__row" role="row">
              <strong role="cell">{{ role.role }}</strong>
              <code role="cell">{{ role.token }}</code>
              <span role="cell">{{ role.use }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="themes" class="doc-section">
      <header class="doc-heading">
        <p class="doc-kicker">03 / PREDEFINED THEMES</p>
        <h2 class="doc-title">Sixteen presets, one token contract.</h2>
        <p class="doc-desc">
          Every preset overrides the same tokens. Switch by setting
          <code class="doc-code">data-theme</code> to the key below in
          <code class="doc-code">nuxt.config.ts</code>.
        </p>
      </header>

      <div class="fn-theme-callout">
        <div>
          <span>HOW TO ACTIVATE</span>
          <p>Switch a preset in one setting, or generate a custom theme from your own brand colors.</p>
        </div>
        <NuxtLink to="/documentation#theme-setup">
          Open theme setup guide
          <ArrowUpRight :size="15" :stroke-width="2" aria-hidden="true" />
        </NuxtLink>
      </div>

      <div class="fn-themes">
        <article v-for="preset in themePresets" :key="preset.key" class="fn-theme">
          <div class="fn-theme__head">
            <div class="fn-theme__title">
              <h3>{{ preset.name }}</h3>
              <code>{{ preset.key }}</code>
            </div>
            <span v-if="preset.default" class="fn-theme__badge">DEFAULT</span>
          </div>
          <p class="fn-theme__fit">{{ preset.bestFor }}</p>
          <p class="fn-theme__character">{{ preset.character }}</p>
          <div class="fn-theme__palette">
            <div v-for="color in preset.colors" :key="color.token" class="fn-theme__tone">
              <span
                class="fn-theme__chip"
                :class="{ 'is-light': color.light }"
                :style="{ background: color.hex }"
                :title="color.token"
                aria-hidden="true"
              />
              <span class="fn-theme__tone-label">{{ color.label }}</span>
              <code>{{ color.hex }}</code>
            </div>
          </div>
        </article>
      </div>
    </section>

    <section id="typography" class="doc-section">
      <header class="doc-heading">
        <p class="doc-kicker">04 / TYPOGRAPHY &amp; SPACING</p>
        <h2 class="doc-title">Type carries the hierarchy.</h2>
        <p class="doc-desc">
          Two families, five roles and a spacing scale built on four. If a label needs a new
          size, start by questioning the hierarchy.
        </p>
      </header>

      <div class="fn-type">
        <div v-for="item in typographySpecimens" :key="item.label" class="fn-type__row">
          <div class="fn-type__meta">
            <span>{{ item.label }}</span>
            <p>{{ item.meta }}</p>
          </div>
          <p class="fn-type__sample" :class="`fn-type__sample--${item.variant}`">{{ item.sample }}</p>
        </div>
      </div>

      <div class="fn-metrics">
        <div class="fn-metric-card">
          <div class="fn-metric-card__head">
            <span>SPACING / 4PX BASE</span>
            <span>8 STEPS</span>
          </div>
          <div class="fn-spacing-pills">
            <span v-for="step in spacingScale" :key="step">{{ step }}</span>
          </div>
          <p class="fn-metric-card__note">{{ spacingNote }}</p>
        </div>

        <div class="fn-metric-card">
          <div class="fn-metric-card__head">
            <span>RADIUS / SOFT BY DEFAULT</span>
            <span>8 STEPS</span>
          </div>
          <div class="fn-radii">
            <div v-for="radius in radiusScale" :key="radius.label" class="fn-radius">
              <span :style="{ borderRadius: `${radius.value}px` }" aria-hidden="true" />
              <p>{{ radius.label }}</p>
            </div>
          </div>
          <p class="fn-metric-card__note">{{ radiusNote }}</p>
        </div>
      </div>
    </section>

    <section id="rules" class="doc-section">
      <header class="doc-heading">
        <p class="doc-kicker">05 / RULES &amp; MOTION</p>
        <h2 class="doc-title">A few rules, held firmly.</h2>
        <p class="doc-desc">
          Consistency comes from restraint. These rules are not suggestions — they are what
          makes a page feel like Corvus even before the copy is read.
        </p>
      </header>

      <div class="fn-rules">
        <article class="fn-rule fn-rule--do">
          <div class="fn-rule__head">
            <span class="fn-rule__icon"><Check :size="18" :stroke-width="1.8" aria-hidden="true" /></span>
            <strong>DO</strong>
          </div>
          <ul>
            <li v-for="item in rulesDo" :key="item">
              <CircleCheck :size="16" :stroke-width="1.8" aria-hidden="true" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </article>

        <article class="fn-rule fn-rule--dont">
          <div class="fn-rule__head">
            <span class="fn-rule__icon"><X :size="18" :stroke-width="1.8" aria-hidden="true" /></span>
            <strong>DON’T</strong>
          </div>
          <ul>
            <li v-for="item in rulesDont" :key="item">
              <X :size="16" :stroke-width="1.8" aria-hidden="true" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </article>
      </div>

      <div class="fn-motion">
        <div v-for="token in motionTokens" :key="token.label" class="fn-motion__item">
          <span>{{ token.label }}</span>
          <strong>{{ token.value }}</strong>
          <p>{{ token.note }}</p>
        </div>
      </div>
    </section>

    <section id="accessibility" class="doc-section">
      <header class="doc-heading">
        <p class="doc-kicker">06 / ACCESSIBILITY &amp; QA</p>
        <h2 class="doc-title">If it fails here, it doesn’t ship.</h2>
        <p class="doc-desc">
          Accessibility and consistency are part of the definition of done, not a final polish pass.
        </p>
      </header>

      <div class="fn-qa">
        <div class="fn-qa__head">
          <span>REVIEW BEFORE SHIP</span>
          <strong>0 EXCEPTIONS</strong>
        </div>
        <div class="fn-qa__grid">
          <div v-for="item in qaChecklist" :key="item" class="fn-qa__item">
            <CircleCheck :size="16" :stroke-width="1.8" aria-hidden="true" />
            <span>{{ item }}</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.fn-principles,
.fn-swatches,
.fn-metrics,
.fn-rules,
.fn-motion,
.fn-qa__grid {
  display: grid;
  gap: 16px;
}

.fn-principles,
.fn-rules {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.fn-principles {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.fn-principle {
  display: flex;
  min-height: 184px;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  padding: 22px;
  border: 1px solid var(--neutral-100);
  border-radius: var(--radius-xl);
  background: var(--paper-50);
}

.fn-principle__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.fn-principle__index,
.fn-mini-label,
.fn-metric-card__head,
.fn-motion__item > span,
.fn-qa__head span {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.fn-principle__icon {
  display: grid;
  width: 36px;
  height: 36px;
  flex: none;
  place-items: center;
  border-radius: 10px;
  background: #fff0ea;
  color: var(--accent-500);
}

.fn-principle__copy {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.fn-principle__copy h3 {
  margin: 0;
  color: var(--ink-900);
  font-size: 18px;
  font-weight: 500;
  letter-spacing: -0.018em;
  line-height: 23px;
}

.fn-principle__copy p {
  margin: 0;
  color: var(--neutral-600);
  font-size: 13px;
  line-height: 20px;
}

.fn-grid-strip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 24px;
  border-radius: var(--radius-xl);
  background: var(--ink-900);
  color: #ffffff;
}

.fn-grid-strip__intro {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.fn-grid-strip__intro span {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.fn-grid-strip__intro p {
  margin: 0;
  color: var(--neutral-500);
  font-size: 12px;
  line-height: 18px;
}

.fn-grid-strip__specs {
  display: flex;
  align-items: center;
  gap: 32px;
  flex-wrap: wrap;
}

.fn-grid-spec {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.fn-grid-spec strong {
  color: #ffffff;
  font-size: 22px;
  font-weight: 500;
  letter-spacing: -0.022em;
  line-height: 27px;
}

.fn-grid-spec span {
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.05em;
}

.fn-swatches {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.fn-swatch {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px;
  border: 1px solid var(--neutral-100);
  border-radius: 18px;
  background: var(--paper-50);
}

.fn-swatch__color {
  display: block;
  height: 48px;
  border-radius: 10px;
}

.fn-swatch__color.is-light {
  box-shadow: inset 0 0 0 1px var(--neutral-200);
}

.fn-swatch__copy {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.fn-swatch__copy strong {
  color: var(--ink-900);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  letter-spacing: 0.04em;
}

.fn-swatch__copy span {
  color: var(--neutral-600);
  font-size: 11px;
  line-height: 16px;
}

.fn-theme-callout {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 22px 24px;
  border-radius: var(--radius-xl);
  background: var(--ink-900);
  color: #ffffff;
}

.fn-theme-callout span {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.fn-theme-callout p {
  margin: 6px 0 0;
  color: var(--neutral-300);
  font-size: 13px;
  line-height: 20px;
}

.fn-theme-callout a {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 6px;
  color: #ffffff;
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  text-decoration: none;
  transition: color 0.2s ease;
}

.fn-theme-callout a svg {
  color: var(--accent-500);
}

.fn-themes {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.fn-theme {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px;
  border: 1px solid var(--neutral-100);
  border-radius: var(--radius-xl);
  background: var(--paper-50);
}

.fn-theme__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.fn-theme__title {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 4px;
}

.fn-theme__title h3 {
  margin: 0;
  color: var(--ink-900);
  font-size: 18px;
  font-weight: 500;
  letter-spacing: -0.018em;
  line-height: 23px;
}

.fn-theme__title code {
  color: var(--accent-700);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.04em;
}

.fn-theme__badge {
  display: inline-flex;
  height: 22px;
  flex: none;
  align-items: center;
  padding: 0 8px;
  border-radius: var(--radius-full);
  background: var(--ink-900);
  color: #ffffff;
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 500;
  line-height: 12px;
  letter-spacing: 0.06em;
}

.fn-theme__fit {
  margin: 0;
  color: var(--neutral-600);
  font-size: 13px;
  line-height: 20px;
}

.fn-theme__character {
  margin: 0;
  color: var(--ink-900);
  font-size: 13px;
  font-weight: 500;
  line-height: 19px;
}

.fn-theme__palette {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 8px;
  margin-top: auto;
  padding-top: 4px;
}

.fn-theme__tone {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 4px;
}

.fn-theme__chip {
  display: block;
  height: 34px;
  border-radius: 9px;
}

.fn-theme__chip.is-light {
  box-shadow: inset 0 0 0 1px var(--neutral-200);
}

.fn-theme__tone-label {
  color: var(--neutral-600);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
}

.fn-theme__tone code {
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 500;
  line-height: 13px;
  letter-spacing: 0.01em;
}

.fn-role-block {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.fn-mini-label {
  margin: 0;
  color: var(--neutral-500);
  letter-spacing: 0.07em;
}

.fn-table-wrap {
  overflow-x: auto;
  border: 1px solid var(--neutral-100);
  border-radius: 20px;
  background: var(--paper-50);
}

.fn-table {
  min-width: 820px;
}

.fn-table__row {
  display: grid;
  grid-template-columns: 210px 240px minmax(0, 1fr);
  gap: 16px;
  align-items: center;
  padding: 14px 24px;
  border-top: 1px solid var(--neutral-100);
}

.fn-table__row--head {
  border-top: 0;
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.fn-table__row strong {
  color: var(--ink-900);
  font-size: 13px;
  font-weight: 500;
  line-height: 19px;
}

.fn-table__row code {
  color: var(--neutral-600);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.02em;
}

.fn-table__row span {
  color: var(--neutral-600);
  font-size: 13px;
  line-height: 20px;
}

.fn-type {
  overflow: hidden;
  border: 1px solid var(--neutral-100);
  border-radius: var(--radius-xl);
  background: var(--paper-50);
}

.fn-type__row {
  display: grid;
  grid-template-columns: 190px minmax(0, 1fr);
  gap: 24px;
  align-items: center;
  padding: 16px 28px;
  border-top: 1px solid var(--neutral-100);
}

.fn-type__row:first-child {
  border-top: 0;
}

.fn-type__meta {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.fn-type__meta span {
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.fn-type__meta p {
  margin: 0;
  color: var(--neutral-600);
  font-size: 11px;
  line-height: 16px;
}

.fn-type__sample {
  margin: 0;
  min-width: 0;
}

.fn-type__sample--display {
  color: var(--ink-900);
  font-size: 40px;
  font-weight: 500;
  letter-spacing: -0.045em;
  line-height: 46px;
}

.fn-type__sample--heading {
  color: var(--ink-900);
  font-size: 32px;
  font-weight: 500;
  letter-spacing: -0.031em;
  line-height: 38px;
}

.fn-type__sample--subhead {
  color: var(--ink-900);
  font-size: 24px;
  font-weight: 500;
  letter-spacing: -0.017em;
  line-height: 30px;
}

.fn-type__sample--body {
  color: #4a4a4a;
  font-size: 16px;
  line-height: 27px;
}

.fn-type__sample--mono {
  color: var(--accent-700);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.06em;
  line-height: 16px;
}

.fn-metrics {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.fn-metric-card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px;
  border: 1px solid var(--neutral-100);
  border-radius: var(--radius-xl);
  background: var(--paper-50);
}

.fn-metric-card__head {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  color: var(--neutral-500);
  letter-spacing: 0.06em;
}

.fn-spacing-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.fn-spacing-pills span {
  display: inline-flex;
  height: 30px;
  align-items: center;
  padding: 0 10px;
  border-radius: 8px;
  background: var(--paper-100);
  color: var(--ink-900);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
}

.fn-radii {
  display: grid;
  grid-template-columns: repeat(8, minmax(0, 1fr));
  gap: 8px;
}

.fn-radius {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.fn-radius > span {
  display: block;
  width: 44px;
  max-width: 100%;
  height: 44px;
  border: 1px solid var(--neutral-200);
  background: var(--paper-100);
}

.fn-radius p {
  margin: 0;
  color: var(--neutral-600);
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 500;
  line-height: 12px;
}

.fn-metric-card__note {
  margin: 0;
  color: var(--neutral-600);
  font-size: 12px;
  line-height: 19px;
}

.fn-rules {
  align-items: start;
}

.fn-rule {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 24px;
  border: 1px solid var(--neutral-100);
  border-radius: var(--radius-xl);
  background: var(--paper-50);
}

.fn-rule__head {
  display: flex;
  align-items: center;
  gap: 10px;
}

.fn-rule__icon {
  display: grid;
  width: 36px;
  height: 36px;
  place-items: center;
  border-radius: 10px;
}

.fn-rule--do .fn-rule__icon {
  background: #e6f9ee;
  color: #1a9b61;
}

.fn-rule--dont .fn-rule__icon {
  background: #fff0ea;
  color: var(--accent-500);
}

.fn-rule__head strong {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.fn-rule--do .fn-rule__head strong {
  color: #146c43;
}

.fn-rule--dont .fn-rule__head strong {
  color: var(--accent-700);
}

.fn-rule ul {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.fn-rule li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  color: #4a4a4a;
  font-size: 13px;
  line-height: 20px;
}

.fn-rule li svg {
  flex: none;
  margin-top: 2px;
}

.fn-rule--do li svg {
  color: #1a9b61;
}

.fn-rule--dont li svg {
  color: var(--accent-700);
}

.fn-motion {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  padding: 24px;
  border-radius: var(--radius-xl);
  background: var(--ink-900);
  color: #ffffff;
}

.fn-motion__item {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.fn-motion__item + .fn-motion__item {
  padding-left: 24px;
  border-left: 1px solid var(--line-dark);
}

.fn-motion__item > span {
  color: var(--accent-500);
}

.fn-motion__item strong {
  color: #ffffff;
  font-size: 15px;
  font-weight: 500;
  line-height: 22px;
}

.fn-motion__item:first-child strong {
  font-size: 20px;
  line-height: 26px;
}

.fn-motion__item:not(:first-child) strong {
  font-family: var(--font-mono);
  font-size: 14px;
}

.fn-motion__item p {
  margin: 0;
  color: #9c9c9c;
  font-size: 12px;
  line-height: 19px;
}

.fn-qa {
  display: flex;
  flex-direction: column;
  gap: 22px;
  padding: 28px;
  border-radius: var(--radius-xl);
  background: var(--ink-900);
  color: #ffffff;
}

.fn-qa__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.fn-qa__head span {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.fn-qa__head span::before {
  content: '';
  width: 8px;
  height: 8px;
  background: var(--accent-500);
}

.fn-qa__head strong {
  display: inline-flex;
  height: 28px;
  align-items: center;
  padding: 0 10px;
  border-radius: var(--radius-full);
  background: rgba(123, 242, 168, 0.24);
  color: #e6f9ee;
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.05em;
}

.fn-qa__grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px 24px;
}

.fn-qa__item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  color: #dedede;
  font-size: 13px;
  line-height: 20px;
}

.fn-qa__item svg {
  flex: none;
  margin-top: 2px;
  color: #7bf2a8;
}

@media (max-width: 1000px) {
  .fn-principles {
    grid-template-columns: 1fr;
  }

  .fn-principle {
    min-height: 0;
  }

  .fn-swatches {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .fn-grid-strip {
    align-items: flex-start;
    flex-direction: column;
  }

  .fn-motion {
    grid-template-columns: 1fr;
  }

  .fn-motion__item + .fn-motion__item {
    padding-top: 18px;
    padding-left: 0;
    border-top: 1px solid var(--line-dark);
    border-left: 0;
  }
}

@media (max-width: 820px) {
  .fn-metrics,
  .fn-rules,
  .fn-qa__grid,
  .fn-themes {
    grid-template-columns: 1fr;
  }

  .fn-type__row {
    grid-template-columns: 1fr;
    gap: 10px;
    padding: 18px 20px;
  }

  .fn-radii {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (max-width: 620px) {
  .fn-swatches {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .fn-theme-callout {
    align-items: flex-start;
    flex-direction: column;
  }

  .fn-grid-strip__specs {
    gap: 20px;
  }

  .fn-qa {
    padding: 22px;
  }

  .fn-qa__head {
    align-items: flex-start;
    flex-direction: column;
  }

  .fn-type__sample--display {
    font-size: 34px;
    line-height: 40px;
  }

  .fn-type__sample--heading {
    font-size: 28px;
    line-height: 34px;
  }
}
</style>
