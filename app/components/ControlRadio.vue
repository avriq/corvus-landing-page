<script setup lang="ts">
import { computed, useId } from 'vue'

const props = defineProps<{
  id?: string
  label: string
  modelValue: string | number
  value: string | number
  name?: string
  disabled?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number): void
}>()

const autoId = useId()
const fieldId = computed(() => props.id || autoId)

function onChange() {
  emit('update:modelValue', props.value)
}
</script>

<template>
  <label class="ui-radio" :for="fieldId">
    <input
      :id="fieldId"
      class="ui-radio__input"
      type="radio"
      :name="name"
      :value="value"
      :checked="modelValue === value"
      :disabled="disabled"
      @change="onChange"
    />
    <span>{{ label }}</span>
  </label>
</template>
