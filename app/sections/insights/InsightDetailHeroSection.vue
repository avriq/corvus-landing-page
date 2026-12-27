<script setup lang="ts">
import type { Component } from 'vue'
import { ChevronRight, Cloud, Route, ScanSearch, ScrollText, ShieldCheck, Sparkles } from 'lucide-vue-next'
import type { InsightArticle, InsightArticleDetail } from '~/data/insights'

const props = defineProps<{
  article: InsightArticle
  detail: InsightArticleDetail
}>()

const icons: Record<InsightArticle['icon'], Component> = {
  shield: ShieldCheck,
  scan: ScanSearch,
  cloud: Cloud,
  sparkles: Sparkles,
  route: Route,
  scroll: ScrollText
}

const iconComponent = icons[props.article.icon]

const categoryLabel =
  props.article.category === 'field-notes'
    ? 'FIELD NOTES'
    : props.article.category === 'explainers'
      ? 'EXPLAINERS'
      : 'FUNDAMENTALS'
</script>

<template>
  <section class="insight-hero" aria-labelledby="insight-hero-title">
    <span class="insight-hero__glow" aria-hidden="true" />
    <span class="insight-hero__ring" aria-hidden="true" />

    <div class="container insight-hero__inner">
      <div class="insight-hero__top">
        <nav class="insight-hero__breadcrumb" aria-label="Breadcrumb">
          <NuxtLink to="/insights">INSIGHTS</NuxtLink>
          <ChevronRight :size="12" :stroke-width="1.8" aria-hidden="true" />
          <NuxtLink to="/insights">{{ categoryLabel }}</NuxtLink>
          <ChevronRight :size="12" :stroke-width="1.8" aria-hidden="true" />
          <span class="is-current" aria-current="page">{{ article.tag }}</span>
        </nav>
        <p class="insight-hero__issue">
          <span aria-hidden="true" />
          {{ detail.issue }}
        </p>
      </div>

      <div class="insight-hero__content">
        <div class="insight-hero__copy" v-reveal>
          <h1 id="insight-hero-title" class="insight-hero__title">
            <span>{{ detail.titleLines[0] }}</span>
            <span class="dim">{{ detail.titleLines[1] }}</span>
          </h1>
          <p class="insight-hero__deck">{{ detail.deck }}</p>

          <div class="insight-hero__meta">
            <div class="insight-hero__author">
              <span class="insight-hero__avatar" aria-hidden="true">{{ detail.author.initials }}</span>
              <span class="insight-hero__author-copy">
                <strong>{{ detail.author.name }}</strong>
                <span>{{ detail.author.role }}</span>
              </span>
            </div>
            <span class="insight-hero__divider" aria-hidden="true" />
            <div class="insight-hero__details">
              <span>{{ detail.published }}</span>
              <span class="insight-hero__dot" aria-hidden="true" />
              <span>{{ detail.readTime }}</span>
            </div>
          </div>
        </div>

        <div
          class="insight-hero__cover"
          :class="`insight-hero__cover--${article.cover}`"
          aria-hidden="true"
          v-reveal="80"
        >
          <span class="insight-hero__cover-glow" />
          <span class="insight-hero__cover-ring insight-hero__cover-ring--outer" />
          <span class="insight-hero__cover-ring insight-hero__cover-ring--inner" />
          <div class="insight-hero__cover-top">
            <span>{{ article.tag }}</span>
            <span>CORVUS FIELD NOTES</span>
          </div>
          <span class="insight-hero__cover-icon">
            <component :is="iconComponent" :size="46" :stroke-width="1.7" />
          </span>
          <div class="insight-hero__cover-bottom">
            <span>{{ article.date }}</span>
            <span class="insight-hero__cover-chip">
              <i />
              {{ detail.readTime }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.insight-hero {
  position: relative;
  overflow: hidden;
  padding-top: 136px;
  padding-bottom: 88px;
  background: var(--ink-950);
  color: #ffffff;
}

.insight-hero__glow {
  position: absolute;
  top: -260px;
  right: -40px;
  width: 760px;
  height: 760px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 90, 42, 0.13), transparent 68%);
  pointer-events: none;
}

.insight-hero__ring {
  position: absolute;
  top: -20px;
  right: 100px;
  width: 520px;
  height: 520px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 50%;
  pointer-events: none;
}

.insight-hero__inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.insight-hero__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}

.insight-hero__breadcrumb {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.insight-hero__breadcrumb a {
  color: var(--neutral-500);
  transition: color 0.2s ease;
}

.insight-hero__breadcrumb svg {
  color: #5a5a5a;
}

.insight-hero__breadcrumb .is-current {
  color: var(--accent-500);
}

.insight-hero__issue {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.insight-hero__issue > span {
  width: 6px;
  height: 6px;
  background: var(--accent-500);
}

.insight-hero__content {
  display: flex;
  align-items: center;
  gap: 64px;
}

.insight-hero__copy {
  display: flex;
  max-width: 760px;
  flex: 1;
  flex-direction: column;
  gap: 24px;
}

.insight-hero__title {
  margin: 0;
  color: #ffffff;
  font-size: clamp(44px, 4.45vw, 64px);
  font-weight: 500;
  letter-spacing: -0.041em;
  line-height: 1.047;
}

.insight-hero__title span {
  display: block;
}

.insight-hero__title .dim {
  color: #9c9c9c;
}

.insight-hero__deck {
  max-width: 640px;
  color: var(--neutral-300);
  font-size: 19px;
  line-height: 30px;
}

.insight-hero__meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 18px;
  padding-top: 8px;
}

.insight-hero__author {
  display: flex;
  align-items: center;
  gap: 12px;
}

.insight-hero__avatar {
  display: grid;
  width: 44px;
  height: 44px;
  flex: none;
  place-items: center;
  border-radius: 50%;
  background: var(--accent-500);
  color: var(--accent-contrast);
  font-size: 13px;
  font-weight: 600;
  line-height: 16px;
}

.insight-hero__author-copy {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.insight-hero__author-copy strong {
  color: #ffffff;
  font-size: 14px;
  font-weight: 500;
  line-height: 18px;
}

.insight-hero__author-copy span {
  color: var(--neutral-500);
  font-size: 12px;
  line-height: 16px;
}

.insight-hero__divider {
  width: 1px;
  height: 30px;
  background: var(--line-dark);
}

.insight-hero__details {
  display: flex;
  align-items: center;
  gap: 14px;
  color: var(--neutral-300);
  font-size: 12px;
  line-height: 16px;
}

.insight-hero__dot {
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: #5a5a5a;
}

.insight-hero__cover {
  --cover-a: #a16b45;
  --cover-b: #3e514a;
  --cover-c: #122021;
  position: relative;
  display: flex;
  width: 528px;
  height: 430px;
  flex: none;
  flex-direction: column;
  justify-content: space-between;
  padding: 28px;
  overflow: hidden;
  border-radius: var(--radius-2xl);
  background: linear-gradient(155deg, var(--cover-a) 0%, var(--cover-b) 55%, var(--cover-c) 100%);
  isolation: isolate;
}

.insight-hero__cover--teal {
  --cover-a: #2f7a6b;
  --cover-b: #18453f;
  --cover-c: #0a1b1b;
}

.insight-hero__cover--violet {
  --cover-a: #8a70b7;
  --cover-b: #5c468d;
  --cover-c: #22183d;
}

.insight-hero__cover--ember {
  --cover-a: #b3572d;
  --cover-b: #4a2414;
  --cover-c: #150d08;
}

.insight-hero__cover--indigo {
  --cover-a: #3d5b92;
  --cover-b: #24385f;
  --cover-c: #0c1528;
}

.insight-hero__cover--forest {
  --cover-a: #3d6e54;
  --cover-b: #1f3f31;
  --cover-c: #0a1812;
}

.insight-hero__cover-glow {
  position: absolute;
  top: -110px;
  left: -90px;
  z-index: -1;
  width: 360px;
  height: 360px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.19), transparent 68%);
}

.insight-hero__cover-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  transform: translate(-50%, -50%);
}

.insight-hero__cover-ring--outer {
  width: 192px;
  height: 192px;
}

.insight-hero__cover-ring--inner {
  width: 112px;
  height: 112px;
  border-color: rgba(255, 255, 255, 0.16);
}

.insight-hero__cover-top,
.insight-hero__cover-bottom {
  position: relative;
  z-index: 1;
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

.insight-hero__cover-top span:last-child {
  color: rgba(255, 255, 255, 0.7);
  font-size: 10px;
  line-height: 14px;
}

.insight-hero__cover-icon {
  position: absolute;
  top: 50%;
  left: 50%;
  display: grid;
  width: 100px;
  height: 100px;
  place-items: center;
  border-radius: 28px;
  background: rgba(255, 255, 255, 0.14);
  color: #ffffff;
  transform: translate(-50%, -50%);
}

.insight-hero__cover-bottom {
  align-items: flex-end;
}

.insight-hero__cover-chip {
  display: inline-flex;
  height: 32px;
  align-items: center;
  gap: 8px;
  padding: 0 12px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
  letter-spacing: 0;
}

.insight-hero__cover-chip i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--success);
}

@media (hover: hover) {
  .insight-hero__breadcrumb a:hover {
    color: #ffffff;
  }
}

@media (max-width: 1180px) {
  .insight-hero {
    padding-top: 128px;
    padding-bottom: 72px;
  }

  .insight-hero__content {
    align-items: stretch;
    flex-direction: column;
    gap: 44px;
  }

  .insight-hero__copy {
    max-width: 780px;
    flex: none;
  }

  .insight-hero__cover {
    width: 100%;
    max-width: 560px;
    height: 400px;
  }
}

@media (max-width: 760px) {
  .insight-hero {
    padding-top: 112px;
    padding-bottom: 56px;
  }

  .insight-hero__top {
    align-items: flex-start;
    flex-direction: column;
    gap: 14px;
  }

  .insight-hero__title {
    font-size: 42px;
  }

  .insight-hero__deck {
    font-size: 17px;
    line-height: 27px;
  }

  .insight-hero__meta {
    gap: 14px;
  }

  .insight-hero__divider {
    display: none;
  }

  .insight-hero__cover {
    height: 350px;
    padding: 22px;
  }

  .insight-hero__cover-top span:last-child {
    display: none;
  }
}
</style>
