<script setup lang="ts">
interface FilterOption {
  label: string
  value: string
  count?: string
}

const props = withDefaults(
  defineProps<{
    modelValue: string
    options: FilterOption[]
    sortLabel?: string
    ariaLabel?: string
  }>(),
  {
    sortLabel: 'SORTED BY / LATEST',
    ariaLabel: 'Filter items'
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <div class="filter-toolbar">
    <div class="filter-toolbar__pills" role="group" :aria-label="props.ariaLabel">
      <button
        v-for="option in props.options"
        :key="option.value"
        type="button"
        class="filter-toolbar__pill"
        :class="{ 'is-active': props.modelValue === option.value }"
        :aria-pressed="props.modelValue === option.value"
        @click="emit('update:modelValue', option.value)"
      >
        <span>{{ option.label }}</span>
        <span v-if="option.count" class="filter-toolbar__count">{{ option.count }}</span>
      </button>
    </div>
    <p v-if="props.sortLabel" class="filter-toolbar__sort">{{ props.sortLabel }}</p>
  </div>
</template>

<style scoped>
.filter-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 24px;
}

.filter-toolbar__pills {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.filter-toolbar__pill {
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

.filter-toolbar__pill.is-active {
  border-color: var(--ink-900);
  background: var(--ink-900);
  color: #ffffff;
}

.filter-toolbar__count {
  color: rgba(255, 255, 255, 0.6);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.filter-toolbar__sort {
  margin: 0;
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

@media (hover: hover) {
  .filter-toolbar__pill:not(.is-active):hover {
    border-color: var(--neutral-300);
    color: var(--ink-900);
  }
}
</style>
