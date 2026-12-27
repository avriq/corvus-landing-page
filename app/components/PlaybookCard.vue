<script setup lang="ts">
import type { Component } from 'vue'
import {
  Cloud,
  Lock,
  RotateCcw,
  Route,
  ScanSearch,
  ScrollText,
  ShieldCheck,
  Sparkles
} from 'lucide-vue-next'

type PlaybookIcon =
  | 'shield'
  | 'route'
  | 'rotate'
  | 'scan'
  | 'cloud'
  | 'lock'
  | 'sparkles'
  | 'scroll'

const props = withDefaults(
  defineProps<{
    index: string
    title: string
    body: string
    icon?: PlaybookIcon
  }>(),
  {
    icon: 'shield'
  }
)

const icons: Record<PlaybookIcon, Component> = {
  shield: ShieldCheck,
  route: Route,
  rotate: RotateCcw,
  scan: ScanSearch,
  cloud: Cloud,
  lock: Lock,
  sparkles: Sparkles,
  scroll: ScrollText
}

const iconComponent = computed(() => icons[props.icon])
</script>

<template>
  <article class="playbook-card">
    <div class="playbook-card__top">
      <span class="playbook-card__index">{{ index }}</span>
      <span class="playbook-card__icon" aria-hidden="true">
        <component :is="iconComponent" :size="18" :stroke-width="1.8" />
      </span>
    </div>
    <div class="playbook-card__copy">
      <h3>{{ title }}</h3>
      <p>{{ body }}</p>
    </div>
  </article>
</template>

<style scoped>
.playbook-card {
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

.playbook-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.playbook-card__index {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.playbook-card__icon {
  display: grid;
  width: 36px;
  height: 36px;
  flex: none;
  place-items: center;
  border-radius: 10px;
  background: var(--accent-soft);
  color: var(--accent-500);
}

.playbook-card__copy {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.playbook-card__copy h3 {
  margin: 0;
  color: var(--ink-900);
  font-size: 17px;
  font-weight: 500;
  letter-spacing: -0.018em;
  line-height: 22px;
}

.playbook-card__copy p {
  margin: 0;
  color: var(--neutral-600);
  font-size: 13px;
  line-height: 20px;
}
</style>
