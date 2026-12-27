<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { pagePatterns, uiKitGroups } from '~/data/documentation'
import UiKitPreview from './UiKitPreview.vue'

const kitSteps = [
  {
    index: '01',
    title: 'Check the kit first',
    body: 'Search this page and app/components before creating anything new. Most page needs are already covered.'
  },
  {
    index: '02',
    title: 'Use typed props',
    body: 'Pass data through props and slots instead of copying markup. Nuxt auto-imports components in templates.'
  },
  {
    index: '03',
    title: 'Extend, don’t fork',
    body: 'Add a prop, variant or scoped modifier to the existing master. Keep names and variants aligned with the UI Kit.'
  }
]

const kitSnippet = `<script setup lang="ts">
import { serviceIndexItems } from '~/data/servicesIndex'

const columns = [{ key: 'provider', label: 'PROVIDER', primary: true }]
const rows = [{ provider: 'Amazon Web Services' }]
<\/script>

<template>
  <ServiceIndexPanel :items="serviceIndexItems" />
  <DataTable :columns="columns" :rows="rows" />
</template>`
</script>

<template>
  <div class="doc-stack">
    <section id="using-the-kit" class="doc-section">
      <header class="doc-heading">
        <p class="doc-kicker">01 / HOW TO USE THE KIT</p>
        <h2 class="doc-title">Compose pages from parts that already exist.</h2>
        <p class="doc-desc">
          Components are typed, token-driven and auto-imported. The fastest and safest way to
          add a page is to arrange existing pieces and only extend the kit when something is
          genuinely missing.
        </p>
      </header>

      <div class="ui-how">
        <div class="ui-how__steps">
          <article v-for="step in kitSteps" :key="step.index" class="ui-how__step">
            <span class="ui-how__index">{{ step.index }}</span>
            <div>
              <h3>{{ step.title }}</h3>
              <p>{{ step.body }}</p>
            </div>
          </article>
        </div>

        <div class="ui-how__code">
          <div class="ui-how__code-head">
            <span>COMPONENT USAGE / DATA IN, UI OUT</span>
          </div>
          <pre class="doc-pre"><code>{{ kitSnippet }}</code></pre>
        </div>
      </div>
    </section>

    <section id="inventory" class="doc-section">
      <header class="doc-heading">
        <p class="doc-kicker">02 / UI KIT INVENTORY</p>
        <h2 class="doc-title">Components you can reach for.</h2>
        <p class="doc-desc">
          Every reusable master lives on the UI Kit page. Current library, grouped by job — use
          the master, not a copy of a screenshot.
        </p>
      </header>

      <div class="ui-inventory">
        <article v-for="group in uiKitGroups" :key="group.index" class="ui-inventory__card">
          <div class="ui-inventory__head">
            <span class="ui-inventory__tag">{{ group.index }} / {{ group.tag }}</span>
            <span class="ui-inventory__count">{{ group.count }}</span>
          </div>
          <h3>{{ group.title }}</h3>
          <div class="ui-inventory__items">
            <div v-for="item in group.items" :key="item.name" class="ui-item">
              <div class="ui-item__head">
                <h4>{{ item.name }}</h4>
              </div>
              <div class="ui-item__preview" inert>
                <UiKitPreview :kind="item.preview" />
              </div>
              <pre class="doc-pre ui-item__code"><code>{{ item.code }}</code></pre>
            </div>
          </div>
        </article>
      </div>
    </section>

    <section id="patterns" class="doc-section">
      <header class="doc-heading">
        <p class="doc-kicker">03 / PAGE PATTERNS</p>
        <h2 class="doc-title">Repeat the rhythm, not the screen.</h2>
        <p class="doc-desc">
          Pages are assemblies of the same few moves. Match the pattern, then let the content
          decide the details.
        </p>
      </header>

      <div class="ui-patterns-wrap">
        <div class="ui-patterns" role="table" aria-label="Page patterns">
          <div class="ui-patterns__row ui-patterns__row--head" role="row">
            <span role="columnheader">ROUTE</span>
            <span role="columnheader">PATTERN</span>
            <span role="columnheader">PRIMARY ACTION</span>
          </div>
          <div v-for="item in pagePatterns" :key="item.route" class="ui-patterns__row" role="row">
            <code role="cell">{{ item.route }}</code>
            <span role="cell">{{ item.pattern }}</span>
            <strong role="cell">{{ item.action }}</strong>
          </div>
        </div>
      </div>

      <div class="ui-note">
        <div>
          <p>RULE / COMPONENT FIRST</p>
          <strong>A new pattern is only done when it exists in the UI Kit.</strong>
        </div>
        <NuxtLink to="/documentation/foundations#rules">
          Read the rules
          <ArrowUpRight :size="15" :stroke-width="2" aria-hidden="true" />
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.ui-how {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: start;
  gap: 16px;
}

.ui-how__steps {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--neutral-100);
  border-radius: var(--radius-xl);
  background: var(--paper-50);
}

.ui-how__step {
  display: flex;
  gap: 16px;
  padding: 22px;
  border-top: 1px solid var(--neutral-100);
}

.ui-how__step:first-child {
  border-top: 0;
}

.ui-how__index {
  padding-top: 3px;
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.ui-how__step h3 {
  margin: 0 0 6px;
  color: var(--ink-900);
  font-size: 17px;
  font-weight: 500;
  letter-spacing: -0.015em;
  line-height: 22px;
}

.ui-how__step p {
  margin: 0;
  color: var(--neutral-600);
  font-size: 13px;
  line-height: 20px;
}

.ui-how__code {
  overflow: hidden;
  border-radius: var(--radius-xl);
  background: var(--ink-900);
}

.ui-how__code-head {
  padding: 16px 20px;
  border-bottom: 1px solid var(--line-dark);
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.ui-how__code .doc-pre {
  border-radius: 0;
  background: transparent;
  white-space: pre;
}

.ui-inventory {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ui-inventory__card {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 24px;
  border: 1px solid var(--neutral-100);
  border-radius: var(--radius-xl);
  background: var(--paper-50);
}

.ui-inventory__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.ui-inventory__tag {
  color: var(--accent-700);
}

.ui-inventory__count {
  color: var(--neutral-500);
}

.ui-inventory__card h3 {
  margin: 0;
  color: var(--ink-900);
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 26px;
}

.ui-inventory__items {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.ui-item {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 12px;
  padding: 14px;
  border: 1px solid var(--neutral-100);
  border-radius: 18px;
  background: var(--paper-100);
}

.ui-item__head h4 {
  margin: 0;
  color: var(--ink-900);
  font-size: 15px;
  font-weight: 500;
  letter-spacing: -0.012em;
  line-height: 20px;
}

.ui-item__preview {
  display: flex;
  height: 360px;
  align-items: center;
  justify-content: center;
  padding: 18px;
  overflow: hidden;
  border: 1px solid var(--neutral-100);
  border-radius: 14px;
  background: var(--paper-50);
}

.ui-item__code {
  margin: 0;
  padding: 14px;
  border-radius: 14px;
  font-size: 11px;
  line-height: 18px;
  white-space: pre-wrap;
  word-break: break-word;
}

.ui-patterns-wrap {
  overflow-x: auto;
  border: 1px solid var(--neutral-100);
  border-radius: 20px;
  background: var(--paper-50);
}

.ui-patterns {
  min-width: 860px;
}

.ui-patterns__row {
  display: grid;
  grid-template-columns: 160px 440px minmax(0, 1fr);
  gap: 16px;
  align-items: center;
  padding: 14px 24px;
  border-top: 1px solid var(--neutral-100);
}

.ui-patterns__row--head {
  border-top: 0;
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.ui-patterns__row code {
  color: var(--ink-900);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.2px;
}

.ui-patterns__row span {
  color: var(--neutral-600);
  font-size: 12px;
  line-height: 19px;
}

.ui-patterns__row strong {
  color: var(--accent-700);
  font-size: 12px;
  font-weight: 500;
  line-height: 19px;
}

.ui-note {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 24px;
  border-radius: var(--radius-xl);
  background: var(--ink-900);
  color: #ffffff;
}

.ui-note p {
  margin: 0 0 6px;
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.ui-note strong {
  color: #ffffff;
  font-size: 18px;
  font-weight: 500;
  letter-spacing: -0.015em;
  line-height: 24px;
}

.ui-note a {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 6px;
  color: #ffffff;
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  text-decoration: none;
}

.ui-note a svg {
  color: var(--accent-500);
  transition: transform 0.24s var(--ease-out);
}

@media (hover: hover) {
  .ui-note a:hover svg {
    transform: translate(2px, -2px);
  }
}

@media (max-width: 900px) {
  .ui-how {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 760px) {
  .ui-inventory__items {
    grid-template-columns: 1fr;
  }

  .ui-item__preview {
    padding: 14px;
  }

  .ui-note {
    align-items: flex-start;
    flex-direction: column;
    gap: 14px;
  }

  .ui-how__code .doc-pre {
    overflow-x: auto;
  }
}
</style>
