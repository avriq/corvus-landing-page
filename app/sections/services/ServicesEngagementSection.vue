<script setup lang="ts">
import type { Component } from 'vue'
import { CalendarRange, Repeat, Users } from 'lucide-vue-next'
import { engagementModels, type EngagementIcon } from '~/data/servicesIndex'

const icons: Record<EngagementIcon, Component> = {
  'calendar-range': CalendarRange,
  repeat: Repeat,
  users: Users
}
</script>

<template>
  <section class="services-engagement" aria-labelledby="services-engagement-title">
    <div class="container services-engagement__inner">
      <div class="services-engagement__head" v-reveal>
        <div class="services-engagement__heading">
          <p class="services-engagement__eyebrow">
            <span aria-hidden="true" />
            HOW WE ENGAGE
          </p>
          <h2 id="services-engagement-title" class="services-engagement__title">
            <span>A clear way to start.</span>
            <span class="dim">A durable way to operate.</span>
          </h2>
        </div>
        <p class="services-engagement__intro">
          Choose the shape that fits the risk and the team you already have. Every engagement
          has a named lead, agreed evidence and a finish line.
        </p>
      </div>

      <div class="services-engagement__grid">
        <article
          v-for="(model, index) in engagementModels"
          :key="model.title"
          class="services-engagement__card"
          :class="{ 'is-dark': model.theme === 'dark' }"
          v-reveal="index * 60"
        >
          <div class="services-engagement__card-top">
            <span class="services-engagement__card-tag">{{ model.tag }}</span>
            <span class="services-engagement__card-icon">
              <component :is="icons[model.icon]" :size="18" :stroke-width="1.8" aria-hidden="true" />
            </span>
          </div>

          <div class="services-engagement__card-copy">
            <h3>{{ model.title }}</h3>
            <p>{{ model.body }}</p>
          </div>

          <div class="services-engagement__card-foot">
            <span class="services-engagement__divider" aria-hidden="true" />
            <p>{{ model.bestFor }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services-engagement {
  padding-top: 104px;
  padding-bottom: 112px;
  background: var(--paper-50);
}

.services-engagement__inner {
  display: flex;
  flex-direction: column;
  gap: 56px;
}

.services-engagement__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 48px;
}

.services-engagement__heading {
  display: flex;
  max-width: 700px;
  flex-direction: column;
  gap: 18px;
}

.services-engagement__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.services-engagement__eyebrow > span {
  width: 8px;
  height: 8px;
  background: var(--accent-500);
}

.services-engagement__title {
  display: flex;
  flex-direction: column;
  margin: 0;
  color: var(--ink-900);
  font-size: clamp(36px, 3.8vw, 48px);
  font-weight: 500;
  letter-spacing: -0.042em;
  line-height: 1.12;
}

.services-engagement__title .dim {
  color: var(--neutral-500);
}

.services-engagement__intro {
  max-width: 400px;
  margin: 0;
  color: var(--neutral-600);
  font-size: 15px;
  line-height: 24px;
}

.services-engagement__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

.services-engagement__card {
  display: flex;
  min-height: 286px;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  padding: 28px;
  border: 1px solid var(--neutral-100);
  border-radius: var(--radius-2xl);
  background: var(--paper-100);
  color: var(--ink-900);
}

.services-engagement__card.is-dark {
  border-color: var(--line-dark);
  background: var(--ink-900);
  color: #ffffff;
}

.services-engagement__card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.services-engagement__card-tag {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.services-engagement__card-icon {
  display: grid;
  width: 40px;
  height: 40px;
  flex: none;
  place-items: center;
  border: 1px solid var(--neutral-100);
  border-radius: 12px;
  background: var(--paper-50);
  color: var(--accent-500);
}

.services-engagement__card.is-dark .services-engagement__card-icon {
  border-color: var(--line-dark);
  background: var(--ink-600);
}

.services-engagement__card-copy {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.services-engagement__card-copy h3 {
  margin: 0;
  color: var(--ink-900);
  font-size: 26px;
  font-weight: 500;
  letter-spacing: -0.023em;
  line-height: 32px;
}

.services-engagement__card-copy p {
  margin: 0;
  color: var(--neutral-600);
  font-size: 14px;
  line-height: 22px;
}

.services-engagement__card.is-dark .services-engagement__card-copy h3 {
  color: #ffffff;
}

.services-engagement__card.is-dark .services-engagement__card-copy p {
  color: #9c9c9c;
}

.services-engagement__card-foot {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.services-engagement__divider {
  width: 100%;
  height: 1px;
  background: var(--neutral-200);
}

.services-engagement__card.is-dark .services-engagement__divider {
  background: var(--line-dark);
}

.services-engagement__card-foot p {
  margin: 0;
  color: var(--neutral-600);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.services-engagement__card.is-dark .services-engagement__card-foot p {
  color: var(--neutral-500);
}

@media (max-width: 1000px) {
  .services-engagement__head {
    align-items: flex-start;
    flex-direction: column;
    gap: 24px;
  }

  .services-engagement__grid {
    grid-template-columns: 1fr;
  }

  .services-engagement__card {
    min-height: 0;
  }
}

@media (max-width: 760px) {
  .services-engagement {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .services-engagement__inner {
    gap: 40px;
  }

  .services-engagement__card {
    padding: 24px;
    border-radius: 24px;
  }
}
</style>
