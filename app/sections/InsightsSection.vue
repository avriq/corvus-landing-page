<script setup lang="ts">
import { insights } from '~/data/landing'
</script>

<template>
  <section id="insights" class="section section--white insights" aria-labelledby="insights-title">
    <div class="container insights__inner">
      <div class="insights__head" v-reveal>
        <p class="section-label">
          <span class="section-label__mark" aria-hidden="true" />
          INSIGHTS
        </p>

        <h2 id="insights-title" class="section-title insights__title">
          Helping security leaders stay informed about emerging
          <span class="dim">threats, compliance requirements, and security best practices.</span>
        </h2>

        <div class="insights__action">
          <SplitButton label="View all insights" tone="dark" size="md" href="#insights" />
        </div>
      </div>

      <div class="insights__grid">
        <InsightCard
          v-for="(item, index) in insights"
          :key="item.slug"
          :item="item"
          v-reveal="index * 70"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.insights {
  padding-top: 112px;
  padding-bottom: 112px;
}

.insights__inner {
  display: flex;
  flex-direction: column;
}

.insights__head {
  display: grid;
  grid-template-columns: 200px minmax(0, 800px) auto;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
}

.insights__head .section-label {
  padding-top: 0;
}

.insights__title {
  font-size: clamp(34px, 3.75vw, 54px);
}

.insights__action {
  justify-self: end;
}

.insights__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  margin-top: 64px;
}

@media (max-width: 1100px) {
  .insights__head {
    grid-template-columns: 200px minmax(0, 1fr);
    align-items: start;
  }

  .insights__action {
    grid-column: 2;
    justify-self: start;
  }
}

@media (max-width: 900px) {
  .insights {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .insights__head {
    grid-template-columns: 1fr;
    gap: 22px;
  }

  .insights__action {
    grid-column: auto;
  }

  .insights__grid {
    grid-template-columns: 1fr;
    gap: 32px;
    margin-top: 40px;
  }
}
</style>
