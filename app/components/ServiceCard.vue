<script setup lang="ts">
import { ArrowUpRight, ShieldCheck } from 'lucide-vue-next'

defineProps<{
  index: string
  slug: string
  title: string
  description: string
}>()
</script>

<template>
  <NuxtLink class="service-card" :to="`/services/${slug}`" :aria-label="`Explore ${title}`">
    <span class="service-card__icon" aria-hidden="true">
      <ShieldCheck :size="26" :stroke-width="1.7" />
    </span>
    <div class="service-card__copy">
      <p class="service-card__index">{{ index }}</p>
      <h3 class="service-card__title">{{ title }}</h3>
      <p class="service-card__desc">{{ description }}</p>
      <span class="service-card__link">
        Explore service
        <ArrowUpRight :size="15" :stroke-width="1.8" aria-hidden="true" />
      </span>
    </div>
  </NuxtLink>
</template>

<style scoped>
.service-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 28px;
  min-height: 308px;
  padding: 24px;
  border: 1px solid var(--line-dark);
  border-radius: var(--radius-xl);
  background: var(--ink-700);
  color: inherit;
  text-decoration: none;
  transition:
    border-color 0.3s ease,
    background-color 0.3s ease,
    transform 0.35s var(--ease-out);
}

.service-card__icon {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.04);
  color: #ffffff;
}

.service-card__copy {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.service-card__index {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.06em;
  line-height: 16px;
}

.service-card__title {
  color: #ffffff;
  font-size: 21px;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 26px;
}

.service-card__title a {
  color: inherit;
  text-decoration: none;
  transition: color 0.2s ease;
}

.service-card__desc {
  color: #9c9c9c;
  font-size: 14px;
  line-height: 21px;
}

.service-card__link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--accent-500);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
}

.service-card__link svg {
  transition: transform 0.24s var(--ease-out);
}

@media (hover: hover) {
  .service-card:hover {
    background: #1b1b1b;
    border-color: #3a3a3a;
    transform: translateY(-3px);
  }

  .service-card:hover .service-card__link svg {
    transform: translate(2px, -2px);
  }
}
</style>
