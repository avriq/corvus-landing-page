<script setup lang="ts">
import { computed, useId } from 'vue'

const props = withDefaults(
  defineProps<{
    id?: string
    label: string
    modelValue: string
    placeholder?: string
    type?: string
    name?: string
    autocomplete?: string
    error?: string
    required?: boolean
    disabled?: boolean
  }>(),
  { type: 'text' }
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const autoId = useId()
const fieldId = computed(() => props.id || autoId)

function onInput(event: Event) {
  emit('update:modelValue', (event.target as HTMLInputElement).value)
}
</script>

<template>
  <label class="ui-field" :class="{ 'has-error': Boolean(error) }" :for="fieldId">
    <span class="ui-field__label">{{ label }}</span>
    <input
      :id="fieldId"
      class="ui-field__control"
      :type="type"
      :name="name"
      :value="modelValue"
      :placeholder="placeholder"
      :autocomplete="autocomplete"
      :required="required"
      :disabled="disabled"
      :aria-invalid="Boolean(error)"
      :aria-describedby="error ? `${fieldId}-error` : undefined"
      @input="onInput"
    />
    <span v-if="error" :id="`${fieldId}-error`" class="ui-field__error" role="alert">
      {{ error }}
    </span>
  </label>
</template>
