<script setup lang="ts">
import { ref } from 'vue'
import { ArrowUpRight } from 'lucide-vue-next'
import type { ServiceDetail } from '~/data/services'

defineProps<{
  service: ServiceDetail
}>()

const openIndex = ref(0)

function toggle(index: number) {
  openIndex.value = openIndex.value === index ? -1 : index
}
</script>

<template>
  <section id="service-faq" class="section section--white service-faq" aria-labelledby="service-faq-title">
    <div class="container service-faq__grid">
      <div class="service-faq__intro" v-reveal>
        <p class="section-label service-faq__eyebrow">
          <span class="section-label__mark" aria-hidden="true" />
          {{ service.meta.split(' / ').pop() }} FAQ
        </p>
        <h2 id="service-faq-title" class="section-title service-faq__title">
          {{ service.faq.titleLines[0] }}<br />
          {{ service.faq.titleLines[1] }}
        </h2>
        <p class="service-faq__desc">{{ service.faq.body }}</p>
        <p class="service-faq__support">
          <span>Prefer email?</span>
          <NuxtLink class="service-faq__support-link" to="/schedule-audit">
            Talk to an expert
            <ArrowUpRight :size="14" :stroke-width="2" aria-hidden="true" />
          </NuxtLink>
        </p>
      </div>

      <div class="service-faq__list" v-reveal="80">
        <FaqItem
          v-for="(faq, index) in service.faq.items"
          :key="faq.question"
          :id="`service-faq-${service.slug}-${index}`"
          :question="faq.question"
          :answer="faq.answer"
          :open="openIndex === index"
          @toggle="toggle(index)"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.service-faq {
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--paper-50);
}

.service-faq__grid {
  display: grid;
  grid-template-columns: 440px minmax(0, 848px);
  gap: 64px;
  align-items: start;
}

.service-faq__intro {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
}

.service-faq__eyebrow {
  padding-top: 0;
}

.service-faq__title {
  font-size: clamp(36px, 3.8vw, 48px);
  line-height: 1.12;
}

.service-faq__desc {
  max-width: 380px;
  color: var(--neutral-600);
  font-size: 15px;
  line-height: 23px;
}

.service-faq__support {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  color: var(--neutral-600);
  font-size: 13px;
  line-height: 18px;
}

.service-faq__support-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--accent-700);
  font-weight: 500;
  text-underline-offset: 4px;
  transition: color 0.2s ease;
}

.service-faq__support-link svg {
  color: var(--accent-500);
  transition: transform 0.24s var(--ease-out);
}

.service-faq__list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

@media (hover: hover) {
  .service-faq__support-link:hover {
    color: var(--accent-600);
    text-decoration: underline;
  }

  .service-faq__support-link:hover svg {
    transform: translate(2px, -2px);
  }
}

@media (max-width: 1080px) {
  .service-faq__grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .service-faq__intro {
    max-width: 620px;
  }
}

@media (max-width: 760px) {
  .service-faq {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .service-faq__grid {
    gap: 32px;
  }

  .service-faq__title {
    font-size: 36px;
  }
}
</style>
