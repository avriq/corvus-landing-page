<script setup lang="ts">
import { computed, type Component } from 'vue'
import { ArrowUpRight, ChevronRight } from 'lucide-vue-next'

type Tone = 'light' | 'dark' | 'outline'
type Size = 'md' | 'lg'
type IconKind = 'chevron' | 'diagonal'

const props = withDefaults(
  defineProps<{
    label: string
    tone?: Tone
    size?: Size
    icon?: IconKind
    href?: string
    type?: 'button' | 'submit'
    disabled?: boolean
  }>(),
  {
    tone: 'light',
    size: 'lg',
    icon: 'chevron',
    type: 'button',
    disabled: false
  }
)

defineEmits<{
  (e: 'click', event: MouseEvent): void
}>()

const iconComponent = computed<Component>(() =>
  props.icon === 'diagonal' ? ArrowUpRight : ChevronRight
)
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="href"
    :type="href ? undefined : type"
    :disabled="href ? undefined : disabled"
    class="btn-split"
    :class="[
      `btn-split--${tone}`,
      `btn-split--${size}`,
      { 'btn-split--diagonal': icon === 'diagonal' }
    ]"
    @click="$emit('click', $event)"
  >
    <span class="btn-split__arrow btn-split__arrow--lead" aria-hidden="true">
      <component :is="iconComponent" :size="18" :stroke-width="2" />
    </span>
    <span class="btn-split__label">{{ label }}</span>
    <span class="btn-split__arrow btn-split__arrow--trail" aria-hidden="true">
      <component :is="iconComponent" :size="18" :stroke-width="2" />
    </span>
  </component>
</template>

<style scoped>
.btn-split {
  --btn-arrow-size: 46px;
  --btn-shift: calc(var(--btn-arrow-size) + 3px);
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex: none;
  width: fit-content;
  padding: 2px;
  overflow: hidden;
  border: 1px solid transparent;
  border-radius: var(--radius-control);
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 500;
  line-height: 17px;
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
  user-select: none;
  transition:
    background-color 0.22s ease,
    border-color 0.22s ease,
    box-shadow 0.22s ease,
    transform 0.22s var(--ease-out);
}

.btn-split--md {
  --btn-arrow-size: 44px;
  height: 48px;
  border-radius: var(--radius-control-sm);
}

.btn-split--lg {
  --btn-arrow-size: 46px;
  height: 50px;
  border-radius: var(--radius-control);
}

.btn-split--light {
  background: #ffffff;
  border-color: rgba(0, 0, 0, 0.06);
  color: var(--ink-900);
}

.btn-split--dark {
  background: var(--ink-900);
  color: #ffffff;
}

.btn-split--outline {
  background: var(--ink-600);
  border-color: var(--ink-500);
  color: #ffffff;
}

.btn-split__label {
  padding-inline: 8px;
  white-space: nowrap;
  transition: transform 0.28s var(--ease-out);
}

.btn-split__arrow {
  display: grid;
  place-items: center;
  flex: none;
  background: var(--ink-900);
  color: #ffffff;
  transition: transform 0.28s var(--ease-out);
}

.btn-split__arrow--lead {
  position: absolute;
  top: 1px;
  left: 2px;
  transform: translateX(calc(var(--btn-shift) * -1));
}

.btn-split--md .btn-split__arrow {
  width: var(--btn-arrow-size);
  height: var(--btn-arrow-size);
  border-radius: 10px;
}

.btn-split--lg .btn-split__arrow {
  width: var(--btn-arrow-size);
  height: var(--btn-arrow-size);
  border-radius: 11px;
}

.btn-split--light .btn-split__arrow,
.btn-split--outline .btn-split__arrow {
  background: var(--ink-900);
  color: #ffffff;
}

.btn-split--dark .btn-split__arrow {
  background: #ffffff;
  color: var(--ink-900);
}

@media (hover: hover) {
  .btn-split:hover .btn-split__label,
  .btn-split:hover .btn-split__arrow--trail {
    transform: translateX(var(--btn-shift));
  }

  .btn-split:hover .btn-split__arrow--lead {
    transform: translateX(0);
  }

  .btn-split--light:hover {
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.16);
  }

  .btn-split--dark:hover {
    background: #1d1d1d;
  }

  .btn-split--outline:hover {
    background: #252525;
    border-color: #3d3d3d;
  }
}

.btn-split:active {
  transform: scale(0.985);
}

.btn-split:disabled {
  cursor: progress;
  opacity: 0.6;
}

@media (prefers-reduced-motion: reduce) {
  .btn-split,
  .btn-split__label,
  .btn-split__arrow {
    transition: none;
  }
}
</style>
