<script setup lang="ts">
withDefaults(
  defineProps<{
    initials: string
    size?: 'sm' | 'md' | 'lg'
    tone?: 'dark' | 'accent' | 'soft'
    shape?: 'circle' | 'rounded'
  }>(),
  {
    size: 'md',
    tone: 'dark',
    shape: 'circle'
  }
)
</script>

<template>
  <span
    class="avatar-initials"
    :class="[
      `avatar-initials--${size}`,
      `avatar-initials--${tone}`,
      `avatar-initials--${shape}`
    ]"
    aria-hidden="true"
  >
    {{ initials }}
  </span>
</template>

<style scoped>
.avatar-initials {
  display: inline-grid;
  flex: none;
  place-items: center;
  border-radius: var(--radius-full);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0.04em;
}

.avatar-initials--sm {
  width: 36px;
  height: 36px;
  font-size: 10px;
}

.avatar-initials--md {
  width: 44px;
  height: 44px;
}

.avatar-initials--lg {
  width: 56px;
  height: 56px;
  font-size: 13px;
}

.avatar-initials--rounded {
  border-radius: 14px;
}

.avatar-initials--dark {
  background: var(--ink-900);
  color: #ffffff;
}

.avatar-initials--accent {
  background: var(--accent-500);
  color: var(--accent-contrast);
}

.avatar-initials--soft {
  background: var(--accent-soft);
  color: var(--accent-700);
}
</style>
