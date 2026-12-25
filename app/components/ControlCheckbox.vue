<script setup lang="ts">
import { computed, useId } from 'vue'

const props = defineProps<{
  id?: string
  label: string
  modelValue: boolean
  name?: string
  error?: string
  disabled?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
}>()

const autoId = useId()
const fieldId = computed(() => props.id || autoId)

function onChange(event: Event) {
  emit('update:modelValue', (event.target as HTMLInputElement).checked)
}
</script>

<template>
  <div class="ui-check" :class="{ 'has-error': Boolean(error) }">
    <label class="ui-check__label" :for="fieldId">
      <input
        :id="fieldId"
        class="ui-check__input"
        type="checkbox"
        :name="name"
        :checked="modelValue"
        :disabled="disabled"
        :aria-invalid="Boolean(error)"
        :aria-describedby="error ? `${fieldId}-error` : undefined"
        @change="onChange"
      />
      <span>{{ label }}</span>
    </label>
    <p v-if="error" :id="`${fieldId}-error`" class="ui-field__error" role="alert">
      {{ error }}
    </p>
  </div>
</template>
