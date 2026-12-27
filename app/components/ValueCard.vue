<script setup lang="ts">
import type { Component } from 'vue'
import { CircleCheck, Fingerprint, Gauge, ScanSearch } from 'lucide-vue-next'

type ValueIcon = 'scan' | 'fingerprint' | 'gauge' | 'check'

const props = defineProps<{
  index: string
  icon: ValueIcon
  title: string
  body: string
  tag: string
}>()

const icons: Record<ValueIcon, Component> = {
  scan: ScanSearch,
  fingerprint: Fingerprint,
  gauge: Gauge,
  check: CircleCheck
}

const iconComponent = computed(() => icons[props.icon])
</script>

<template>
  <article class="value-card">
    <div class="value-card__top">
      <p class="value-card__index">{{ index }}</p>
      <span class="value-card__icon" aria-hidden="true">
        <component :is="iconComponent" :size="20" :stroke-width="1.8" />
      </span>
    </div>
    <div class="value-card__copy">
      <h3>{{ title }}</h3>
      <p>{{ body }}</p>
    </div>
    <p class="value-card__tag">{{ tag }}</p>
  </article>
</template>

<style scoped>
.value-card {
  display: flex;
  min-height: 300px;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  padding: 24px;
  border: 1px solid var(--line-dark);
  border-radius: var(--radius-xl);
  background: var(--ink-700);
}

.value-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.value-card__index {
  margin: 0;
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.value-card__icon {
  display: grid;
  width: 40px;
  height: 40px;
  flex: none;
  place-items: center;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
  color: #ffffff;
}

.value-card__copy {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.value-card__copy h3 {
  margin: 0;
  color: #ffffff;
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 26px;
}

.value-card__copy p {
  margin: 0;
  color: #9c9c9c;
  font-size: 13px;
  line-height: 20px;
}

.value-card__tag {
  margin: 0;
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

@media (max-width: 760px) {
  .value-card {
    min-height: 0;
    padding: 22px;
    border-radius: 20px;
  }
}
</style>
