<script setup lang="ts">
import { computed } from 'vue'
import { ChevronRight } from 'lucide-vue-next'
import { docsMeta, docsPages } from '~/data/documentation'

defineProps<{
  breadcrumb: string
  titleLines: [string, string]
  deck: string
}>()

const route = useRoute()

const activeIndex = computed(() => {
  const index = docsPages.findIndex((page) => page.path === route.path)
  return index >= 0 ? index : 0
})

const activeChapter = computed(() => docsPages[activeIndex.value]!)

function chapterNumber(index: number) {
  return String(index + 1).padStart(2, '0')
}

const chapterTotal = String(docsPages.length).padStart(2, '0')
</script>

<template>
  <section class="docs-hero">
    <span class="docs-hero__glow" aria-hidden="true" />
    <span class="docs-hero__ring" aria-hidden="true" />

    <div class="container docs-hero__inner">
      <div class="docs-hero__top">
        <nav class="docs-hero__breadcrumb" aria-label="Breadcrumb">
          <NuxtLink to="/">HOME</NuxtLink>
          <ChevronRight :size="12" :stroke-width="1.8" aria-hidden="true" />
          <NuxtLink to="/documentation">DOCUMENTATION</NuxtLink>
          <ChevronRight :size="12" :stroke-width="1.8" aria-hidden="true" />
          <span class="is-current" aria-current="page">{{ breadcrumb }}</span>
        </nav>
        <p class="docs-hero__mark">
          <span aria-hidden="true" />
          {{ docsMeta.mark }}
        </p>
      </div>

      <div class="docs-hero__content">
        <div class="docs-hero__copy">
          <p class="docs-hero__chapter">
            CHAPTER {{ chapterNumber(activeIndex) }} / {{ chapterTotal }}
            <span aria-hidden="true" />
            {{ activeChapter.navLabel }}
          </p>
          <h1 class="docs-hero__title">
            <span>{{ titleLines[0] }}</span>
            <span class="dim">{{ titleLines[1] }}</span>
          </h1>
          <p class="docs-hero__deck">{{ deck }}</p>

          <div class="docs-hero__meta">
            <span class="docs-hero__avatar" aria-hidden="true">DS</span>
            <strong>{{ docsMeta.owner }}</strong>
            <span class="docs-hero__divider" aria-hidden="true" />
            <span>{{ docsMeta.updated }}</span>
          </div>
        </div>

        <div class="docs-snapshot" aria-hidden="true">
          <div class="docs-snapshot__head">
            <span>SYSTEM SNAPSHOT</span>
            <span>SYSTHEMS DS / 1.0</span>
          </div>

          <div class="docs-snapshot__swatches">
            <span style="background: #ff5a2a" />
            <span style="background: #f7f7f7" />
            <span style="background: #6e6e6e" />
            <span style="background: #181818" />
            <span style="background: #7bf2a8" />
          </div>

          <div class="docs-snapshot__type">
            <span class="docs-snapshot__aa">Aa</span>
            <div class="docs-snapshot__type-copy">
              <span>TYPE SYSTEM</span>
              <strong>Inter / Geist Mono</strong>
              <span>Display 64 · Body 17 · Mono 11</span>
            </div>
          </div>

          <div class="docs-snapshot__foot">
            <span>TOKENS · RULES · UI KIT</span>
            <span>AI-READY</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
