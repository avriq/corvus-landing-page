<script setup lang="ts">
import { computed, useId } from 'vue'
import { ChevronDown } from 'lucide-vue-next'

type SelectOption = string | { label: string; value: string }

const props = defineProps<{
  id?: string
  label: string
  modelValue: string
  options: SelectOption[]
  placeholder?: string
  name?: string
  error?: string
  disabled?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const autoId = useId()
const fieldId = computed(() => props.id || autoId)
const normalized = computed(() =>
  props.options.map((option) =>
    typeof option === 'string' ? { label: option, value: option } : option
  )
)

function onChange(event: Event) {
  emit('update:modelValue', (event.target as HTMLSelectElement).value)
}
</script>

<template>
  <label class="ui-field" :class="{ 'has-error': Boolean(error) }" :for="fieldId">
    <span class="ui-field__label">{{ label }}</span>
    <span class="ui-field__select">
      <select
        :id="fieldId"
        class="ui-field__control"
        :name="name"
        :value="modelValue"
        :disabled="disabled"
        :aria-invalid="Boolean(error)"
        :aria-describedby="error ? `${fieldId}-error` : undefined"
        @change="onChange"
      >
        <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
        <option v-for="option in normalized" :key="option.value" :value="option.value">
          {{ option.label }}
        </option>
      </select>
      <ChevronDown :size="16" :stroke-width="1.8" aria-hidden="true" />
    </span>
    <span v-if="error" :id="`${fieldId}-error`" class="ui-field__error" role="alert">
      {{ error }}
    </span>
  </label>
</template>
