<script setup lang="ts">
import { Quote } from 'lucide-vue-next'

defineProps<{
  quote: string
  attribution: string
}>()
</script>

<template>
  <figure class="pull-quote">
    <span class="pull-quote__rule" aria-hidden="true" />
    <div class="pull-quote__copy">
      <Quote :size="26" :stroke-width="1.8" aria-hidden="true" />
      <blockquote>{{ quote }}</blockquote>
      <figcaption>{{ attribution }}</figcaption>
    </div>
  </figure>
</template>

<style scoped>
.pull-quote {
  display: flex;
  align-items: center;
  gap: 22px;
  margin: 0;
  padding: 28px;
  border: 1px solid var(--neutral-100);
  border-radius: var(--radius-xl);
  background: var(--paper-50);
}

.pull-quote__rule {
  width: 4px;
  height: 104px;
  flex: none;
  border-radius: 2px;
  background: var(--accent-500);
}

.pull-quote__copy {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 12px;
}

.pull-quote__copy svg {
  color: var(--accent-500);
}

.pull-quote__copy blockquote {
  margin: 0;
  color: var(--ink-900);
  font-size: 24px;
  font-weight: 500;
  letter-spacing: -0.017em;
  line-height: 33px;
}

.pull-quote__copy figcaption {
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

@media (max-width: 640px) {
  .pull-quote {
    padding: 22px;
  }

  .pull-quote__rule {
    display: none;
  }

  .pull-quote__copy blockquote {
    font-size: 21px;
    line-height: 29px;
  }
}
</style>
