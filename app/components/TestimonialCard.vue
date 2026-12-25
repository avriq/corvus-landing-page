<script setup lang="ts">
import { Quote } from 'lucide-vue-next'

defineProps<{
  quote: string
  name: string
  role: string
  monogram: string
}>()
</script>

<template>
  <figure class="testimonial-card">
    <div class="testimonial-card__quote">
      <Quote :size="22" :stroke-width="1.8" class="testimonial-card__mark" aria-hidden="true" />
      <blockquote>{{ quote }}</blockquote>
    </div>
    <figcaption class="testimonial-card__author">
      <span class="testimonial-card__avatar" aria-hidden="true">{{ monogram }}</span>
      <span class="testimonial-card__meta">
        <span class="testimonial-card__name">{{ name }}</span>
        <span class="testimonial-card__role">{{ role }}</span>
      </span>
    </figcaption>
  </figure>
</template>

<style scoped>
.testimonial-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 28px;
  min-height: 430px;
  height: 100%;
  padding: 28px;
  border-radius: var(--radius-xl);
  background: var(--paper-50);
  transition:
    transform 0.35s var(--ease-out),
    box-shadow 0.35s var(--ease-out);
}

.testimonial-card__quote {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.testimonial-card__mark {
  color: var(--accent-500);
}

.testimonial-card__quote blockquote {
  color: var(--ink-900);
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1.45;
}

.testimonial-card__author {
  display: flex;
  align-items: center;
  gap: 12px;
}

.testimonial-card__avatar {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  flex: none;
  border-radius: 50%;
  background:
    radial-gradient(circle at 32% 24%, rgba(255, 255, 255, 0.9), transparent 48%),
    linear-gradient(145deg, #cfcfcf 0%, #767676 100%);
  color: #ffffff;
  font-size: 12px;
  font-weight: 600;
}

.testimonial-card__meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.testimonial-card__name {
  color: var(--ink-900);
  font-size: 14px;
  font-weight: 600;
  line-height: 18px;
}

.testimonial-card__role {
  color: #747474;
  font-size: 12px;
  line-height: 16px;
}

@media (hover: hover) {
  .testimonial-card:hover {
    box-shadow: 0 18px 50px rgba(17, 17, 17, 0.08);
    transform: translateY(-4px);
  }
}

@media (max-width: 760px) {
  .testimonial-card {
    min-height: 360px;
    padding: 24px;
  }

  .testimonial-card__quote blockquote {
    font-size: 19px;
  }
}
</style>
