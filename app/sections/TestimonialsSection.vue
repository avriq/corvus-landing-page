<script setup lang="ts">
import { Star } from 'lucide-vue-next'
import { metrics, testimonials } from '~/data/landing'
</script>

<template>
  <section
    id="testimonials"
    class="section section--light testimonials"
    aria-labelledby="testimonials-title"
  >
    <div class="container">
      <div class="section-head testimonials__head" v-reveal>
        <p class="section-label">
          <span class="section-label__mark" aria-hidden="true" />
          TESTIMONIALS
        </p>
        <h2 id="testimonials-title" class="section-title">Trusted by security leaders.</h2>
      </div>

      <div class="testimonials__wall">
        <div class="rating-summary" v-reveal>
          <p class="rating-summary__score">4.9/5.0</p>
          <p class="rating-summary__desc">
            We’ve delivered 56+ projects that help companies generate real results.
          </p>

          <div class="rating-art" aria-hidden="true">
            <svg viewBox="0 0 300 180" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="tr-bg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stop-color="#FF7A3D" />
                  <stop offset="0.48" stop-color="#7B3C57" />
                  <stop offset="1" stop-color="#0C8D91" />
                </linearGradient>
                <radialGradient id="tr-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0" stop-color="#FFD0AE" stop-opacity="0.7" />
                  <stop offset="1" stop-color="#FF5B2E" stop-opacity="0" />
                </radialGradient>
              </defs>
              <rect width="300" height="180" fill="url(#tr-bg)" />
              <circle cx="22" cy="-8" r="112" fill="url(#tr-glow)" />
              <path
                d="M88 58 C52 82 38 126 32 180 L132 180 C124 134 128 92 146 66 C122 56 104 52 88 58 Z"
                fill="#15151F"
              />
              <path
                d="M186 56 C204 54 224 60 248 72 C230 102 228 138 238 180 L174 180 C168 142 158 118 140 96 C150 74 166 62 186 56 Z"
                fill="#111118"
              />
              <circle cx="148" cy="38" r="31" fill="#121216" />
              <path
                d="M90 62 C60 88 46 130 38 176 L56 176 C62 134 76 98 104 68 Z"
                fill="#FF6A3A"
                opacity="0.55"
              />
            </svg>
            <span class="rating-art__play">
              <span class="rating-art__play-chevron" aria-hidden="true" />
            </span>
          </div>

          <div class="trust-row">
            <div class="avatar-stack" aria-hidden="true">
              <span class="avatar-stack__item avatar-stack__item--a" />
              <span class="avatar-stack__item avatar-stack__item--b" />
              <span class="avatar-stack__item avatar-stack__item--count">100+</span>
            </div>
            <div class="trust-row__meta">
              <ul class="trust-stars" aria-label="Rated 5 out of 5 stars">
                <li v-for="n in 5" :key="n">
                  <Star :size="13" fill="currentColor" :stroke-width="0" aria-hidden="true" />
                </li>
              </ul>
              <p class="trust-row__label">Trusted by Clients worldwide</p>
            </div>
          </div>
        </div>

        <div
          class="testimonials__ticker"
          role="region"
          aria-label="Client testimonials ticker. Hover or focus to pause."
          tabindex="0"
        >
          <div class="testimonials__track">
            <div
              v-for="copy in 2"
              :key="copy"
              class="testimonials__group"
              :aria-hidden="copy === 2 ? 'true' : undefined"
            >
              <TestimonialCard
                v-for="item in testimonials"
                :key="`${copy}-${item.name}`"
                :quote="item.quote"
                :name="item.name"
                :role="item.role"
                :monogram="item.monogram"
                class="testimonials__card"
              />
            </div>
          </div>
        </div>
      </div>

      <dl class="testimonials__metrics">
        <div
          v-for="(metric, index) in metrics"
          :key="metric.label"
          class="metric"
          v-reveal="index * 60"
        >
          <dt class="metric__label">{{ metric.label }}</dt>
          <dd class="metric__value">{{ metric.value }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.testimonials {
  padding-top: 112px;
  padding-bottom: 112px;
}

.testimonials__head {
  grid-template-columns: 300px minmax(0, 1fr);
}

.testimonials__wall {
  display: grid;
  grid-template-columns: 320px minmax(0, 1fr);
  gap: 24px;
  align-items: stretch;
  margin-top: 64px;
}

.rating-summary {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-right: 8px;
}

.rating-summary__score {
  color: var(--ink-900);
  font-size: 48px;
  font-weight: 500;
  letter-spacing: -0.04em;
  line-height: 52px;
}

.rating-summary__desc {
  max-width: 280px;
  color: #4f4f4f;
  font-size: 15px;
  line-height: 22px;
}

.rating-art {
  position: relative;
  aspect-ratio: 300 / 180;
  max-width: 300px;
  overflow: hidden;
  border-radius: 20px;
}

.rating-art svg {
  width: 100%;
  height: 100%;
}

.rating-art__play {
  position: absolute;
  right: 12px;
  bottom: 12px;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #ffffff;
}

.rating-art__play-chevron {
  width: 8px;
  height: 8px;
  margin-left: -2px;
  border-top: 2px solid var(--ink-900);
  border-right: 2px solid var(--ink-900);
  transform: rotate(45deg);
}

.trust-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-top: 2px;
}

.avatar-stack {
  display: flex;
  align-items: center;
  flex: none;
}

.avatar-stack__item {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border: 2px solid var(--paper-100);
  border-radius: 50%;
}

.avatar-stack__item + .avatar-stack__item {
  margin-left: -10px;
}

.avatar-stack__item--a {
  background:
    radial-gradient(circle at 34% 26%, #ffffff, transparent 52%),
    linear-gradient(145deg, #d7d7d7, #555555);
}

.avatar-stack__item--b {
  background:
    radial-gradient(circle at 34% 26%, #c7c7c7, transparent 50%),
    linear-gradient(145deg, #4a4a4a, #141414);
}

.avatar-stack__item--count {
  width: 38px;
  height: 38px;
  background: var(--ink-900);
  color: #ffffff;
  font-size: 10px;
  font-weight: 600;
}

.trust-row__meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.trust-stars {
  display: flex;
  align-items: center;
  gap: 2px;
  color: #e2521f;
}

.trust-row__label {
  color: #2a2a2a;
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
}

.testimonials__ticker {
  --ticker-card: 350px;
  --ticker-gap: 12px;
  --ticker-end: -1086px;
  min-width: 0;
  margin-block: -8px;
  padding-block: 8px;
  overflow: hidden;
  border-radius: 24px;
  -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 2.5%, #000 97.5%, transparent 100%);
  mask-image: linear-gradient(90deg, transparent 0, #000 2.5%, #000 97.5%, transparent 100%);
}

.testimonials__ticker:focus-visible {
  outline-offset: -2px;
}

.testimonials__track {
  display: flex;
  width: max-content;
  gap: var(--ticker-gap);
  animation: testimonial-ticker 32s linear infinite;
  will-change: transform;
}

.testimonials__group {
  display: flex;
  flex: none;
  gap: var(--ticker-gap);
}

.testimonials__card {
  flex: 0 0 var(--ticker-card);
  width: var(--ticker-card);
}

.testimonials__ticker:hover .testimonials__track,
.testimonials__ticker:focus .testimonials__track,
.testimonials__ticker:focus-within .testimonials__track {
  animation-play-state: paused;
}

@keyframes testimonial-ticker {
  from {
    transform: translate3d(0, 0, 0);
  }

  to {
    transform: translate3d(var(--ticker-end), 0, 0);
  }
}

.testimonials__metrics {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
  margin: 64px 0 0;
}

.metric {
  display: flex;
  flex-direction: column-reverse;
  gap: 16px;
  padding-top: 18px;
  border-top: 1px solid var(--neutral-200);
}

.metric__value {
  margin: 0;
  color: var(--ink-900);
  font-size: 44px;
  font-weight: 500;
  letter-spacing: -0.04em;
  line-height: 48px;
}

.metric__label {
  color: #666666;
  font-size: 15px;
  line-height: 22px;
}

@media (max-width: 1100px) {
  .testimonials__wall {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .rating-summary {
    max-width: 460px;
  }

  .rating-art {
    max-width: 360px;
  }
}

@media (max-width: 900px) {
  .testimonials {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .testimonials__head {
    grid-template-columns: 1fr;
  }

  .testimonials__metrics {
    grid-template-columns: repeat(2, minmax(196px, 1fr));
    gap: 28px 24px;
    margin-top: 48px;
  }

  .metric__value {
    font-size: 38px;
    line-height: 42px;
  }
}

@media (max-width: 520px) {
  .testimonials__ticker {
    --ticker-card: 300px;
    --ticker-end: -936px;
  }

  .testimonials__metrics {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 360px) {
  .testimonials__ticker {
    --ticker-card: 270px;
    --ticker-end: -846px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .testimonials__ticker {
    overflow-x: auto;
    border-radius: 0;
    -webkit-mask-image: none;
    mask-image: none;
    scrollbar-width: thin;
  }

  .testimonials__track {
    width: auto;
    animation: none;
  }

  .testimonials__group[aria-hidden='true'] {
    display: none;
  }
}
</style>
