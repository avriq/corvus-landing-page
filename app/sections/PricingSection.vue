<script setup lang="ts">
import { ref } from 'vue'
import { plans } from '~/data/landing'
import { useAudit } from '~/composables/useAudit'

const billing = ref<'annually' | 'monthly'>('annually')
const { openAudit } = useAudit()

function toggleBilling() {
  billing.value = billing.value === 'annually' ? 'monthly' : 'annually'
}

function handleAudit(planName: string) {
  openAudit(`${planName} plan`)
}
</script>

<template>
  <section id="pricing" class="section section--dark pricing" aria-labelledby="pricing-title">
    <div class="container pricing__inner">
      <div class="pricing__head" v-reveal>
        <p class="section-label">
          <span class="section-label__mark" aria-hidden="true" />
          PRICING
        </p>

        <h2 id="pricing-title" class="section-title pricing__title">
          Flexible protection for
          <span class="dim">businesses<br />at every stage.</span>
        </h2>

        <div class="billing" role="group" aria-label="Billing period">
          <button
            type="button"
            class="billing__text"
            :class="{ 'is-active': billing === 'monthly' }"
            :aria-pressed="billing === 'monthly'"
            @click="billing = 'monthly'"
          >
            Monthly
          </button>
          <button
            type="button"
            class="billing__switch"
            role="switch"
            :aria-checked="billing === 'annually'"
            aria-label="Bill annually and save 20 percent"
            @click="toggleBilling"
          >
            <span class="billing__knob" aria-hidden="true" />
          </button>
          <button
            type="button"
            class="billing__text"
            :class="{ 'is-active': billing === 'annually' }"
            :aria-pressed="billing === 'annually'"
            @click="billing = 'annually'"
          >
            Annually <span class="billing__save">(save 20%)</span>
          </button>
        </div>
      </div>

      <div class="pricing__table">
        <PlanCard
          v-for="(plan, index) in plans"
          :key="plan.id"
          :plan="plan"
          :billing="billing"
          v-reveal="index * 60"
          @audit="handleAudit"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.pricing {
  padding-top: 112px;
  padding-bottom: 112px;
}

.pricing__inner {
  display: flex;
  flex-direction: column;
}

.pricing__head {
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr) auto;
  gap: 40px;
  align-items: end;
}

.pricing__head .section-label {
  align-self: end;
  padding-bottom: 12px;
}

.pricing__title {
  font-size: clamp(30px, 3.35vw, 48px);
  line-height: 1.13;
  letter-spacing: -0.042em;
}

.billing {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-bottom: 12px;
}

.billing__text {
  color: #8e8e8e;
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  white-space: nowrap;
  transition: color 0.2s ease;
}

.billing__text.is-active {
  color: #ffffff;
}

.billing__text:hover {
  color: #d5d5d5;
}

.billing__save {
  color: inherit;
}

.billing__switch {
  position: relative;
  width: 44px;
  height: 26px;
  flex: none;
  border-radius: 13px;
  background: #ffffff;
}

.billing__knob {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--ink-800);
  transition: transform 0.3s var(--ease-out);
}

.billing__switch[aria-checked='true'] .billing__knob {
  transform: translateX(18px);
}

.pricing__table {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1px;
  margin-top: 56px;
  overflow: hidden;
  border-radius: 26px;
  background: #303030;
}

@media (max-width: 1100px) {
  .pricing__head {
    grid-template-columns: 200px minmax(0, 1fr);
  }

  .billing {
    grid-column: 2;
    padding-bottom: 0;
    margin-top: 6px;
  }

  .pricing__table {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 780px) {
  .pricing {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .pricing__head {
    grid-template-columns: 1fr;
    gap: 22px;
  }

  .pricing__head .section-label {
    padding-bottom: 0;
  }

  .billing {
    grid-column: auto;
    margin-top: 0;
  }

  .pricing__table {
    margin-top: 36px;
  }
}

@media (max-width: 640px) {
  .pricing__table {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 420px) {
  .billing {
    flex-wrap: wrap;
  }
}
</style>
