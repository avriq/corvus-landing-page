<script setup lang="ts">
import type { Component } from 'vue'
import { Cloud, MessageSquare, Network, ScanSearch } from 'lucide-vue-next'
import type { ServiceDetail, ServiceSurface } from '~/data/services'

defineProps<{
  service: ServiceDetail
}>()

const icons: Record<ServiceSurface['icon'], Component> = {
  scan: ScanSearch,
  cloud: Cloud,
  network: Network,
  message: MessageSquare
}
</script>

<template>
  <section id="surfaces" class="section service-surfaces" aria-labelledby="service-surfaces-title">
    <div class="container service-surfaces__inner">
      <div class="service-surfaces__head" v-reveal>
        <div class="service-surfaces__heading">
          <p class="section-label service-surfaces__eyebrow">
            <span class="section-label__mark" aria-hidden="true" />
            WHAT WE TEST
          </p>
          <h2 id="service-surfaces-title" class="section-title service-surfaces__title">
            {{ service.surfaces.titleLines[0] }}<br />
            <span class="dim">{{ service.surfaces.titleLines[1] }}</span>
          </h2>
        </div>
        <p class="service-surfaces__intro">{{ service.surfaces.intro }}</p>
      </div>

      <div class="service-surfaces__grid">
        <article
          v-for="(surface, index) in service.surfaces.items"
          :key="surface.title"
          class="service-surfaces__card"
          v-reveal="index * 70"
        >
          <div class="service-surfaces__card-top">
            <p class="service-surfaces__index">{{ surface.index }}</p>
            <span class="service-surfaces__icon">
              <component :is="icons[surface.icon]" :size="20" :stroke-width="1.8" aria-hidden="true" />
            </span>
          </div>
          <div class="service-surfaces__copy">
            <h3>{{ surface.title }}</h3>
            <p>{{ surface.body }}</p>
          </div>
          <p class="service-surfaces__tag">{{ surface.tag }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.service-surfaces {
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--paper-100);
}

.service-surfaces__inner {
  display: flex;
  flex-direction: column;
  gap: 56px;
}

.service-surfaces__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 48px;
}

.service-surfaces__heading {
  display: flex;
  max-width: 680px;
  flex-direction: column;
  gap: 20px;
}

.service-surfaces__eyebrow {
  padding-top: 0;
}

.service-surfaces__title {
  font-size: clamp(36px, 3.8vw, 48px);
  line-height: 1.12;
}

.service-surfaces__intro {
  max-width: 400px;
  color: var(--neutral-600);
  font-size: 15px;
  line-height: 23px;
}

.service-surfaces__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
}

.service-surfaces__card {
  display: flex;
  min-height: 292px;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;
  padding: 24px;
  border-radius: var(--radius-xl);
  background: var(--paper-50);
}

.service-surfaces__card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.service-surfaces__index {
  color: var(--accent-700);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.service-surfaces__icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  flex: none;
  border-radius: 12px;
  background: var(--paper-100);
  color: var(--accent-500);
}

.service-surfaces__copy {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 16px;
}

.service-surfaces__copy h3 {
  color: var(--ink-900);
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 26px;
}

.service-surfaces__copy p {
  color: var(--neutral-600);
  font-size: 13px;
  line-height: 20px;
}

.service-surfaces__tag {
  color: var(--neutral-600);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

@media (max-width: 1080px) {
  .service-surfaces__head {
    align-items: flex-start;
    flex-direction: column;
    gap: 24px;
  }

  .service-surfaces__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 760px) {
  .service-surfaces {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .service-surfaces__inner {
    gap: 40px;
  }

  .service-surfaces__grid {
    grid-template-columns: 1fr;
  }

  .service-surfaces__card {
    min-height: 0;
    padding: 22px;
    border-radius: 20px;
  }
}
</style>
