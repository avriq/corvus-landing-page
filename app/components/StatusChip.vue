<script setup lang="ts">
withDefaults(
  defineProps<{
    label?: string
    tone?: 'light' | 'dark'
    dot?: boolean
  }>(),
  {
    tone: 'light',
    dot: true
  }
)
</script>

<template>
  <span class="status-chip" :class="`status-chip--${tone}`">
    <span v-if="dot" class="status-chip__dot" aria-hidden="true" />
    <slot>{{ label }}</slot>
  </span>
</template>

<style scoped>
.status-chip {
  display: inline-flex;
  max-width: 100%;
  min-height: 32px;
  align-items: center;
  gap: 8px;
  padding: 5px 12px;
  border: 1px solid var(--neutral-200);
  border-radius: var(--radius-full);
  background: var(--paper-50);
  color: var(--ink-900);
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
  white-space: nowrap;
}

.status-chip--dark {
  border-color: rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.06);
  color: #ffffff;
}

.status-chip__dot {
  width: 7px;
  height: 7px;
  flex: none;
  border-radius: 50%;
  background: var(--success);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--success) 16%, transparent);
}
</style>
