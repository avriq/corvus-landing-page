<script setup lang="ts">
import type { Component } from 'vue'
import {
  ArrowUpRight,
  Blocks,
  Bot,
  CircleCheck,
  LayoutGrid,
  Palette,
  Route,
  Terminal
} from 'lucide-vue-next'
import {
  aiPromptExamples,
  aiWorkflowSteps,
  gettingStartedSteps,
  themeAgentPrompts,
  themeAgentSteps,
  themeConfigSnippet,
  themeGenerateSnippet,
  themeManualBrandSteps,
  themeManualPresetSteps,
  type GettingStartedStep
} from '~/data/documentation'

const stepIcons: Record<GettingStartedStep['icon'], Component> = {
  layout: LayoutGrid,
  blocks: Blocks,
  route: Route,
  check: CircleCheck
}

const principles = [
  {
    index: '01',
    icon: Palette,
    title: 'Design system',
    body: 'Tokens, themes, type, spacing and motion rules. Change a token once; every page follows.'
  },
  {
    index: '02',
    icon: Blocks,
    title: 'UI kit',
    body: 'Reusable cards, forms, tables and page modules built on the same tokens and patterns.'
  },
  {
    index: '03',
    icon: Bot,
    title: 'AI workflow',
    body: 'A documented contract for agents: AGENTS.md, the project skill and reference playbooks.'
  }
]

const pageSteps = [
  {
    index: '01',
    title: 'Add typed content',
    code: 'app/data/<page>.ts',
    body: 'Create interfaces, arrays and helpers. Keep large copy blocks out of templates.'
  },
  {
    index: '02',
    title: 'Compose sections',
    code: 'app/sections/<page>/',
    body: 'Build page blocks from existing components, tokens and CSS. Add v-reveal where it helps.'
  },
  {
    index: '03',
    title: 'Create the route',
    code: 'app/pages/<page>.vue',
    body: 'Use usePageSeo for title, description, OG/Twitter, canonical and JSON-LD.'
  },
  {
    index: '04',
    title: 'Register & verify',
    code: 'nuxt.config.ts',
    body: 'Add prerender: true to routeRules, update sitemap and llms.txt when public, then run typecheck and build.'
  }
]

const pageSnippet = `<script setup lang="ts">
import PageHero from '~/sections/acme/PageHero.vue'
import { acmeContent } from '~/data/acme'

usePageSeo({
  title: 'Acme — Corvus®',
  description: 'A short, concrete description.',
  breadcrumbs: [{ name: 'Acme', path: '/acme' }]
})
<\/script>

<template>
  <div id="top" aria-hidden="true" />
  <PageHero :content="acmeContent.hero" />
</template>`

const docsMap = [
  {
    index: '01',
    kicker: 'START HERE',
    path: '/documentation',
    title: 'Getting started',
    body: 'What the docs are, how to use them, how to ship a page and how agents should work in the repo.'
  },
  {
    index: '02',
    kicker: 'FOUNDATIONS',
    path: '/documentation/foundations',
    title: 'Foundations',
    body: 'Grid, color, typography, spacing, motion, rules and the accessibility checklist.'
  },
  {
    index: '03',
    kicker: 'COMPONENTS',
    path: '/documentation/ui-kit',
    title: 'UI Kit',
    body: 'Available masters, Nuxt components, page patterns and the component-first rule.'
  }
]
</script>

<template>
  <div class="doc-stack">
    <section id="what" class="doc-section">
      <header class="doc-heading">
        <p class="doc-kicker">01 / WHAT THIS IS</p>
        <h2 class="doc-title">The operating manual for Corvus.</h2>
        <p class="doc-desc">
          This documentation is the source of truth for how the Corvus template looks, behaves
          and gets extended. It covers the design system, tokens, rules, reusable UI, page
          patterns and the AI workflow that keeps contributions consistent.
        </p>
      </header>

      <div class="gs-principles">
        <article v-for="item in principles" :key="item.title" class="gs-principle">
          <div class="gs-principle__top">
            <span class="gs-principle__index">{{ item.index }}</span>
            <span class="gs-principle__icon">
              <component :is="item.icon" :size="18" :stroke-width="1.8" aria-hidden="true" />
            </span>
          </div>
          <div class="gs-principle__copy">
            <h3>{{ item.title }}</h3>
            <p>{{ item.body }}</p>
          </div>
        </article>
      </div>
    </section>

    <section id="how" class="doc-section">
      <header class="doc-heading">
        <p class="doc-kicker">02 / HOW TO USE IT</p>
        <h2 class="doc-title">Read the rule, then reach for the part.</h2>
        <p class="doc-desc">
          Most mistakes come from skipping the foundations or copying a page instead of a
          component. Use the same four-step habit for every change.
        </p>
      </header>

      <div class="gs-steps">
        <article v-for="step in gettingStartedSteps" :key="step.index" class="gs-step">
          <div class="gs-step__top">
            <span class="gs-step__index">{{ step.index }}</span>
            <span class="gs-step__icon">
              <component :is="stepIcons[step.icon]" :size="18" :stroke-width="1.8" aria-hidden="true" />
            </span>
          </div>
          <h3>{{ step.title }}</h3>
          <p>{{ step.body }}</p>
        </article>
      </div>
    </section>

    <section id="start" class="doc-section">
      <header class="doc-heading">
        <p class="doc-kicker">03 / START A PAGE</p>
        <h2 class="doc-title">From blank repo to a shipped route.</h2>
        <p class="doc-desc">
          The template is static-first and data-driven. A typical page is four moves: content,
          sections, route and registration.
        </p>
      </header>

      <div class="gs-start">
        <div class="gs-start__steps">
          <article v-for="step in pageSteps" :key="step.index" class="gs-start__row">
            <span class="gs-start__index">{{ step.index }}</span>
            <div class="gs-start__copy">
              <div class="gs-start__title">
                <h3>{{ step.title }}</h3>
                <code class="doc-code">{{ step.code }}</code>
              </div>
              <p>{{ step.body }}</p>
            </div>
          </article>
        </div>

        <div class="gs-start__code">
          <div class="gs-start__code-head">
            <Terminal :size="15" :stroke-width="1.8" aria-hidden="true" />
            <span>MINIMAL PAGE CONTRACT</span>
          </div>
          <pre class="doc-pre"><code>{{ pageSnippet }}</code></pre>
        </div>
      </div>
    </section>

    <section id="theme-setup" class="doc-section">
      <header class="doc-heading">
        <p class="doc-kicker">04 / THEMES</p>
        <h2 class="doc-title">One key for a preset, three colors for your own.</h2>
        <p class="doc-desc">
          Every theme is a token override, not a component rewrite. Activate a predefined preset
          with one setting, or generate a custom palette from your brand colors — manually or
          with an agent.
        </p>
      </header>

      <div class="gs-theme">
        <div class="gs-theme__manual">
          <article class="gs-theme__panel">
            <div class="gs-theme__panel-head">
              <span>MANUAL / PREDEFINED</span>
              <h3>Activate a preset</h3>
            </div>
            <div class="gs-theme__steps">
              <div v-for="step in themeManualPresetSteps" :key="step.index" class="gs-theme__step">
                <span>{{ step.index }}</span>
                <div>
                  <h4>{{ step.title }}</h4>
                  <p>{{ step.body }}</p>
                </div>
              </div>
            </div>
            <pre class="doc-pre"><code>{{ themeConfigSnippet }}</code></pre>
          </article>

          <article class="gs-theme__panel">
            <div class="gs-theme__panel-head">
              <span>MANUAL / YOUR BRAND</span>
              <h3>Generate from brand colors</h3>
            </div>
            <div class="gs-theme__steps">
              <div v-for="step in themeManualBrandSteps" :key="step.index" class="gs-theme__step">
                <span>{{ step.index }}</span>
                <div>
                  <h4>{{ step.title }}</h4>
                  <p>{{ step.body }}</p>
                </div>
              </div>
            </div>
            <pre class="doc-pre"><code>{{ themeGenerateSnippet }}</code></pre>
          </article>
        </div>

        <aside class="gs-theme__agent">
          <div class="gs-theme__panel-head">
            <span>WITH AN AGENT</span>
            <h3>Let the contract carry the work.</h3>
          </div>
          <p class="gs-theme__agent-desc">
            Agents can apply a predefined preset or run the theme generator from your brand
            colors. Point them at the repo contract and ask for verification.
          </p>

          <div class="gs-theme__agent-steps">
            <div v-for="step in themeAgentSteps" :key="step.index" class="gs-theme__step">
              <span>{{ step.index }}</span>
              <div>
                <h4>{{ step.title }}</h4>
                <p>{{ step.body }}</p>
              </div>
            </div>
          </div>

          <div class="gs-theme__prompts">
            <p>PROMPT EXAMPLES</p>
            <blockquote v-for="prompt in themeAgentPrompts" :key="prompt">
              “{{ prompt }}”
            </blockquote>
          </div>

          <NuxtLink class="gs-theme__link" to="/documentation/foundations#themes">
            View all predefined themes
            <ArrowUpRight :size="15" :stroke-width="2" aria-hidden="true" />
          </NuxtLink>
        </aside>
      </div>
    </section>

    <section id="ai" class="doc-section">
      <header class="doc-heading">
        <p class="doc-kicker">05 / AI WORKFLOW</p>
        <h2 class="doc-title">Built for agents as well as people.</h2>
        <p class="doc-desc">
          The repository ships with its own instructions so coding agents do not guess. The
          README explains the commands; the contract lives in the repo and is mirrored here.
        </p>
      </header>

      <div class="gs-ai">
        <div class="gs-ai__head">
          <div>
            <p class="gs-ai__kicker">AI-FRIENDLY / AGENTS + SKILLS</p>
            <h3>Read AGENTS.md before editing anything.</h3>
          </div>
          <span class="gs-ai__badge">AGENTS READY</span>
        </div>

        <p class="gs-ai__intro">
          Agents start at <code class="doc-code">AGENTS.md</code>, load the project skill at
          <code class="doc-code">skills/corvus-template/SKILL.md</code>, then open the matching
          reference playbook. Machine-readable page indexes are also published at
          <code class="doc-code">/llms.txt</code>, <code class="doc-code">/sitemap.xml</code> and
          <code class="doc-code">/robots.txt</code>.
        </p>

        <div class="gs-ai__steps">
          <article v-for="step in aiWorkflowSteps" :key="step.index" class="gs-ai__step">
            <span class="gs-ai__step-index">{{ step.index }}</span>
            <div>
              <h4>{{ step.title }}</h4>
              <p>{{ step.body }}</p>
              <code v-if="step.path" class="doc-code">{{ step.path }}</code>
            </div>
          </article>
        </div>

        <div class="gs-ai__refs">
          <div class="gs-ai__ref">
            <span>PAGE BUILDER</span>
            <code>references/page-builder.md</code>
          </div>
          <div class="gs-ai__ref">
            <span>BUSINESS ADAPTATION</span>
            <code>references/business-adaptation.md</code>
          </div>
          <div class="gs-ai__ref">
            <span>THEMES</span>
            <code>references/themes.md</code>
          </div>
          <div class="gs-ai__ref">
            <span>SEO / GEO</span>
            <code>references/seo-geo.md</code>
          </div>
        </div>
      </div>

      <div class="gs-prompts">
        <p class="gs-prompts__title">EXAMPLE PROMPTS THAT FOLLOW THE CONTRACT</p>
        <div class="gs-prompts__grid">
          <article v-for="item in aiPromptExamples" :key="item.label" class="gs-prompt">
            <span>{{ item.label }}</span>
            <p>“{{ item.prompt }}”</p>
            <NuxtLink v-if="item.link" class="gs-prompt__link" :to="item.link.path">
              {{ item.link.label }}
              <ArrowUpRight :size="14" :stroke-width="2" aria-hidden="true" />
            </NuxtLink>
          </article>
        </div>
      </div>
    </section>

    <section id="map" class="doc-section">
      <header class="doc-heading">
        <p class="doc-kicker">06 / DOCS MAP</p>
        <h2 class="doc-title">Three chapters, one system.</h2>
        <p class="doc-desc">
          The documentation is split by job. Each page ends with a link to the next one, so you
          can read it in order or jump straight to the part you need.
        </p>
      </header>

      <div class="gs-map">
        <NuxtLink v-for="item in docsMap" :key="item.path" class="gs-map__card" :to="item.path">
          <div class="gs-map__top">
            <span class="gs-map__index">{{ item.index }} / {{ item.kicker }}</span>
            <ArrowUpRight :size="16" :stroke-width="1.8" aria-hidden="true" />
          </div>
          <div class="gs-map__copy">
            <h3>{{ item.title }}</h3>
            <p>{{ item.body }}</p>
          </div>
          <span class="gs-map__link">Open chapter</span>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.gs-principles,
.gs-steps,
.gs-map,
.gs-prompts__grid {
  display: grid;
  gap: 16px;
}

.gs-principles,
.gs-steps {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.gs-principles {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.gs-principle,
.gs-step {
  display: flex;
  min-height: 184px;
  flex-direction: column;
  justify-content: space-between;
  gap: 18px;
  padding: 22px;
  border: 1px solid var(--neutral-100);
  border-radius: var(--radius-xl);
  background: var(--paper-50);
}

.gs-principle__top,
.gs-step__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.gs-principle__index,
.gs-step__index,
.gs-start__index {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.gs-principle__icon,
.gs-step__icon {
  display: grid;
  width: 36px;
  height: 36px;
  flex: none;
  place-items: center;
  border-radius: 10px;
  background: #fff0ea;
  color: var(--accent-500);
}

.gs-principle__copy {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.gs-principle__copy h3,
.gs-step h3 {
  margin: 0;
  color: var(--ink-900);
  font-size: 18px;
  font-weight: 500;
  letter-spacing: -0.018em;
  line-height: 23px;
}

.gs-principle__copy p,
.gs-step p {
  margin: 0;
  color: var(--neutral-600);
  font-size: 13px;
  line-height: 20px;
}

.gs-steps {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.gs-step {
  min-height: 230px;
  gap: 14px;
}

.gs-step h3 {
  margin-top: 4px;
}

.gs-step p {
  flex: 1;
}

.gs-start {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: start;
  gap: 16px;
}

.gs-start__steps {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--neutral-100);
  border-radius: var(--radius-xl);
  background: var(--paper-50);
}

.gs-start__row {
  display: flex;
  gap: 16px;
  padding: 22px;
  border-top: 1px solid var(--neutral-100);
}

.gs-start__row:first-child {
  border-top: 0;
}

.gs-start__index {
  padding-top: 5px;
}

.gs-start__copy {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  gap: 6px;
}

.gs-start__title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}

.gs-start__title h3 {
  margin: 0;
  color: var(--ink-900);
  font-size: 17px;
  font-weight: 500;
  letter-spacing: -0.015em;
  line-height: 22px;
}

.gs-start__copy p {
  margin: 0;
  color: var(--neutral-600);
  font-size: 13px;
  line-height: 20px;
}

.gs-start__code {
  display: flex;
  min-width: 0;
  flex-direction: column;
  overflow: hidden;
  border-radius: var(--radius-xl);
  background: var(--ink-900);
}

.gs-start__code-head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px 20px;
  border-bottom: 1px solid var(--line-dark);
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.gs-start__code-head svg {
  color: var(--accent-500);
}

.gs-start__code .doc-pre {
  border-radius: 0;
  background: transparent;
  color: #dedede;
  white-space: pre;
}

.gs-theme {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.86fr);
  align-items: start;
  gap: 16px;
}

.gs-theme__manual {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.gs-theme__panel {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 24px;
  border: 1px solid var(--neutral-100);
  border-radius: var(--radius-xl);
  background: var(--paper-50);
}

.gs-theme__panel-head {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.gs-theme__panel-head span {
  color: var(--accent-700);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.gs-theme__panel-head h3 {
  margin: 0;
  color: var(--ink-900);
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 26px;
}

.gs-theme__steps,
.gs-theme__agent-steps {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.gs-theme__step {
  display: flex;
  gap: 12px;
}

.gs-theme__step > span {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 18px;
  letter-spacing: 0.05em;
}

.gs-theme__step h4 {
  margin: 0 0 3px;
  color: var(--ink-900);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
}

.gs-theme__step p {
  margin: 0;
  color: var(--neutral-600);
  font-size: 12px;
  line-height: 19px;
}

.gs-theme__panel .doc-pre {
  margin: 0;
  padding: 16px;
  border-radius: 14px;
  font-size: 11px;
  line-height: 18px;
  white-space: pre-wrap;
}

.gs-theme__agent {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 24px;
  border-radius: var(--radius-xl);
  background: var(--ink-900);
  color: #ffffff;
}

.gs-theme__agent .gs-theme__panel-head span {
  color: var(--accent-500);
}

.gs-theme__agent .gs-theme__panel-head h3 {
  color: #ffffff;
}

.gs-theme__agent-desc {
  margin: 0;
  color: #9c9c9c;
  font-size: 13px;
  line-height: 21px;
}

.gs-theme__agent .gs-theme__step span {
  color: var(--accent-500);
}

.gs-theme__agent .gs-theme__step h4 {
  color: #ffffff;
}

.gs-theme__agent .gs-theme__step p {
  color: #9c9c9c;
}

.gs-theme__prompts {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 16px;
  border-top: 1px solid var(--line-dark);
}

.gs-theme__prompts p {
  margin: 0 0 2px;
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.07em;
}

.gs-theme__prompts blockquote {
  margin: 0;
  padding: 12px;
  border: 1px solid var(--line-dark);
  border-radius: 12px;
  background: var(--ink-800);
  color: #dedede;
  font-size: 12px;
  line-height: 19px;
}

.gs-theme__link {
  display: inline-flex;
  width: fit-content;
  align-items: center;
  gap: 8px;
  color: #ffffff;
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  text-decoration: none;
  transition: color 0.2s ease;
}

.gs-theme__link svg {
  color: var(--accent-500);
}

.gs-prompt__link {
  display: inline-flex;
  width: fit-content;
  align-items: center;
  gap: 6px;
  margin-top: 2px;
  color: var(--accent-700);
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  text-decoration: none;
}

.gs-prompt__link svg {
  color: var(--accent-500);
  transition: transform 0.24s var(--ease-out);
}

.gs-ai {
  display: flex;
  flex-direction: column;
  gap: 22px;
  padding: 28px;
  border-radius: var(--radius-2xl);
  background: var(--ink-900);
  color: #ffffff;
}

.gs-ai__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.gs-ai__kicker {
  margin: 0 0 8px;
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.07em;
}

.gs-ai__head h3 {
  margin: 0;
  color: #ffffff;
  font-size: 26px;
  font-weight: 500;
  letter-spacing: -0.024em;
  line-height: 32px;
}

.gs-ai__badge {
  display: inline-flex;
  height: 28px;
  flex: none;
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

.gs-ai__intro {
  max-width: 860px;
  margin: 0;
  color: #9c9c9c;
  font-size: 14px;
  line-height: 23px;
}

.gs-ai__intro .doc-code {
  border-color: var(--line-dark);
  background: var(--ink-800);
  color: #dedede;
}

.gs-ai__steps {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.gs-ai__step {
  display: flex;
  gap: 12px;
  padding: 16px;
  border: 1px solid var(--line-dark);
  border-radius: 16px;
  background: var(--ink-800);
}

.gs-ai__step:last-child:nth-child(odd) {
  grid-column: 1 / -1;
}

.gs-ai__step-index {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 18px;
  letter-spacing: 0.05em;
}

.gs-ai__step h4 {
  margin: 0 0 4px;
  color: #ffffff;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
}

.gs-ai__step p {
  margin: 0 0 8px;
  color: #9c9c9c;
  font-size: 12px;
  line-height: 19px;
}

.gs-ai__step .doc-code {
  border-color: var(--line-dark);
  background: var(--ink-900);
  color: #dedede;
  font-size: 10px;
  line-height: 14px;
}

.gs-ai__refs {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}

.gs-ai__ref {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 12px;
  border: 1px solid var(--line-dark);
  border-radius: 12px;
  background: var(--ink-800);
}

.gs-ai__ref span {
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 500;
  line-height: 13px;
  letter-spacing: 0.06em;
}

.gs-ai__ref code {
  color: #dedede;
  font-family: var(--font-mono);
  font-size: 10px;
  line-height: 15px;
}

.gs-ai__ref + .gs-ai__ref {
  margin-left: 0;
}

.gs-prompts {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.gs-prompts__title {
  margin: 0;
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.07em;
}

.gs-prompts__grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.gs-prompt {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 18px;
  border: 1px solid var(--neutral-100);
  border-radius: 18px;
  background: var(--paper-50);
}

.gs-prompt span {
  color: var(--accent-700);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.gs-prompt p {
  margin: 0;
  color: #4a4a4a;
  font-size: 13px;
  line-height: 20px;
}

.gs-map {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.gs-map__card {
  display: flex;
  min-height: 236px;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  padding: 24px;
  border: 1px solid var(--neutral-100);
  border-radius: var(--radius-2xl);
  background: var(--paper-50);
  color: inherit;
  text-decoration: none;
  transition:
    transform 0.3s var(--ease-out),
    box-shadow 0.3s var(--ease-out),
    border-color 0.2s ease;
}

.gs-map__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  color: var(--accent-700);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.gs-map__top svg {
  color: var(--accent-500);
  transition: transform 0.24s var(--ease-out);
}

.gs-map__copy {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.gs-map__copy h3 {
  margin: 0;
  color: var(--ink-900);
  font-size: 22px;
  font-weight: 500;
  letter-spacing: -0.022em;
  line-height: 28px;
}

.gs-map__copy p {
  margin: 0;
  color: var(--neutral-600);
  font-size: 13px;
  line-height: 21px;
}

.gs-map__link {
  color: var(--accent-700);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
}

@media (hover: hover) {
  .gs-map__card:hover {
    border-color: var(--neutral-200);
    box-shadow: 0 18px 46px rgba(17, 17, 17, 0.07);
    transform: translateY(-4px);
  }

  .gs-map__card:hover .gs-map__top svg {
    transform: translate(2px, -2px);
  }

  .gs-theme__link:hover {
    color: var(--accent-soft-text);
  }

  .gs-prompt__link:hover svg {
    transform: translate(2px, -2px);
  }
}

@media (max-width: 1100px) {
  .gs-steps {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .gs-start,
  .gs-theme {
    grid-template-columns: 1fr;
  }

  .gs-ai__refs {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .gs-map {
    grid-template-columns: 1fr;
  }

  .gs-map__card {
    min-height: 0;
  }
}

@media (max-width: 760px) {
  .gs-principles,
  .gs-prompts__grid {
    grid-template-columns: 1fr;
  }

  .gs-steps {
    grid-template-columns: 1fr;
  }

  .gs-principle,
  .gs-step {
    min-height: 0;
  }

  .gs-start__code .doc-pre {
    overflow-x: auto;
  }

  .gs-ai {
    padding: 22px;
  }

  .gs-ai__head {
    flex-direction: column;
  }

  .gs-ai__steps {
    grid-template-columns: 1fr;
  }

  .gs-ai__step:last-child:nth-child(odd) {
    grid-column: auto;
  }

  .gs-ai__refs {
    grid-template-columns: 1fr;
  }
}
</style>
