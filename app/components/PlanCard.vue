<script setup lang="ts">
import { computed } from 'vue'
import { Check, ChevronRight } from 'lucide-vue-next'
import type { Plan } from '~/data/landing'

const props = defineProps<{
  plan: Plan
  billing: 'annually' | 'monthly'
}>()

defineEmits<{
  (e: 'action', planName: string): void
}>()

const price = computed(() =>
  props.billing === 'annually' ? props.plan.priceAnnual : props.plan.priceMonthly
)

const period = computed(() =>
  props.billing === 'annually' ? 'Per month, billed annually' : 'Per month, billed monthly'
)
</script>

<template>
  <article class="plan-card" :class="{ 'is-featured': plan.featured }">
    <div class="plan-card__heading">
      <h3 class="plan-card__name">{{ plan.name }}</h3>
      <span v-if="plan.featured" class="plan-card__badge">MOST POPULAR</span>
    </div>

    <div class="plan-card__price-block">
      <Transition name="price" mode="out-in">
        <p :key="price" class="plan-card__price" :class="{ 'is-custom': price === 'Custom Plan' }">
          {{ price }}
        </p>
      </Transition>
      <p class="plan-card__period">{{ period }}</p>
    </div>

    <p class="plan-card__desc">{{ plan.description }}</p>

    <button
      type="button"
      class="plan-card__cta"
      :class="{ 'plan-card__cta--featured': plan.featured }"
      @click="$emit('action', plan.name)"
    >
      <span>Schedule audit</span>
      <ChevronRight :size="16" :stroke-width="2" aria-hidden="true" />
    </button>

    <hr class="plan-card__rule" />

    <ul class="plan-card__features">
      <li v-for="feature in plan.features" :key="feature" class="plan-card__feature">
        <span class="plan-card__check" aria-hidden="true">
          <Check :size="11" :stroke-width="2.6" />
        </span>
        {{ feature }}
      </li>
    </ul>
  </article>
</template>

<style scoped>
.plan-card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: 100%;
  min-height: 504px;
  padding: 28px;
  background: var(--ink-700);
  color: #ffffff;
}

.plan-card.is-featured {
  background: #27191d;
}

.plan-card__heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 24px;
}

.plan-card__name {
  color: #d7d7d7;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
}

.plan-card__badge {
  display: inline-flex;
  align-items: center;
  height: 24px;
  padding-inline: 10px;
  border-radius: var(--radius-full);
  background: var(--accent-500);
  color: var(--accent-contrast);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.06em;
  white-space: nowrap;
}

.plan-card__price-block {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.plan-card__price {
  display: inline-block;
  color: #ffffff;
  font-size: 44px;
  font-weight: 500;
  letter-spacing: -0.04em;
  line-height: 50px;
}

.plan-card__price.is-custom {
  font-size: 34px;
  line-height: 50px;
}

.plan-card__period {
  color: #8f8f8f;
  font-size: 12px;
  line-height: 16px;
}

.plan-card__desc {
  color: #b3b3b3;
  font-size: 14px;
  line-height: 21px;
}

.price-enter-active,
.price-leave-active {
  transition:
    opacity 0.18s ease,
    transform 0.24s var(--ease-out);
}

.price-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.price-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

.plan-card__cta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  height: 48px;
  padding-inline: 16px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.07);
  color: #ffffff;
  font-size: 13px;
  font-weight: 500;
  transition:
    background-color 0.22s ease,
    border-color 0.22s ease,
    transform 0.22s var(--ease-out);
}

.plan-card__cta svg {
  transition: transform 0.25s var(--ease-out);
}

.plan-card__cta--featured {
  border-color: #ff7b52;
  background: var(--accent-500);
  color: var(--accent-contrast);
}

.plan-card__rule {
  width: 100%;
  height: 1px;
  margin: 0;
  border: 0;
  background: rgba(255, 255, 255, 0.08);
}

.plan-card__features {
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.plan-card__feature {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #dedede;
  font-size: 14px;
  line-height: 20px;
}

.plan-card__check {
  display: grid;
  place-items: center;
  width: 18px;
  height: 18px;
  flex: none;
  border-radius: 50%;
  background: var(--accent-500);
  color: #ffffff;
}

@media (hover: hover) {
  .plan-card__cta:hover {
    background: rgba(255, 255, 255, 0.12);
    border-color: rgba(255, 255, 255, 0.28);
  }

  .plan-card__cta:hover svg {
    transform: translateX(2px);
  }

  .plan-card__cta--featured:hover {
    background: #ff6b40;
    border-color: #ff906b;
  }
}

.plan-card__cta:active {
  transform: scale(0.992);
}

@media (max-width: 1100px) {
  .plan-card {
    min-height: 460px;
  }
}

@media (max-width: 640px) {
  .plan-card {
    min-height: 0;
    padding: 24px;
  }

  .plan-card__price {
    font-size: 40px;
  }
}
</style>
