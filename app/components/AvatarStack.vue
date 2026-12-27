<script setup lang="ts">
withDefaults(
  defineProps<{
    items?: Array<{ initials: string; tone?: 'dark' | 'accent' | 'soft' }>
    count?: string | number
    size?: 'sm' | 'md' | 'lg'
  }>(),
  {
    items: () => [
      { initials: 'AR', tone: 'dark' },
      { initials: 'MC', tone: 'accent' }
    ],
    size: 'sm'
  }
)
</script>

<template>
  <div class="avatar-stack" :class="`avatar-stack--${size}`" aria-hidden="true">
    <AvatarInitials
      v-for="(item, index) in items"
      :key="`${item.initials}-${index}`"
      class="avatar-stack__item"
      :initials="item.initials"
      :tone="item.tone"
      :size="size"
    />
    <span v-if="count" class="avatar-stack__item avatar-stack__count">{{ count }}</span>
  </div>
</template>

<style scoped>
.avatar-stack {
  --stack-size: 36px;
  display: flex;
  flex: none;
  align-items: center;
}

.avatar-stack--sm {
  --stack-size: 36px;
}

.avatar-stack--md {
  --stack-size: 44px;
}

.avatar-stack--lg {
  --stack-size: 56px;
}

.avatar-stack__item {
  box-shadow: 0 0 0 2px var(--paper-50);
}

.avatar-stack__item + .avatar-stack__item,
.avatar-stack__item + .avatar-stack__count {
  margin-left: -10px;
}

.avatar-stack__count {
  display: grid;
  width: var(--stack-size);
  height: var(--stack-size);
  flex: none;
  place-items: center;
  border-radius: 50%;
  background: var(--ink-900);
  color: #ffffff;
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0.02em;
}
</style>
