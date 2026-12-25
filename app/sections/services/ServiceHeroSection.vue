<script setup lang="ts">
import { CircleCheck } from 'lucide-vue-next'
import type { ServiceDetail } from '~/data/services'

defineProps<{
  service: ServiceDetail
}>()
</script>

<template>
  <section class="service-hero" aria-labelledby="service-hero-title">
    <span class="service-hero__glow" aria-hidden="true" />
    <span class="service-hero__ring" aria-hidden="true" />
    <span class="service-hero__grid" aria-hidden="true" />

    <div class="container service-hero__inner">
      <div class="service-hero__copy" v-reveal>
        <p class="service-hero__eyebrow">
          <span aria-hidden="true" />
          {{ service.meta }}
        </p>
        <h1 id="service-hero-title" class="service-hero__title">
          {{ service.titleLines[0] }}<br />
          <span>{{ service.titleLines[1] }}</span>
        </h1>
        <p class="service-hero__body">{{ service.summary }}</p>
        <ul class="service-hero__tags" aria-label="Service focus">
          <li v-for="tag in service.tags" :key="tag">{{ tag }}</li>
        </ul>
      </div>

      <aside class="service-hero__engagement" aria-label="Typical engagement" v-reveal="80">
        <div class="service-hero__engagement-top">
          <span>{{ service.engagement.label }}</span>
          <span>{{ service.engagement.duration }}</span>
        </div>
        <h2>{{ service.engagement.title }}</h2>
        <div class="service-hero__rule" aria-hidden="true" />
        <ul class="service-hero__points">
          <li v-for="point in service.engagement.points" :key="point">
            <CircleCheck :size="17" :stroke-width="1.8" aria-hidden="true" />
            <span>{{ point }}</span>
          </li>
        </ul>
        <div class="service-hero__rule" aria-hidden="true" />
        <dl class="service-hero__stats">
          <div v-for="stat in service.engagement.stats" :key="stat.label">
            <dt>{{ stat.value }}</dt>
            <dd>{{ stat.label }}</dd>
          </div>
        </dl>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.service-hero {
  position: relative;
  overflow: hidden;
  padding-top: 168px;
  padding-bottom: 80px;
  background: var(--ink-950);
  color: #ffffff;
}

.service-hero__glow {
  position: absolute;
  top: -220px;
  right: 40px;
  width: 760px;
  height: 760px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 90, 42, 0.13), transparent 68%);
  pointer-events: none;
}

.service-hero__ring {
  position: absolute;
  top: 40px;
  right: 120px;
  width: 540px;
  height: 540px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 50%;
  pointer-events: none;
}

.service-hero__grid {
  position: absolute;
  top: 0;
  right: 22%;
  bottom: 0;
  width: 1px;
  background: rgba(255, 255, 255, 0.05);
  pointer-events: none;
}

.service-hero__inner {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 64px;
}

.service-hero__copy {
  display: flex;
  max-width: 780px;
  flex: 1;
  flex-direction: column;
  gap: 24px;
}

.service-hero__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--neutral-400);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.service-hero__eyebrow > span {
  width: 8px;
  height: 8px;
  flex: none;
  border-radius: 2px;
  background: var(--accent-500);
}

.service-hero__title {
  color: #ffffff;
  font-size: clamp(44px, 4.3vw, 62px);
  font-weight: 500;
  letter-spacing: -0.043em;
  line-height: 1.08;
}

.service-hero__title span {
  color: #9c9c9c;
}

.service-hero__body {
  max-width: 560px;
  color: var(--neutral-300);
  font-size: 17px;
  line-height: 26px;
}

.service-hero__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.service-hero__tags li {
  display: inline-flex;
  min-height: 32px;
  align-items: center;
  padding: 0 12px;
  border: 1px solid var(--line-dark);
  border-radius: var(--radius-full);
  background: var(--ink-700);
  color: #dedede;
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.service-hero__engagement {
  display: flex;
  width: 460px;
  flex: none;
  flex-direction: column;
  gap: 18px;
  padding: 28px;
  border: 1px solid var(--line-dark);
  border-radius: var(--radius-2xl);
  background: var(--ink-700);
}

.service-hero__engagement-top {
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

.service-hero__engagement-top span:first-child {
  color: var(--accent-500);
}

.service-hero__engagement-top span:last-child {
  color: var(--neutral-500);
}

.service-hero__engagement h2 {
  color: #ffffff;
  font-size: 22px;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 28px;
}

.service-hero__rule {
  height: 1px;
  background: var(--ink-500);
}

.service-hero__points {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.service-hero__points li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  color: #dedede;
  font-size: 14px;
  line-height: 21px;
}

.service-hero__points svg {
  flex: none;
  margin-top: 2px;
  color: var(--accent-500);
}

.service-hero__stats {
  display: flex;
  gap: 16px;
  margin: 0;
}

.service-hero__stats > div {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2px;
}

.service-hero__stats dt {
  color: #ffffff;
  font-size: 28px;
  font-weight: 500;
  letter-spacing: -0.028em;
  line-height: 34px;
}

.service-hero__stats dd {
  margin: 0;
  color: #9c9c9c;
  font-size: 12px;
  line-height: 18px;
}

@media (max-width: 1120px) {
  .service-hero {
    padding-top: 150px;
    padding-bottom: 68px;
  }

  .service-hero__inner {
    align-items: stretch;
    flex-direction: column;
    gap: 40px;
  }

  .service-hero__copy {
    max-width: 720px;
  }

  .service-hero__engagement {
    width: 100%;
    max-width: 560px;
  }
}

@media (max-width: 760px) {
  .service-hero {
    padding-top: 128px;
    padding-bottom: 56px;
  }

  .service-hero__title {
    font-size: 40px;
  }

  .service-hero__body {
    font-size: 16px;
    line-height: 24px;
  }

  .service-hero__engagement {
    padding: 22px;
    border-radius: 24px;
  }
}
</style>
