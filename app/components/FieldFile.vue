<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import { Upload } from 'lucide-vue-next'

const props = withDefaults(
  defineProps<{
    id?: string
    label?: string
    modelValue?: File | null
    placeholder?: string
    hint?: string
    accept?: string
    error?: string
    disabled?: boolean
  }>(),
  {
    label: 'Attachment',
    modelValue: null,
    placeholder: 'Drop a file or browse',
    hint: 'PDF, PNG or .log up to 10 MB'
  }
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: File | null): void
}>()

const autoId = useId()
const fieldId = computed(() => props.id || autoId)
const dragging = ref(false)

function selectFile(file: File | null) {
  emit('update:modelValue', file)
}

function onChange(event: Event) {
  const input = event.target as HTMLInputElement
  selectFile(input.files?.[0] ?? null)
}

function onDrop(event: DragEvent) {
  dragging.value = false
  if (props.disabled) return
  selectFile(event.dataTransfer?.files?.[0] ?? null)
}
</script>

<template>
  <div class="ui-field ui-file" :class="{ 'has-error': Boolean(error) }">
    <span class="ui-field__label">{{ label }}</span>
    <label
      class="ui-file__drop"
      :class="{ 'is-drag': dragging }"
      :for="fieldId"
      @dragenter.prevent="dragging = true"
      @dragleave.prevent="dragging = false"
      @dragover.prevent
      @drop.prevent="onDrop"
    >
      <Upload :size="22" :stroke-width="1.8" aria-hidden="true" />
      <span class="ui-file__name">{{ modelValue?.name || placeholder }}</span>
      <span class="ui-file__hint">{{ hint }}</span>
      <input
        :id="fieldId"
        class="ui-file__input"
        type="file"
        :accept="accept"
        :disabled="disabled"
        :aria-invalid="Boolean(error)"
        :aria-describedby="error ? `${fieldId}-error` : undefined"
        @change="onChange"
      />
    </label>
    <p v-if="error" :id="`${fieldId}-error`" class="ui-field__error" role="alert">
      {{ error }}
    </p>
  </div>
</template>
