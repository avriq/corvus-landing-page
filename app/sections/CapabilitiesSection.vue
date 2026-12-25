<script setup lang="ts">
import { Activity, KeyRound, ScanSearch, ShieldCheck } from 'lucide-vue-next'
import { capabilities, type Capability } from '~/data/landing'

const icons = {
  scan: ScanSearch,
  activity: Activity,
  shield: ShieldCheck,
  key: KeyRound
} as const satisfies Record<Capability['icon'], unknown>
</script>

<template>
  <section id="capabilities" class="section section--dark capabilities" aria-labelledby="capabilities-title">
    <div class="container capabilities__inner">
      <div class="section-head section-head--narrow capabilities__head" v-reveal>
        <p class="section-label">
          <span class="section-label__mark" aria-hidden="true" />
          CAPABILITIES
        </p>
        <h2 id="capabilities-title" class="section-title capabilities__title">
          Helping organizations detect vulnerabilities, prevent breaches,
          <span class="dim">and maintain compliance in increasingly complex digital environments.</span>
        </h2>
      </div>

      <div class="capabilities__grid">
        <NuxtLink
          v-for="(item, index) in capabilities"
          :key="item.index"
          class="capability-card"
          :to="`/services/${item.slug}`"
          v-reveal="index * 70"
        >
          <span class="capability-card__rule" aria-hidden="true" />
          <div class="capability-card__top">
            <component :is="icons[item.icon]" :size="34" :stroke-width="1.7" aria-hidden="true" />
            <span class="capability-card__index">{{ item.index }}</span>
          </div>
          <h3 class="capability-card__title">{{ item.title }}</h3>
          <p class="capability-card__desc">{{ item.description }}</p>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.capabilities {
  padding-top: 64px;
  padding-bottom: 112px;
}

.capabilities__inner {
  display: flex;
  flex-direction: column;
  gap: 64px;
}

.capabilities__title {
  font-size: clamp(30px, 3.35vw, 48px);
  line-height: 1.13;
  letter-spacing: -0.042em;
}

.capabilities__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.capability-card {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-right: 24px;
}

.capability-card__rule {
  display: block;
  width: 100%;
  height: 1px;
  background: var(--line-dark);
}

.capability-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 6px;
  color: #ffffff;
}

.capability-card__index {
  color: #8f8f8f;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
}

.capability-card__title {
  color: #ffffff;
  font-size: 22px;
  font-weight: 500;
  letter-spacing: -0.022em;
  line-height: 28px;
}

.capability-card__desc {
  color: #9e9e9e;
  font-size: 15px;
  line-height: 23px;
}

@media (max-width: 900px) {
  .capabilities {
    padding-top: 56px;
    padding-bottom: 84px;
  }

  .capabilities__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 36px 24px;
  }

  .capability-card {
    padding-right: 0;
  }
}

@media (max-width: 540px) {
  .capabilities__grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}
</style>
