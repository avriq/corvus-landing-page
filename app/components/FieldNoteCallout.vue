<script setup lang="ts">
import { Zap } from 'lucide-vue-next'

withDefaults(
  defineProps<{
    label?: string
    text: string
  }>(),
  {
    label: 'FIELD NOTE / 01'
  }
)
</script>

<template>
  <aside class="field-note">
    <span class="field-note__icon" aria-hidden="true">
      <Zap :size="20" :stroke-width="1.8" />
    </span>
    <div class="field-note__copy">
      <p class="field-note__label">{{ label }}</p>
      <p class="field-note__text">{{ text }}</p>
    </div>
  </aside>
</template>

<style scoped>
.field-note {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  padding: 28px;
  border-radius: var(--radius-xl);
  background: var(--ink-900);
  color: #ffffff;
}

.field-note__icon {
  display: grid;
  width: 44px;
  height: 44px;
  flex: none;
  place-items: center;
  border-radius: 12px;
  background: var(--accent-500);
  color: var(--accent-contrast);
}

.field-note__copy {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  gap: 10px;
}

.field-note__label {
  margin: 0;
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.field-note__text {
  margin: 0;
  color: #ffffff;
  font-size: 21px;
  font-weight: 500;
  letter-spacing: -0.014em;
  line-height: 30px;
}

@media (max-width: 640px) {
  .field-note {
    padding: 22px;
  }

  .field-note__text {
    font-size: 19px;
    line-height: 27px;
  }
}
</style>
