<script setup lang="ts">
import { computed } from 'vue'
import { ArrowUpRight, ChevronRight } from 'lucide-vue-next'
import { NuxtLink } from '#components'

const props = withDefaults(
  defineProps<{
    label?: string
    to?: string
    href?: string
    icon?: 'arrow' | 'chevron' | 'none'
    tone?: 'light' | 'dark'
    size?: 'sm' | 'md' | 'lg'
  }>(),
  {
    icon: 'arrow',
    tone: 'light',
    size: 'md'
  }
)

const tag = computed(() => (props.to ? NuxtLink : props.href ? 'a' : 'button'))
const iconSize = computed(() => (props.size === 'sm' ? 14 : props.size === 'lg' ? 17 : 15))
</script>

<template>
  <component
    :is="tag"
    class="btn-link"
    :class="[`btn-link--${tone}`, `btn-link--${size}`, `btn-link--icon-${icon}`]"
    :to="to"
    :href="href"
    :type="!to && !href ? 'button' : undefined"
  >
    <span><slot>{{ label }}</slot></span>
    <ArrowUpRight
      v-if="icon === 'arrow'"
      :size="iconSize"
      :stroke-width="2"
      aria-hidden="true"
    />
    <ChevronRight
      v-else-if="icon === 'chevron'"
      :size="iconSize"
      :stroke-width="2"
      aria-hidden="true"
    />
  </component>
</template>

<style scoped>
.btn-link {
  display: inline-flex;
  width: fit-content;
  align-items: center;
  gap: 6px;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  text-decoration: none;
  transition: color 0.2s ease;
}

.btn-link--sm {
  font-size: 12px;
  line-height: 16px;
}

.btn-link--lg {
  font-size: 14px;
  line-height: 20px;
}

.btn-link--light {
  color: var(--accent-700);
}

.btn-link--dark {
  color: #ffffff;
}

.btn-link svg {
  flex: none;
  color: var(--accent-500);
  transition: transform 0.24s var(--ease-out);
}

@media (hover: hover) {
  .btn-link--light:hover {
    color: var(--accent-600);
  }

  .btn-link--dark:hover {
    color: var(--accent-soft-text);
  }

  .btn-link:hover svg {
    transform: translate(2px, -2px);
  }

  .btn-link--icon-chevron:hover svg {
    transform: translate(2px, 0);
  }
}
</style>
