<script setup lang="ts">
import { computed, useId } from 'vue'

const props = withDefaults(
  defineProps<{
    id?: string
    label: string
    modelValue: string
    placeholder?: string
    name?: string
    rows?: number
    error?: string
    disabled?: boolean
  }>(),
  { rows: 3 }
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const autoId = useId()
const fieldId = computed(() => props.id || autoId)

function onInput(event: Event) {
  emit('update:modelValue', (event.target as HTMLTextAreaElement).value)
}
</script>

<template>
  <label class="ui-field" :class="{ 'has-error': Boolean(error) }" :for="fieldId">
    <span class="ui-field__label">{{ label }}</span>
    <textarea
      :id="fieldId"
      class="ui-field__control ui-field__control--area"
      :name="name"
      :rows="rows"
      :value="modelValue"
      :placeholder="placeholder"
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
