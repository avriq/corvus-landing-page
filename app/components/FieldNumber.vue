<script setup lang="ts">
import { computed, useId } from 'vue'
import { Minus, Plus } from 'lucide-vue-next'

const props = withDefaults(
  defineProps<{
    id?: string
    label: string
    modelValue: number
    min?: number
    max?: number
    step?: number
    disabled?: boolean
  }>(),
  { min: 0, max: 100, step: 1 }
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: number): void
}>()

const autoId = useId()
const fieldId = computed(() => props.id || autoId)
const canDecrease = computed(() => !props.disabled && props.modelValue > props.min)
const canIncrease = computed(() => !props.disabled && props.modelValue < props.max)

function change(direction: number) {
  const next = props.modelValue + direction * props.step
  emit('update:modelValue', Math.min(props.max, Math.max(props.min, next)))
}
</script>

<template>
  <div class="ui-field">
    <label class="ui-field__label" :for="fieldId">{{ label }}</label>
    <div class="ui-number" :id="fieldId">
      <button
        type="button"
        class="ui-number__btn"
        :disabled="!canDecrease"
        :aria-label="`Decrease ${label}`"
        @click="change(-1)"
      >
        <Minus :size="16" :stroke-width="1.8" aria-hidden="true" />
      </button>
      <output class="ui-number__value" aria-live="polite">{{ modelValue }}</output>
      <button
        type="button"
        class="ui-number__btn"
        :disabled="!canIncrease"
        :aria-label="`Increase ${label}`"
        @click="change(1)"
      >
        <Plus :size="16" :stroke-width="1.8" aria-hidden="true" />
      </button>
    </div>
  </div>
</template>
