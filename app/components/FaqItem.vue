<script setup lang="ts">
import { Plus } from 'lucide-vue-next'

defineProps<{
  question: string
  answer: string
  open: boolean
  id: string
}>()

defineEmits<{
  (e: 'toggle'): void
}>()
</script>

<template>
  <article class="faq-item" :class="{ 'is-open': open }">
    <h3 class="faq-item__heading">
      <button
        :id="`${id}-trigger`"
        type="button"
        class="faq-item__trigger"
        :aria-expanded="open"
        :aria-controls="`${id}-panel`"
        @click="$emit('toggle')"
      >
        <span class="faq-item__question">{{ question }}</span>
        <span class="faq-item__icon" aria-hidden="true">
          <Plus :size="20" :stroke-width="1.8" />
        </span>
      </button>
    </h3>

    <div
      :id="`${id}-panel`"
      class="faq-item__panel"
      role="region"
      :aria-labelledby="`${id}-trigger`"
      :inert="!open"
    >
      <div class="faq-item__panel-inner">
        <p class="faq-item__answer">{{ answer }}</p>
      </div>
    </div>
  </article>
</template>

<style scoped>
.faq-item {
  padding: 24px;
  border-radius: 18px;
  background: var(--paper-100);
  transition: background-color 0.25s ease;
}

.faq-item__heading {
  margin: 0;
}

.faq-item__trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  width: 100%;
  text-align: left;
}

.faq-item__question {
  color: var(--ink-900);
  font-size: 18px;
  font-weight: 500;
  letter-spacing: -0.015em;
  line-height: 24px;
}

.faq-item__icon {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  flex: none;
  color: #5d5d5d;
  transition: transform 0.32s var(--ease-out);
}

.faq-item.is-open .faq-item__icon {
  transform: rotate(45deg);
}

.faq-item__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.36s var(--ease-out);
}

.faq-item.is-open .faq-item__panel {
  grid-template-rows: 1fr;
}

.faq-item__panel-inner {
  min-height: 0;
  overflow: hidden;
}

.faq-item__answer {
  padding-top: 10px;
  color: #6b6b6b;
  font-size: 15px;
  line-height: 23px;
}

@media (hover: hover) {
  .faq-item:hover {
    background: #f2f2f2;
  }
}

@media (max-width: 640px) {
  .faq-item {
    padding: 20px;
  }

  .faq-item__question {
    font-size: 17px;
    line-height: 23px;
  }
}
</style>
