<script setup lang="ts">
import { computed, useId } from 'vue'

const props = withDefaults(
  defineProps<{
    id?: string
    label: string
    modelValue: number
    min?: number
    max?: number
    step?: number
    suffix?: string
    disabled?: boolean
  }>(),
  { min: 0, max: 100, step: 1, suffix: '%' }
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: number): void
}>()

const autoId = useId()
const fieldId = computed(() => props.id || autoId)
const percent = computed(() => {
  const range = props.max - props.min
  if (range <= 0) return 0
  return Math.min(100, Math.max(0, ((props.modelValue - props.min) / range) * 100))
})
const fillStyle = computed(() => ({ '--slider-fill': `${percent.value}%` }))

function onInput(event: Event) {
  emit('update:modelValue', Number((event.target as HTMLInputElement).value))
}
</script>

<template>
  <div class="ui-field">
    <div class="ui-slider__head">
      <label class="ui-field__label" :for="fieldId">{{ label }}</label>
      <span class="ui-slider__value">{{ modelValue }}{{ suffix }}</span>
    </div>
    <input
      :id="fieldId"
      class="ui-slider__input"
      type="range"
      :min="min"
      :max="max"
      :step="step"
      :value="modelValue"
      :style="fillStyle"
      :disabled="disabled"
      @input="onInput"
    />
  </div>
</template>
