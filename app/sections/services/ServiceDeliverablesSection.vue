<script setup lang="ts">
import { ArrowUpRight, CircleCheck } from 'lucide-vue-next'
import type { ServiceDetail } from '~/data/services'

defineProps<{
  service: ServiceDetail
}>()
</script>

<template>
  <section id="deliverables" class="section service-deliverables" aria-labelledby="service-deliverables-title">
    <div class="container service-deliverables__grid">
      <div class="service-deliverables__copy" v-reveal>
        <p class="section-label service-deliverables__eyebrow">
          <span class="section-label__mark" aria-hidden="true" />
          WHAT YOU LEAVE WITH
        </p>
        <h2 id="service-deliverables-title" class="section-title service-deliverables__title">
          {{ service.deliverables.titleLines[0] }}<br />
          <span class="dim">{{ service.deliverables.titleLines[1] }}</span>
        </h2>
        <p class="service-deliverables__body">{{ service.deliverables.body }}</p>

        <ul class="service-deliverables__list">
          <li v-for="item in service.deliverables.checklist" :key="item">
            <CircleCheck :size="17" :stroke-width="1.8" aria-hidden="true" />
            <span>{{ item }}</span>
          </li>
        </ul>

        <NuxtLink class="service-deliverables__link" :to="service.deliverables.link.href">
          {{ service.deliverables.link.label }}
          <ArrowUpRight :size="15" :stroke-width="2" aria-hidden="true" />
        </NuxtLink>
      </div>

      <aside class="service-finding" aria-label="Example finding" v-reveal="80">
        <div class="service-finding__top">
          <p>{{ service.deliverables.finding.meta }}</p>
          <span>{{ service.deliverables.finding.score }}</span>
        </div>
        <h3>{{ service.deliverables.finding.title }}</h3>
        <p class="service-finding__body">{{ service.deliverables.finding.body }}</p>

        <div class="service-finding__path">
          <p>ATTACK PATH</p>
          <ul>
            <li v-for="step in service.deliverables.finding.path" :key="step">
              <span aria-hidden="true" />
              {{ step }}
            </li>
          </ul>
        </div>

        <div class="service-finding__rule" aria-hidden="true" />
        <div class="service-finding__footer">
          <p>{{ service.deliverables.finding.owner }}</p>
          <span class="service-finding__status">
            <span aria-hidden="true" />
            {{ service.deliverables.finding.status }}
          </span>
        </div>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.service-deliverables {
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--paper-100);
}

.service-deliverables__grid {
  display: grid;
  grid-template-columns: minmax(0, 760px) minmax(0, 460px);
  gap: 48px;
  align-items: start;
  justify-content: space-between;
}

.service-deliverables__copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
}

.service-deliverables__eyebrow {
  padding-top: 0;
}

.service-deliverables__title {
  font-size: clamp(36px, 3.8vw, 48px);
  line-height: 1.12;
}

.service-deliverables__body {
  max-width: 560px;
  color: var(--neutral-600);
  font-size: 15px;
  line-height: 23px;
}

.service-deliverables__list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.service-deliverables__list li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  color: #3f3f3f;
  font-size: 15px;
  line-height: 23px;
}

.service-deliverables__list svg {
  flex: none;
  margin-top: 3px;
  color: var(--accent-500);
}

.service-deliverables__link {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  gap: 6px;
  color: var(--accent-700);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  transition: color 0.2s ease;
}

.service-deliverables__link svg {
  color: var(--accent-500);
  transition: transform 0.24s var(--ease-out);
}

.service-finding {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px;
  border: 1px solid var(--line-dark);
  border-radius: var(--radius-2xl);
  background: var(--ink-800);
  color: #ffffff;
}

.service-finding__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.service-finding__top p {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.service-finding__top > span {
  display: inline-flex;
  min-height: 28px;
  align-items: center;
  padding: 0 10px;
  border-radius: var(--radius-full);
  background: rgba(255, 90, 42, 0.12);
  color: var(--accent-500);
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
}

.service-finding h3 {
  color: #ffffff;
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 26px;
}

.service-finding__body {
  color: #9c9c9c;
  font-size: 13px;
  line-height: 20px;
}

.service-finding__path {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px;
  border: 1px solid #242424;
  border-radius: 16px;
  background: #111111;
}

.service-finding__path > p {
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.service-finding__path ul {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.service-finding__path li {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #dedede;
  font-size: 12px;
  line-height: 18px;
}

.service-finding__path li span {
  width: 5px;
  height: 5px;
  flex: none;
  border-radius: 50%;
  background: var(--accent-500);
}

.service-finding__rule {
  height: 1px;
  background: var(--line-dark);
}

.service-finding__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.service-finding__footer > p {
  color: #9c9c9c;
  font-size: 12px;
  line-height: 18px;
}

.service-finding__status {
  display: inline-flex;
  min-height: 26px;
  flex: none;
  align-items: center;
  gap: 6px;
  padding: 0 10px;
  border-radius: var(--radius-full);
  background: rgba(123, 242, 168, 0.1);
  color: var(--success);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.service-finding__status > span {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--success);
}

@media (hover: hover) {
  .service-deliverables__link:hover {
    color: var(--accent-600);
  }

  .service-deliverables__link:hover svg {
    transform: translate(2px, -2px);
  }
}

@media (max-width: 1080px) {
  .service-deliverables__grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .service-deliverables__copy {
    max-width: 680px;
  }

  .service-finding {
    max-width: 560px;
  }
}

@media (max-width: 760px) {
  .service-deliverables {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .service-finding {
    padding: 20px;
    border-radius: 24px;
  }

  .service-finding__footer {
    align-items: flex-start;
    flex-direction: column;
    gap: 8px;
  }
}
</style>
