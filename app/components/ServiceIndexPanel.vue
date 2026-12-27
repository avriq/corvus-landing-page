<script setup lang="ts">
import { ArrowUpRight, Compass } from 'lucide-vue-next'

interface ServiceIndexItem {
  index: string
  slug: string
  title: string
}

const props = withDefaults(
  defineProps<{
    items: ServiceIndexItem[]
    kicker?: string
    meta?: string
    note?: string
  }>(),
  {
    kicker: 'SERVICE INDEX / 04',
    meta: 'CORVUS / 2026',
    note: 'Not sure where to start? A 30-minute audit scopes the right first move.'
  }
)
</script>

<template>
  <aside class="service-index" aria-label="Service index">
    <div class="service-index__head">
      <span>{{ props.kicker }}</span>
      <span>{{ props.meta }}</span>
    </div>

    <div class="service-index__list">
      <NuxtLink
        v-for="item in props.items"
        :key="item.slug"
        class="service-index__row"
        :to="`/services/${item.slug}`"
      >
        <span class="service-index__row-main">
          <span class="service-index__row-index">{{ item.index }}</span>
          <span class="service-index__row-label">{{ item.title }}</span>
        </span>
        <ArrowUpRight :size="16" :stroke-width="1.8" aria-hidden="true" />
      </NuxtLink>
    </div>

    <p class="service-index__note">
      <Compass :size="16" :stroke-width="1.8" aria-hidden="true" />
      <span>{{ props.note }}</span>
    </p>
  </aside>
</template>

<style scoped>
.service-index {
  display: flex;
  width: 524px;
  flex: none;
  flex-direction: column;
  gap: 20px;
  padding: 28px;
  border: 1px solid var(--line-dark);
  border-radius: var(--radius-2xl);
  background: var(--ink-800);
  color: #ffffff;
}

.service-index__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.service-index__head span:first-child {
  color: var(--accent-500);
}

.service-index__head span:last-child {
  color: var(--neutral-500);
  font-size: 10px;
  line-height: 14px;
}

.service-index__list {
  display: flex;
  flex-direction: column;
}

.service-index__row {
  display: flex;
  height: 66px;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  border-bottom: 1px solid var(--line-dark);
  color: #ffffff;
  text-decoration: none;
}

.service-index__row-main {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 14px;
}

.service-index__row-index {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.05em;
}

.service-index__row-label {
  color: #ffffff;
  font-size: 18px;
  font-weight: 500;
  letter-spacing: -0.016em;
  line-height: 23px;
}

.service-index__row svg {
  flex: none;
  color: var(--accent-500);
  transition: transform 0.24s var(--ease-out);
}

.service-index__note {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin: 0;
  color: var(--neutral-500);
  font-size: 12px;
  line-height: 19px;
}

.service-index__note svg {
  flex: none;
  margin-top: 1px;
  color: var(--neutral-500);
}

@media (hover: hover) {
  .service-index__row:hover .service-index__row-label {
    color: var(--accent-soft-text);
  }

  .service-index__row:hover svg {
    transform: translate(2px, -2px);
  }
}

@media (max-width: 1180px) {
  .service-index {
    width: 100%;
    max-width: 620px;
  }
}

@media (max-width: 760px) {
  .service-index {
    padding: 22px;
  }

  .service-index__row {
    height: 58px;
  }

  .service-index__row-label {
    font-size: 16px;
  }
}
</style>
