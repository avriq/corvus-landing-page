<script setup lang="ts">
import { ref } from 'vue'
import { ArrowUpRight } from 'lucide-vue-next'
import { productFaqs } from '~/data/nebula'
import { useAudit } from '~/composables/useAudit'

const openIndex = ref(0)
const { openAudit } = useAudit()

function toggle(index: number) {
  openIndex.value = openIndex.value === index ? -1 : index
}
</script>

<template>
  <section id="faq" class="section section--white nfaq" aria-labelledby="nebula-faq-title">
    <div class="container nfaq__grid">
      <div class="nfaq__intro" v-reveal>
        <p class="section-label nfaq__eyebrow">
          <span class="section-label__mark" aria-hidden="true" />
          NEBULA FAQ
        </p>
        <h2 id="nebula-faq-title" class="section-title nfaq__title">
          Answers before<br />
          the demo.
        </h2>
        <p class="nfaq__desc">
          What security teams usually want to know before connecting Nebula to production.
        </p>
        <p class="nfaq__support">
          Still evaluating?
          <button type="button" class="nfaq__support-link" @click="openAudit('Talk to an architect')">
            Talk to an architect
            <ArrowUpRight :size="15" :stroke-width="2" aria-hidden="true" />
          </button>
        </p>
      </div>

      <div class="nfaq__list" v-reveal="80">
        <FaqItem
          v-for="(faq, index) in productFaqs"
          :key="faq.question"
          :id="`nebula-faq-${index}`"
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
.nfaq {
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--paper-50);
}

.nfaq__grid {
  display: grid;
  grid-template-columns: 440px minmax(0, 848px);
  gap: 64px;
  align-items: start;
}

.nfaq__intro {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
}

.nfaq__eyebrow {
  padding-top: 0;
}

.nfaq__title {
  font-size: clamp(36px, 3.8vw, 48px);
  line-height: 1.12;
}

.nfaq__desc {
  max-width: 380px;
  color: var(--neutral-600);
  font-size: 15px;
  line-height: 23px;
}

.nfaq__support {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 8px;
  color: var(--neutral-600);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
}

.nfaq__support-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--accent-700);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  text-underline-offset: 4px;
  transition: color 0.2s ease;
}

.nfaq__support-link :deep(svg) {
  transition: transform 0.24s var(--ease-out);
}

.nfaq__list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

@media (hover: hover) {
  .nfaq__support-link:hover {
    color: var(--accent-600);
    text-decoration: underline;
  }

  .nfaq__support-link:hover :deep(svg) {
    transform: translate(2px, -2px);
  }
}

@media (max-width: 1080px) {
  .nfaq__grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .nfaq__intro {
    max-width: 620px;
  }
}

@media (max-width: 760px) {
  .nfaq {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .nfaq__grid {
    gap: 32px;
  }

  .nfaq__title {
    font-size: 36px;
  }
}
</style>
