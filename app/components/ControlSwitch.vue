<script setup lang="ts">
const props = defineProps<{
  label?: string
  modelValue: boolean
  ariaLabel?: string
  disabled?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
}>()

function toggle() {
  emit('update:modelValue', !props.modelValue)
}
</script>

<template>
  <button
    type="button"
    role="switch"
    class="ui-switch"
    :class="{ 'is-on': modelValue }"
    :aria-checked="modelValue"
    :aria-label="label || ariaLabel || 'Toggle'"
    :disabled="disabled"
    @click="toggle"
  >
    <span class="ui-switch__track" aria-hidden="true">
      <span class="ui-switch__thumb" />
    </span>
    <span v-if="label" class="ui-switch__label">{{ label }}</span>
  </button>
</template>
