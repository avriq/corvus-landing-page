<script setup lang="ts">
import { computed, useId } from 'vue'
import { Search } from 'lucide-vue-next'

const props = defineProps<{
  id?: string
  label?: string
  modelValue: string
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
const ariaLabel = computed(() => props.label || props.placeholder || 'Search')

function onInput(event: Event) {
  emit('update:modelValue', (event.target as HTMLInputElement).value)
}
</script>

<template>
  <div class="ui-field" :class="{ 'has-error': Boolean(error) }">
    <label v-if="label" class="ui-field__label" :for="fieldId">{{ label }}</label>
    <span class="ui-field__search">
      <Search :size="16" :stroke-width="1.8" class="ui-field__search-icon" aria-hidden="true" />
      <input
        :id="fieldId"
        class="ui-field__control ui-field__control--search"
        type="search"
        :name="name"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :aria-label="label ? undefined : ariaLabel"
        :aria-invalid="Boolean(error)"
        :aria-describedby="error ? `${fieldId}-error` : undefined"
        @input="onInput"
      />
    </span>
    <p v-if="error" :id="`${fieldId}-error`" class="ui-field__error" role="alert">
      {{ error }}
    </p>
  </div>
</template>
