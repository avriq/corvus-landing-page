<script setup lang="ts">
import type { Insight } from '~/data/landing'

defineProps<{
  item: Insight
}>()
</script>

<template>
  <NuxtLink class="insight-card" :to="`/insights/${item.slug}`">
    <InsightArt :variant="item.variant" :tag="item.tag" />
    <div class="insight-card__meta">
      <h3 class="insight-card__title">{{ item.title }}</h3>
      <p class="insight-card__desc">{{ item.description }}</p>
    </div>
  </NuxtLink>
</template>

<style scoped>
.insight-card {
  display: flex;
  flex-direction: column;
  color: inherit;
  text-decoration: none;
  transition: transform 0.35s var(--ease-out);
}

.insight-card__meta {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 20px;
}

.insight-card__title {
  color: var(--ink-900);
  font-size: 22px;
  font-weight: 500;
  letter-spacing: -0.022em;
  line-height: 28px;
}

.insight-card__desc {
  color: #6e6e6e;
  font-size: 15px;
  line-height: 23px;
}

@media (hover: hover) {
  .insight-card:hover {
    transform: translateY(-4px);
  }
}

@media (max-width: 760px) {
  .insight-card__title {
    font-size: 21px;
  }
}
</style>
