<script setup lang="ts">
import type { Component } from 'vue'
import { CalendarRange, Repeat, Users } from 'lucide-vue-next'

type EngagementIcon = 'calendar-range' | 'repeat' | 'users'

const props = defineProps<{
  tag: string
  icon: EngagementIcon
  title: string
  body: string
  bestFor: string
  theme?: 'light' | 'dark'
}>()

const icons: Record<EngagementIcon, Component> = {
  'calendar-range': CalendarRange,
  repeat: Repeat,
  users: Users
}

const iconComponent = computed(() => icons[props.icon])
const isDark = computed(() => props.theme === 'dark')
</script>

<template>
  <article class="engagement-card" :class="{ 'is-dark': isDark }">
    <div class="engagement-card__top">
      <span class="engagement-card__tag">{{ tag }}</span>
      <span class="engagement-card__icon" aria-hidden="true">
        <component :is="iconComponent" :size="18" :stroke-width="1.8" />
      </span>
    </div>

    <div class="engagement-card__copy">
      <h3>{{ title }}</h3>
      <p>{{ body }}</p>
    </div>

    <div class="engagement-card__foot">
      <span class="engagement-card__divider" aria-hidden="true" />
      <p>{{ bestFor }}</p>
    </div>
  </article>
</template>

<style scoped>
.engagement-card {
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

.engagement-card.is-dark {
  border-color: var(--line-dark);
  background: var(--ink-900);
  color: #ffffff;
}

.engagement-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.engagement-card__tag {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.engagement-card__icon {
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

.engagement-card.is-dark .engagement-card__icon {
  border-color: var(--line-dark);
  background: var(--ink-600);
}

.engagement-card__copy {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.engagement-card__copy h3 {
  margin: 0;
  color: var(--ink-900);
  font-size: 26px;
  font-weight: 500;
  letter-spacing: -0.023em;
  line-height: 32px;
}

.engagement-card__copy p {
  margin: 0;
  color: var(--neutral-600);
  font-size: 14px;
  line-height: 22px;
}

.engagement-card.is-dark .engagement-card__copy h3 {
  color: #ffffff;
}

.engagement-card.is-dark .engagement-card__copy p {
  color: #9c9c9c;
}

.engagement-card__foot {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.engagement-card__divider {
  width: 100%;
  height: 1px;
  background: var(--neutral-200);
}

.engagement-card.is-dark .engagement-card__divider {
  background: var(--line-dark);
}

.engagement-card__foot p {
  margin: 0;
  color: var(--neutral-600);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.engagement-card.is-dark .engagement-card__foot p {
  color: var(--neutral-500);
}

@media (max-width: 760px) {
  .engagement-card {
    min-height: 0;
    padding: 24px;
    border-radius: 24px;
  }
}
</style>
