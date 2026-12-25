<script setup lang="ts">
import { cases } from '~/data/landing'
</script>

<template>
  <section id="cases" class="section section--light cases" aria-labelledby="cases-title">
    <div class="container">
      <div class="section-head section-head--action cases__head" v-reveal>
        <p class="section-label">
          <span class="section-label__mark" aria-hidden="true" />
          CASE STUDIES
        </p>
        <h2 id="cases-title" class="section-title cases__title">
          Proven results across<br class="cases__br" />
          critical industries.
        </h2>
        <div class="section-head__action">
          <SplitButton label="View all cases" tone="dark" size="md" href="/cases" />
        </div>
      </div>

      <div class="cases__grid">
        <NuxtLink
          v-for="(item, index) in cases"
          :key="item.slug"
          class="case-card"
          :to="`/cases/${item.slug}`"
          v-reveal="index * 80"
        >
          <CaseArt :variant="item.variant" :meta="item.meta" />
          <div class="case-card__meta">
            <h3 class="case-card__title">{{ item.title }}</h3>
            <p class="case-card__desc">{{ item.description }}</p>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cases {
  padding-top: 72px;
  padding-bottom: 120px;
}

.cases__title {
  color: #6b6b6b;
}

.cases__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  margin-top: 56px;
}

.case-card {
  display: flex;
  flex-direction: column;
  padding: 10px;
  border-radius: 26px;
  background: var(--paper-50);
  transition:
    transform 0.35s var(--ease-out),
    box-shadow 0.35s var(--ease-out);
}

.case-card__meta {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 18px 14px 14px;
}

.case-card__title {
  color: var(--ink-900);
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.025em;
  line-height: 26px;
}

.case-card__desc {
  color: #707070;
  font-size: 15px;
  line-height: 22px;
}

@media (hover: hover) {
  .case-card:hover {
    box-shadow: 0 18px 46px rgba(17, 17, 17, 0.08);
    transform: translateY(-4px);
  }
}

@media (max-width: 900px) {
  .cases {
    padding-top: 56px;
  }

  .cases__grid {
    grid-template-columns: 1fr;
    gap: 18px;
    margin-top: 40px;
  }

  .cases__grid :deep(.case-art) {
    height: 320px;
  }
}

@media (max-width: 560px) {
  .cases__br {
    display: none;
  }

  .cases__grid :deep(.case-art) {
    height: 240px;
  }

  .case-card__meta {
    padding: 16px 10px 10px;
  }
}
</style>
