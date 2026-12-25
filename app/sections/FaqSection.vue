<script setup lang="ts">
import { ref } from 'vue'
import { ArrowUpRight } from 'lucide-vue-next'
import { faqs } from '~/data/landing'
import { useAudit } from '~/composables/useAudit'

const openIndex = ref(0)
const { openAudit } = useAudit()

function toggle(index: number) {
  openIndex.value = openIndex.value === index ? -1 : index
}
</script>

<template>
  <section id="faq" class="section section--white faq" aria-labelledby="faq-title">
    <div class="container faq__grid">
      <div class="faq__intro" v-reveal>
        <h2 id="faq-title" class="section-title faq__title">
          Answers to<br />
          popular questions
        </h2>
        <p class="faq__desc">
          Find quick answers to common queries about our services, process, and how we can help you
          achieve your goals.
        </p>
        <p class="faq__support">
          Still have a question?
          <button
            type="button"
            class="faq__support-link"
            @click="openAudit('Talk to an expert')"
          >
            Talk to an expert
            <ArrowUpRight :size="15" :stroke-width="2" aria-hidden="true" />
          </button>
        </p>
      </div>

      <div class="faq__list" v-reveal="80">
        <FaqItem
          v-for="(faq, index) in faqs"
          :key="faq.question"
          :id="`faq-${index}`"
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
.faq {
  padding-top: 64px;
  padding-bottom: 112px;
}

.faq__grid {
  display: grid;
  grid-template-columns: 440px minmax(0, 1fr);
  gap: 64px;
  align-items: start;
}

.faq__intro {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
}

.faq__title {
  font-size: clamp(36px, 4vw, 58px);
  line-height: 1.07;
  letter-spacing: -0.042em;
}

.faq__desc {
  max-width: 400px;
  color: #6d6d6d;
  font-size: 16px;
  line-height: 24px;
}

.faq__support {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 8px;
  color: var(--ink-900);
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
}

.faq__support-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--accent-700);
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  text-underline-offset: 4px;
  transition: color 0.2s ease;
}

.faq__support-link svg {
  transition: transform 0.24s var(--ease-out);
}

.faq__list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

@media (hover: hover) {
  .faq__support-link:hover {
    color: var(--accent-600);
    text-decoration: underline;
  }

  .faq__support-link:hover svg {
    transform: translate(2px, -2px);
  }
}

@media (max-width: 1024px) {
  .faq__grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .faq__intro {
    max-width: 620px;
  }
}

@media (max-width: 760px) {
  .faq {
    padding-top: 48px;
    padding-bottom: 84px;
  }

  .faq__grid {
    gap: 32px;
  }

  .faq__desc {
    font-size: 15px;
    line-height: 23px;
  }
}
</style>
