<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { docsMeta, docsPages, getDocsNeighbors, getDocsPage } from '~/data/documentation'

const route = useRoute()
const page = computed(() => getDocsPage(route.path))
const neighbors = computed(() => getDocsNeighbors(route.path))
const activeId = ref(page.value.toc[0]?.id ?? '')

let observer: IntersectionObserver | null = null

function disconnectObserver() {
  observer?.disconnect()
  observer = null
}

function setupObserver() {
  disconnectObserver()
  activeId.value = page.value.toc[0]?.id ?? ''
  if (!import.meta.client) return

  const sections = page.value.toc
    .map((item) => document.getElementById(item.id))
    .filter((element): element is HTMLElement => Boolean(element))

  if (!sections.length) return

  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)

      if (visible[0]) activeId.value = visible[0].target.id
    },
    { rootMargin: '-130px 0px -60% 0px', threshold: 0 }
  )

  sections.forEach((section) => observer?.observe(section))
}

onMounted(() => {
  nextTick(setupObserver)
})

watch(
  () => route.path,
  () => {
    nextTick(setupObserver)
  }
)

onBeforeUnmount(disconnectObserver)
</script>

<template>
  <div class="docs-page">
    <DocsHero
      :breadcrumb="page.breadcrumb"
      :title-lines="page.titleLines"
      :deck="page.deck"
    />

    <div class="docs-chapters-wrap">
      <div class="container">
        <nav class="docs-chapters" aria-label="Documentation chapters">
          <NuxtLink
            v-for="(chapter, index) in docsPages"
            :key="chapter.path"
            class="docs-chapters__link"
            :class="{ 'is-active': chapter.path === page.path }"
            :to="chapter.path"
            :aria-current="chapter.path === page.path ? 'page' : undefined"
          >
            <span class="docs-chapters__index">{{ String(index + 1).padStart(2, '0') }}</span>
            <span class="docs-chapters__label">{{ chapter.navLabel }}</span>
            <span class="docs-chapters__state" aria-hidden="true">
              {{ chapter.path === page.path ? 'ACTIVE' : 'OPEN' }}
            </span>
          </NuxtLink>
        </nav>
      </div>
    </div>

    <section class="docs-body" aria-label="Documentation content">
      <div class="container docs-body__inner">
        <aside class="docs-rail" aria-label="On this page">
          <div class="docs-rail__sticky">
            <div class="docs-rail__indicator">
              <span>
                <i aria-hidden="true" />
                {{ page.breadcrumb }}
              </span>
              <span>TOC / 0{{ page.toc.length }}</span>
            </div>

            <nav class="docs-chapters docs-chapters--rail" aria-label="Documentation chapters">
              <p class="docs-chapters__title">CHAPTERS</p>
              <NuxtLink
                v-for="(chapter, index) in docsPages"
                :key="chapter.path"
                class="docs-chapters__link"
                :class="{ 'is-active': chapter.path === page.path }"
                :to="chapter.path"
                :aria-current="chapter.path === page.path ? 'page' : undefined"
              >
                <span class="docs-chapters__index">{{ String(index + 1).padStart(2, '0') }}</span>
                <span class="docs-chapters__label">{{ chapter.navLabel }}</span>
              </NuxtLink>
            </nav>

            <nav class="docs-toc">
              <p class="docs-toc__title">ON THIS PAGE</p>
              <a
                v-for="(item, index) in page.toc"
                :key="item.id"
                class="docs-toc__link"
                :class="{ 'is-active': activeId === item.id }"
                :href="`#${item.id}`"
              >
                <span class="docs-toc__index">{{ String(index + 1).padStart(2, '0') }}</span>
                <span>{{ item.label }}</span>
              </a>
            </nav>

            <div class="docs-meta">
              <p class="docs-meta__kicker">THIS DOCUMENT</p>
              <strong>Corvus / Systhems DS</strong>
              <span>{{ docsMeta.version }}</span>
              <span class="docs-meta__divider" aria-hidden="true" />
              <p class="docs-meta__note">{{ docsMeta.ownerNote }}</p>
            </div>
          </div>
        </aside>

        <div class="docs-content">
          <slot />

          <nav class="docs-pager" aria-label="Documentation pages">
            <NuxtLink
              v-if="neighbors.prev"
              class="docs-pager__card docs-pager__card--prev"
              :to="neighbors.prev.path"
            >
              <span class="docs-pager__kicker">← PREVIOUS DOC</span>
              <strong>{{ neighbors.prev.navLabel }}</strong>
              <span class="docs-pager__note">Back to the previous chapter</span>
            </NuxtLink>
            <NuxtLink v-else class="docs-pager__card docs-pager__card--prev" to="/">
              <span class="docs-pager__kicker">← BACK TO HOME</span>
              <strong>Home</strong>
              <span class="docs-pager__note">Return to the main Corvus page</span>
            </NuxtLink>

            <NuxtLink
              v-if="neighbors.next"
              class="docs-pager__card docs-pager__card--next"
              :to="neighbors.next.path"
            >
              <span class="docs-pager__kicker">NEXT DOC →</span>
              <strong>{{ neighbors.next.navLabel }}</strong>
              <span class="docs-pager__note">Continue through the documentation</span>
            </NuxtLink>
            <NuxtLink
              v-else
              class="docs-pager__card docs-pager__card--next"
              to="/documentation"
            >
              <span class="docs-pager__kicker">RETURN TO →</span>
              <strong>Getting started</strong>
              <span class="docs-pager__note">Start the documentation from the top</span>
            </NuxtLink>
          </nav>
        </div>
      </div>
    </section>
  </div>
</template>
