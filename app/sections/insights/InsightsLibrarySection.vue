<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowUpRight } from 'lucide-vue-next'
import { insightArticles, type InsightArticle } from '~/data/insights'

const filters = ['All insights', 'Field notes', 'Explainers', 'Fundamentals'] as const
type Filter = (typeof filters)[number]

const activeFilter = ref<Filter>('All insights')

const categoryByFilter: Record<Exclude<Filter, 'All insights'>, InsightArticle['category']> = {
  'Field notes': 'field-notes',
  Explainers: 'explainers',
  Fundamentals: 'fundamentals'
}

const filtered = computed(() => {
  if (activeFilter.value === 'All insights') return insightArticles
  const category = categoryByFilter[activeFilter.value]
  return insightArticles.filter((item) => item.category === category)
})

const totalCount = String(insightArticles.length).padStart(2, '0')
</script>

<template>
  <section id="library" class="section insights-library" aria-labelledby="insights-library-title">
    <div class="container insights-library__inner">
      <h2 id="insights-library-title" class="sr-only">All insights</h2>

      <div class="insights-library__toolbar" v-reveal>
        <div class="insights-library__filters" role="group" aria-label="Filter insights by type">
          <button
            v-for="filter in filters"
            :key="filter"
            type="button"
            class="insights-library__filter"
            :class="{ 'is-active': activeFilter === filter }"
            :aria-pressed="activeFilter === filter"
            @click="activeFilter = filter"
          >
            {{ filter }}
            <span v-if="filter === 'All insights'" class="insights-library__filter-count">
              {{ totalCount }}
            </span>
          </button>
        </div>
        <p class="insights-library__sort">SORTED BY / LATEST</p>
      </div>

      <div class="insights-library__grid">
        <NuxtLink
          v-for="article in filtered"
          :key="article.slug"
          class="insight-article-card"
          :to="`/insights/${article.slug}`"
        >
          <InsightCover
            :tag="article.tag"
            :cover="article.cover"
            :icon="article.icon"
          />
          <div class="insight-article-card__body">
            <div class="insight-article-card__copy">
              <div class="insight-article-card__meta">
                <span class="insight-article-card__kicker">{{ article.tag }}</span>
                <span>{{ article.date }} · {{ article.readTime }}</span>
              </div>
              <h3>{{ article.title }}</h3>
              <p>{{ article.description }}</p>
            </div>
            <span class="insight-article-card__link">
              Read article
              <ArrowUpRight :size="15" :stroke-width="2" aria-hidden="true" />
            </span>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.insights-library {
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--paper-100);
}

.insights-library__inner {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.insights-library__toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}

.insights-library__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.insights-library__filter {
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

.insights-library__filter.is-active {
  border-color: var(--ink-900);
  background: var(--ink-900);
  color: #ffffff;
}

.insights-library__filter-count {
  color: rgba(255, 255, 255, 0.6);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.insights-library__sort {
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.insights-library__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

.insight-article-card {
  display: flex;
  height: 100%;
  min-height: 452px;
  flex-direction: column;
  padding: 10px;
  border-radius: var(--radius-2xl);
  background: var(--paper-50);
  color: inherit;
  text-decoration: none;
  transition:
    transform 0.35s var(--ease-out),
    box-shadow 0.35s var(--ease-out);
}

.insight-article-card__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 14px 14px;
}

.insight-article-card__copy {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.insight-article-card__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.insight-article-card__kicker {
  color: var(--accent-700);
  font-size: 11px;
  line-height: 16px;
}

.insight-article-card__copy h3 {
  color: var(--ink-900);
  font-size: 22px;
  font-weight: 500;
  letter-spacing: -0.023em;
  line-height: 28px;
}

.insight-article-card__copy p {
  color: var(--neutral-600);
  font-size: 15px;
  line-height: 23px;
}

.insight-article-card__link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--accent-700);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
}

.insight-article-card__link svg {
  color: var(--accent-500);
}

@media (hover: hover) {
  .insight-article-card:hover {
    box-shadow: 0 18px 46px rgba(17, 17, 17, 0.08);
    transform: translateY(-4px);
  }

  .insight-article-card:hover .insight-article-card__link svg {
    transform: translate(2px, -2px);
  }

  .insights-library__filter:not(.is-active):hover {
    border-color: var(--neutral-300);
    color: var(--ink-900);
  }
}

@media (max-width: 1080px) {
  .insights-library__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 760px) {
  .insights-library {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .insights-library__grid {
    grid-template-columns: 1fr;
  }

  .insight-article-card {
    min-height: 0;
  }
}
</style>
