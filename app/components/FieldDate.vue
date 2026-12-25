<script setup lang="ts">
import { computed, useId } from 'vue'
import { Calendar } from 'lucide-vue-next'

const props = defineProps<{
  id?: string
  label: string
  modelValue: string
  name?: string
  error?: string
  disabled?: boolean
}>()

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
    <span class="ui-field__date">
      <input
        :id="fieldId"
        class="ui-field__control ui-field__control--date"
        type="date"
        :name="name"
        :value="modelValue"
        :disabled="disabled"
        :aria-invalid="Boolean(error)"
        :aria-describedby="error ? `${fieldId}-error` : undefined"
        @input="onInput"
      />
      <Calendar :size="16" :stroke-width="1.8" aria-hidden="true" />
    </span>
    <span v-if="error" :id="`${fieldId}-error`" class="ui-field__error" role="alert">
      {{ error }}
    </span>
  </label>
</template>
