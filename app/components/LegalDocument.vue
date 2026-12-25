<script setup lang="ts">
export interface LegalSection {
  id?: string
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

defineProps<{
  title: string
  updated: string
  intro: string
  sections: LegalSection[]
}>()
</script>

<template>
  <article class="legal">
    <div class="container">
      <div class="legal__inner">
        <a class="legal__back" href="/">← Back to home</a>
        <p class="section-label">
          <span class="section-label__mark" aria-hidden="true" />
          LEGAL
        </p>
        <h1 class="legal__title">{{ title }}</h1>
        <p class="legal__updated">Last updated: {{ updated }}</p>
        <p class="legal__intro">{{ intro }}</p>

        <div class="legal__sections">
          <section
            v-for="section in sections"
            :id="section.id"
            :key="section.heading"
            class="legal__section"
          >
            <h2>{{ section.heading }}</h2>
            <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
            <ul v-if="section.bullets?.length">
              <li v-for="bullet in section.bullets" :key="bullet">{{ bullet }}</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped>
.legal {
  padding-top: 152px;
  padding-bottom: 112px;
  background: var(--paper-100);
}

.legal__inner {
  max-width: 860px;
  margin-inline: auto;
}

.legal__back {
  display: flex;
  align-items: center;
  width: fit-content;
  min-height: 44px;
  margin-bottom: 28px;
  color: #5f5f5f;
  font-size: 14px;
  font-weight: 500;
  transition: color 0.2s ease;
}

.legal__inner > .section-label {
  display: flex;
  width: fit-content;
  padding-top: 0;
}

.legal__title {
  margin-top: 20px;
  color: var(--ink-900);
  font-size: clamp(38px, 4.4vw, 54px);
  font-weight: 500;
  letter-spacing: -0.042em;
  line-height: 1.08;
}

.legal__updated {
  margin-top: 14px;
  color: #7a7a7a;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.04em;
}

.legal__intro {
  margin-top: 22px;
  color: #3f3f3f;
  font-size: 17px;
  line-height: 27px;
}

.legal__sections {
  display: flex;
  flex-direction: column;
  gap: 36px;
  margin-top: 48px;
  padding-top: 40px;
  border-top: 1px solid var(--neutral-200);
}

.legal__section {
  scroll-margin-top: 110px;
}

.legal__section h2 {
  color: var(--ink-900);
  font-size: 24px;
  font-weight: 500;
  letter-spacing: -0.025em;
  line-height: 30px;
}

.legal__section p {
  margin-top: 10px;
  color: #5f5f5f;
  font-size: 15px;
  line-height: 24px;
}

.legal__section ul {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 12px;
  padding-left: 20px;
  list-style: disc;
  color: #5f5f5f;
  font-size: 15px;
  line-height: 24px;
}

@media (hover: hover) {
  .legal__back:hover {
    color: var(--ink-900);
  }
}

@media (max-width: 760px) {
  .legal {
    padding-top: 112px;
    padding-bottom: 84px;
  }

  .legal__intro {
    font-size: 16px;
    line-height: 25px;
  }

  .legal__sections {
    gap: 30px;
    margin-top: 36px;
    padding-top: 32px;
  }

  .legal__section h2 {
    font-size: 22px;
    line-height: 28px;
  }
}
</style>
