<script setup lang="ts">
import { ref } from 'vue'
import { ArrowUpRight } from 'lucide-vue-next'
import { auditFaqs } from '~/data/audit'

const openIndex = ref(0)

function toggle(index: number) {
  openIndex.value = openIndex.value === index ? -1 : index
}
</script>

<template>
  <section id="audit-faq" class="section section--white audit-faq" aria-labelledby="audit-faq-title">
    <div class="container audit-faq__grid">
      <div class="audit-faq__intro" v-reveal>
        <p class="section-label audit-faq__eyebrow">
          <span class="section-label__mark" aria-hidden="true" />
          SCHEDULE AUDIT FAQ
        </p>
        <h2 id="audit-faq-title" class="section-title audit-faq__title">
          Questions before<br />
          you book.
        </h2>
        <p class="audit-faq__desc">
          A few details about the session, privacy and what you’ll receive.
        </p>
        <p class="audit-faq__support">
          <span>Prefer email?</span>
          <a class="audit-faq__support-link" href="#audit-form">
            Talk to an expert
            <ArrowUpRight :size="14" :stroke-width="2" aria-hidden="true" />
          </a>
        </p>
      </div>

      <div class="audit-faq__list" v-reveal="80">
        <FaqItem
          v-for="(faq, index) in auditFaqs"
          :key="faq.question"
          :id="`audit-faq-${index}`"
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
.audit-faq {
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--paper-50);
}

.audit-faq__grid {
  display: grid;
  grid-template-columns: 440px minmax(0, 848px);
  gap: 64px;
  align-items: start;
}

.audit-faq__intro {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
}

.audit-faq__eyebrow {
  padding-top: 0;
}

.audit-faq__title {
  font-size: clamp(36px, 3.8vw, 48px);
  line-height: 1.12;
}

.audit-faq__desc {
  max-width: 380px;
  color: var(--neutral-600);
  font-size: 15px;
  line-height: 23px;
}

.audit-faq__support {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  color: var(--neutral-600);
  font-size: 13px;
  line-height: 18px;
}

.audit-faq__support-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--accent-700);
  font-weight: 500;
  text-underline-offset: 4px;
  transition: color 0.2s ease;
}

.audit-faq__support-link svg {
  color: var(--accent-500);
  transition: transform 0.24s var(--ease-out);
}

.audit-faq__list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

@media (hover: hover) {
  .audit-faq__support-link:hover {
    color: var(--accent-600);
    text-decoration: underline;
  }

  .audit-faq__support-link:hover svg {
    transform: translate(2px, -2px);
  }
}

@media (max-width: 1080px) {
  .audit-faq__grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .audit-faq__intro {
    max-width: 620px;
  }
}

@media (max-width: 760px) {
  .audit-faq {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .audit-faq__grid {
    gap: 32px;
  }

  .audit-faq__title {
    font-size: 36px;
  }
}
</style>
