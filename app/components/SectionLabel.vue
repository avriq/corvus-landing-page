<script setup lang="ts">
withDefaults(
  defineProps<{
    label?: string
    soft?: boolean
    as?: 'p' | 'span' | 'div'
  }>(),
  { as: 'p' }
)
</script>

<template>
  <component
    :is="as"
    class="section-label"
    :class="{ 'section-label--soft': soft }"
  >
    <span class="section-label__mark" aria-hidden="true" />
    <slot>{{ label }}</slot>
  </component>
</template>
