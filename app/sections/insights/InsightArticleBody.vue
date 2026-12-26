<script setup lang="ts">
import type { Component } from 'vue'
import { ref } from 'vue'
import {
  ArrowUpRight,
  ChevronRight,
  CircleCheck,
  Cloud,
  Link as LinkIcon,
  Linkedin,
  Lock,
  Quote,
  RotateCcw,
  Route,
  ScanSearch,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Twitter
} from 'lucide-vue-next'
import type {
  InsightArticle,
  InsightArticleDetail,
  InsightMoveIcon
} from '~/data/insights'

const props = defineProps<{
  article: InsightArticle
  detail: InsightArticleDetail
  nextArticle: InsightArticle
}>()

const articleIcons: Record<InsightArticle['icon'], Component> = {
  shield: ShieldCheck,
  scan: ScanSearch,
  cloud: Cloud,
  sparkles: Sparkles,
  route: Route,
  scroll: ScrollText
}

const moveIcons: Record<InsightMoveIcon, Component> = {
  shield: ShieldCheck,
  route: Route,
  rotate: RotateCcw,
  scan: ScanSearch,
  cloud: Cloud,
  lock: Lock,
  sparkles: Sparkles,
  scroll: ScrollText
}

const nextIcon = computed(() => articleIcons[props.nextArticle.icon])

const requestUrl = useRequestURL()
const shareUrl = computed(() => requestUrl.href)
const encodedUrl = computed(() => encodeURIComponent(shareUrl.value))
const linkedInUrl = computed(
  () => `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl.value}`
)
const twitterUrl = computed(
  () =>
    `https://twitter.com/intent/tweet?url=${encodedUrl.value}&text=${encodeURIComponent(
      props.article.title
    )}`
)

const fieldNoteLabel = computed(
  () => `FIELD NOTE / ${props.article.tag.split('/').pop()?.trim() ?? '01'}`
)

const copied = ref(false)

async function copyLink() {
  if (!import.meta.client) return
  try {
    await navigator.clipboard.writeText(shareUrl.value)
    copied.value = true
    window.setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <section class="insight-article" aria-label="Article">
    <div class="container insight-article__inner">
      <aside class="insight-article__rail insight-article__rail--left" aria-label="Article guide">
        <nav class="insight-article__toc" aria-label="In this guide">
          <p class="insight-article__label">IN THIS GUIDE</p>
          <a
            v-for="(item, index) in detail.toc"
            :key="item"
            class="insight-article__toc-item"
            :class="{ 'is-first': index === 0 }"
            :href="`#insight-section-${index + 1}`"
          >
            <span class="insight-article__toc-number">{{ String(index + 1).padStart(2, '0') }}</span>
            <span class="insight-article__toc-label">{{ item }}</span>
          </a>
        </nav>

        <span class="insight-article__divider" aria-hidden="true" />

        <div class="insight-article__author">
          <p class="insight-article__label">WRITTEN BY</p>
          <div class="insight-article__author-row">
            <span class="insight-article__avatar" aria-hidden="true">{{ detail.author.initials }}</span>
            <div class="insight-article__author-copy">
              <strong>{{ detail.author.name }}</strong>
              <span>{{ detail.author.role }}</span>
            </div>
          </div>
        </div>

        <span class="insight-article__divider" aria-hidden="true" />

        <div class="insight-article__topics">
          <p class="insight-article__label">FILED UNDER</p>
          <div class="insight-article__tags">
            <span v-for="topic in detail.topics" :key="topic">{{ topic }}</span>
          </div>
        </div>
      </aside>

      <article class="insight-article__content">
        <p class="insight-article__lead">{{ detail.lead }}</p>

        <div class="insight-article__paragraphs">
          <p v-for="(paragraph, index) in detail.intro" :key="index">{{ paragraph }}</p>
        </div>

        <section id="insight-section-1" class="insight-article__section" aria-labelledby="insight-section-1-title">
          <header class="insight-article__heading">
            <p class="insight-article__kicker">{{ detail.sectionOne.label }}</p>
            <h2 id="insight-section-1-title">{{ detail.sectionOne.title }}</h2>
          </header>
          <div class="insight-article__stats">
            <div v-for="stat in detail.sectionOne.stats" :key="stat.value" class="insight-article__stat">
              <strong>{{ stat.value }}</strong>
              <span>{{ stat.label }}</span>
            </div>
          </div>
        </section>

        <section id="insight-section-2" class="insight-article__section" aria-labelledby="insight-section-2-title">
          <header class="insight-article__heading">
            <p class="insight-article__kicker">{{ detail.sectionTwo.label }}</p>
            <h2 id="insight-section-2-title">{{ detail.sectionTwo.title }}</h2>
          </header>
          <div class="insight-article__paragraphs">
            <p v-for="(paragraph, index) in detail.sectionTwo.paragraphs" :key="index">{{ paragraph }}</p>
          </div>
          <figure class="insight-article__quote">
            <span class="insight-article__quote-rule" aria-hidden="true" />
            <div class="insight-article__quote-copy">
              <Quote :size="26" :stroke-width="1.8" aria-hidden="true" />
              <blockquote>{{ detail.sectionTwo.quote }}</blockquote>
              <figcaption>{{ detail.sectionTwo.quoteAttribution }}</figcaption>
            </div>
          </figure>
        </section>

        <section id="insight-section-3" class="insight-article__section" aria-labelledby="insight-section-3-title">
          <header class="insight-article__heading">
            <p class="insight-article__kicker">{{ detail.sectionThree.label }}</p>
            <h2 id="insight-section-3-title">{{ detail.sectionThree.title }}</h2>
          </header>
          <p class="insight-article__text">{{ detail.sectionThree.intro }}</p>

          <div class="insight-article__moves">
            <article
              v-for="move in detail.sectionThree.moves"
              :key="move.index"
              class="insight-article__move"
            >
              <div class="insight-article__move-top">
                <span class="insight-article__move-index">{{ move.index }}</span>
                <span class="insight-article__move-icon">
                  <component :is="moveIcons[move.icon]" :size="18" :stroke-width="1.8" aria-hidden="true" />
                </span>
              </div>
              <div class="insight-article__move-copy">
                <h3>{{ move.title }}</h3>
                <p>{{ move.body }}</p>
              </div>
            </article>
          </div>

          <aside class="insight-article__field-note">
            <span class="insight-article__field-note-icon" aria-hidden="true">
              <Sparkles :size="20" :stroke-width="1.8" />
            </span>
            <div>
              <p class="insight-article__field-note-label">{{ fieldNoteLabel }}</p>
              <p class="insight-article__field-note-text">{{ detail.sectionThree.fieldNote }}</p>
            </div>
          </aside>
        </section>

        <section id="insight-section-4" class="insight-article__section" aria-labelledby="insight-section-4-title">
          <header class="insight-article__heading">
            <p class="insight-article__kicker">{{ detail.sectionFour.label }}</p>
            <h2 id="insight-section-4-title">{{ detail.sectionFour.title }}</h2>
          </header>
          <div class="insight-article__paragraphs">
            <p v-for="(paragraph, index) in detail.sectionFour.paragraphs" :key="index">{{ paragraph }}</p>
          </div>

          <div class="insight-article__takeaway">
            <p class="insight-article__takeaway-label">
              <span aria-hidden="true" />
              THE TAKEAWAY
            </p>
            <ul>
              <li v-for="item in detail.sectionFour.takeaways" :key="item">
                <CircleCheck :size="18" :stroke-width="1.8" aria-hidden="true" />
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>

          <NuxtLink
            class="insight-next"
            :to="`/insights/${nextArticle.slug}`"
            :aria-label="`Read next: ${nextArticle.title}`"
          >
            <div class="insight-next__thumb" :class="`insight-next__thumb--${nextArticle.cover}`" aria-hidden="true">
              <span class="insight-next__thumb-glow" />
              <span class="insight-next__thumb-ring" />
              <span class="insight-next__thumb-icon">
                <component :is="nextIcon" :size="18" :stroke-width="1.8" />
              </span>
            </div>
            <div class="insight-next__copy">
              <p class="insight-next__kicker">{{ detail.nextKicker }}</p>
              <h3>{{ nextArticle.title }}</h3>
              <p class="insight-next__meta">{{ nextArticle.date }} · {{ nextArticle.readTime }} READ</p>
            </div>
            <span class="insight-next__arrow" aria-hidden="true">
              <ChevronRight :size="18" :stroke-width="1.8" />
            </span>
          </NuxtLink>
        </section>
      </article>

      <aside class="insight-article__rail insight-article__rail--right" aria-label="Share and subscribe">
        <div class="insight-share">
          <p class="insight-article__label">SHARE</p>
          <div class="insight-share__buttons">
            <a
              :href="linkedInUrl"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on LinkedIn"
            >
              <Linkedin :size="17" :stroke-width="1.8" aria-hidden="true" />
            </a>
            <a
              :href="twitterUrl"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on X"
            >
              <Twitter :size="17" :stroke-width="1.8" aria-hidden="true" />
            </a>
            <button
              type="button"
              :class="{ 'is-copied': copied }"
              :aria-label="copied ? 'Link copied' : 'Copy article link'"
              @click="copyLink"
            >
              <LinkIcon :size="17" :stroke-width="1.8" aria-hidden="true" />
            </button>
          </div>
        </div>

        <InsightsBriefMiniForm />

        <div class="insight-audit-mini">
          <p class="insight-audit-mini__label">NEED A SECOND SET OF EYES?</p>
          <p class="insight-audit-mini__title">
            Bring us the environment that keeps you up at night.
          </p>
          <NuxtLink to="/schedule-audit">
            Schedule audit
            <ArrowUpRight :size="15" :stroke-width="2" aria-hidden="true" />
          </NuxtLink>
        </div>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.insight-article {
  padding-top: 88px;
  padding-bottom: 104px;
  background: var(--paper-100);
  color: var(--ink-900);
}

.insight-article__inner {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr) 228px;
  column-gap: 72px;
  align-items: start;
}

.insight-article__rail {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.insight-article__rail--right {
  position: sticky;
  top: 124px;
  gap: 24px;
}

.insight-article__label {
  margin: 0;
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.insight-article__divider {
  width: 100%;
  height: 1px;
  background: var(--neutral-200);
}

.insight-article__toc {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.insight-article__toc-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  color: var(--neutral-600);
  font-size: 13px;
  line-height: 19px;
  transition: color 0.2s ease;
}

.insight-article__toc-number {
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 19px;
  letter-spacing: 0.04em;
}

.insight-article__toc-item.is-first {
  color: var(--ink-900);
  font-weight: 500;
}

.insight-article__toc-item.is-first .insight-article__toc-number {
  color: var(--accent-500);
}

.insight-article__author {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.insight-article__author-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.insight-article__avatar {
  display: grid;
  width: 38px;
  height: 38px;
  flex: none;
  place-items: center;
  border-radius: 50%;
  background: var(--ink-900);
  color: #ffffff;
  font-size: 11px;
  font-weight: 600;
  line-height: 14px;
}

.insight-article__author-copy {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.insight-article__author-copy strong {
  color: var(--ink-900);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
}

.insight-article__author-copy span {
  color: var(--neutral-500);
  font-size: 11px;
  line-height: 16px;
}

.insight-article__topics {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.insight-article__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.insight-article__tags span {
  display: inline-flex;
  height: 30px;
  align-items: center;
  padding: 0 12px;
  border: 1px solid var(--neutral-200);
  border-radius: var(--radius-full);
  background: var(--paper-50);
  color: #4a4a4a;
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
}

.insight-article__content {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 32px;
}

.insight-article__lead {
  margin: 0;
  color: #1f1f1f;
  font-size: 22px;
  letter-spacing: -0.011em;
  line-height: 34px;
}

.insight-article__paragraphs {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.insight-article__paragraphs p,
.insight-article__text {
  margin: 0;
  color: #4a4a4a;
  font-size: 17px;
  line-height: 29px;
}

.insight-article__section {
  display: flex;
  flex-direction: column;
  gap: 32px;
  scroll-margin-top: 124px;
}

.insight-article__heading {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.insight-article__kicker {
  margin: 0;
  color: var(--accent-700);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.insight-article__heading h2 {
  margin: 0;
  color: var(--ink-900);
  font-size: 34px;
  font-weight: 500;
  letter-spacing: -0.026em;
  line-height: 40px;
}

.insight-article__stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  padding-top: 18px;
  border-top: 1px solid var(--neutral-200);
}

.insight-article__stat {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.insight-article__stat strong {
  color: var(--ink-900);
  font-size: 36px;
  font-weight: 500;
  letter-spacing: -0.031em;
  line-height: 40px;
}

.insight-article__stat span {
  color: var(--neutral-600);
  font-size: 12px;
  line-height: 18px;
}

.insight-article__quote {
  display: flex;
  align-items: center;
  gap: 22px;
  margin: 0;
  padding: 28px;
  border: 1px solid var(--neutral-100);
  border-radius: var(--radius-xl);
  background: var(--paper-50);
}

.insight-article__quote-rule {
  width: 4px;
  height: 104px;
  flex: none;
  border-radius: 2px;
  background: var(--accent-500);
}

.insight-article__quote-copy {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 12px;
}

.insight-article__quote-copy svg {
  color: var(--accent-500);
}

.insight-article__quote-copy blockquote {
  margin: 0;
  color: var(--ink-900);
  font-size: 24px;
  font-weight: 500;
  letter-spacing: -0.017em;
  line-height: 33px;
}

.insight-article__quote-copy figcaption {
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.insight-article__moves {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.insight-article__move {
  display: flex;
  min-height: 214px;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  padding: 20px;
  border: 1px solid var(--neutral-100);
  border-radius: 20px;
  background: var(--paper-50);
}

.insight-article__move-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.insight-article__move-index {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.insight-article__move-icon {
  display: grid;
  width: 36px;
  height: 36px;
  flex: none;
  place-items: center;
  border-radius: 10px;
  background: #fff0ea;
  color: var(--accent-500);
}

.insight-article__move-copy {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.insight-article__move-copy h3 {
  margin: 0;
  color: var(--ink-900);
  font-size: 17px;
  font-weight: 500;
  letter-spacing: -0.018em;
  line-height: 22px;
}

.insight-article__move-copy p {
  margin: 0;
  color: var(--neutral-600);
  font-size: 13px;
  line-height: 20px;
}

.insight-article__field-note {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  padding: 28px;
  border-radius: var(--radius-xl);
  background: var(--ink-900);
  color: #ffffff;
}

.insight-article__field-note-icon {
  display: grid;
  width: 44px;
  height: 44px;
  flex: none;
  place-items: center;
  border-radius: 12px;
  background: var(--accent-500);
  color: #1a0a05;
}

.insight-article__field-note-label {
  margin: 0 0 10px;
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.insight-article__field-note-text {
  margin: 0;
  color: #ffffff;
  font-size: 21px;
  font-weight: 500;
  letter-spacing: -0.014em;
  line-height: 30px;
}

.insight-article__takeaway {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px;
  border: 1px solid var(--neutral-100);
  border-radius: var(--radius-xl);
  background: var(--paper-50);
}

.insight-article__takeaway-label {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  color: var(--accent-700);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.insight-article__takeaway-label span {
  width: 8px;
  height: 8px;
  background: var(--accent-500);
}

.insight-article__takeaway ul {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.insight-article__takeaway li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  color: #222222;
  font-size: 15px;
  font-weight: 500;
  line-height: 23px;
}

.insight-article__takeaway li svg {
  flex: none;
  margin-top: 2px;
  color: var(--accent-500);
}

.insight-next {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 14px 18px 14px 14px;
  border: 1px solid var(--neutral-100);
  border-radius: var(--radius-xl);
  background: var(--paper-50);
  color: inherit;
  transition:
    transform 0.3s var(--ease-out),
    box-shadow 0.3s var(--ease-out);
}

.insight-next__thumb {
  --cover-a: #a16b45;
  --cover-b: #3e514a;
  --cover-c: #122021;
  position: relative;
  width: 156px;
  height: 112px;
  flex: none;
  overflow: hidden;
  border-radius: 18px;
  background: linear-gradient(155deg, var(--cover-a) 0%, var(--cover-b) 55%, var(--cover-c) 100%);
}

.insight-next__thumb--teal {
  --cover-a: #2f7a6b;
  --cover-b: #18453f;
  --cover-c: #0a1b1b;
}

.insight-next__thumb--violet {
  --cover-a: #8a70b7;
  --cover-b: #5c468d;
  --cover-c: #22183d;
}

.insight-next__thumb--ember {
  --cover-a: #b3572d;
  --cover-b: #4a2414;
  --cover-c: #150d08;
}

.insight-next__thumb--indigo {
  --cover-a: #3d5b92;
  --cover-b: #24385f;
  --cover-c: #0c1528;
}

.insight-next__thumb--forest {
  --cover-a: #3d6e54;
  --cover-b: #1f3f31;
  --cover-c: #0a1812;
}

.insight-next__thumb-glow {
  position: absolute;
  top: -40px;
  left: -30px;
  width: 170px;
  height: 170px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.16), transparent 68%);
}

.insight-next__thumb-ring {
  position: absolute;
  top: 10px;
  left: 42px;
  width: 92px;
  height: 92px;
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 50%;
}

.insight-next__thumb-icon {
  position: absolute;
  top: 38px;
  left: 70px;
  display: grid;
  width: 36px;
  height: 36px;
  place-items: center;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.14);
  color: #ffffff;
}

.insight-next__copy {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  gap: 6px;
}

.insight-next__kicker {
  margin: 0;
  color: var(--accent-700);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.insight-next__copy h3 {
  margin: 0;
  color: var(--ink-900);
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 26px;
}

.insight-next__meta {
  margin: 0;
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.insight-next__arrow {
  display: grid;
  width: 40px;
  height: 40px;
  flex: none;
  place-items: center;
  border-radius: 12px;
  background: var(--ink-900);
  color: #ffffff;
}

.insight-share {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.insight-share__buttons {
  display: flex;
  gap: 8px;
}

.insight-share__buttons a,
.insight-share__buttons button {
  display: grid;
  width: 40px;
  height: 40px;
  place-items: center;
  border: 1px solid var(--neutral-200);
  border-radius: 50%;
  background: var(--paper-50);
  color: var(--ink-900);
  transition:
    border-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s var(--ease-out);
}

.insight-share__buttons button.is-copied {
  border-color: var(--accent-500);
  color: var(--accent-700);
}

.insight-audit-mini {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 22px;
  border: 1px solid var(--neutral-100);
  border-radius: var(--radius-xl);
  background: var(--paper-50);
}

.insight-audit-mini__label {
  margin: 0;
  color: var(--accent-700);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.insight-audit-mini__title {
  margin: 0;
  color: var(--ink-900);
  font-size: 17px;
  font-weight: 500;
  letter-spacing: -0.018em;
  line-height: 23px;
}

.insight-audit-mini a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--accent-700);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
}

.insight-audit-mini a svg {
  color: var(--accent-500);
}

@media (hover: hover) {
  .insight-article__toc-item:hover {
    color: var(--ink-900);
  }

  .insight-share__buttons a:hover,
  .insight-share__buttons button:hover {
    border-color: var(--accent-500);
    color: var(--accent-700);
    transform: translateY(-2px);
  }

  .insight-next:hover {
    box-shadow: 0 18px 46px rgba(17, 17, 17, 0.08);
    transform: translateY(-3px);
  }

  .insight-audit-mini a:hover {
    color: var(--accent-600);
  }
}

@media (max-width: 1180px) {
  .insight-article__inner {
    grid-template-columns: 200px minmax(0, 1fr);
    column-gap: 56px;
  }

  .insight-article__rail--right {
    display: none;
  }
}

@media (max-width: 900px) {
  .insight-article {
    padding-top: 64px;
    padding-bottom: 80px;
  }

  .insight-article__inner {
    grid-template-columns: minmax(0, 1fr);
  }

  .insight-article__rail--left {
    display: none;
  }

  .insight-article__heading h2 {
    font-size: 30px;
    line-height: 36px;
  }

  .insight-article__moves {
    grid-template-columns: 1fr;
  }

  .insight-article__move {
    min-height: 0;
  }
}

@media (max-width: 640px) {
  .insight-article__lead {
    font-size: 20px;
    line-height: 31px;
  }

  .insight-article__stats {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .insight-article__quote {
    padding: 22px;
  }

  .insight-article__quote-rule {
    display: none;
  }

  .insight-article__quote-copy blockquote {
    font-size: 21px;
    line-height: 29px;
  }

  .insight-article__field-note {
    padding: 22px;
  }

  .insight-article__field-note-text {
    font-size: 19px;
    line-height: 27px;
  }

  .insight-next {
    align-items: flex-start;
    flex-wrap: wrap;
  }

  .insight-next__thumb {
    width: 100%;
    height: 112px;
  }

  .insight-next__copy {
    flex-basis: calc(100% - 80px);
  }
}
</style>
