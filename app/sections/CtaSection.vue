<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { useAudit } from '~/composables/useAudit'

const { openAudit } = useAudit()
</script>

<template>
  <section id="contact" class="section section--dark cta" aria-labelledby="cta-title">
    <div class="cta__rings" aria-hidden="true">
      <span class="cta__ring cta__ring--outer" />
      <span class="cta__ring cta__ring--inner" />
    </div>

    <div class="container cta__inner">
      <p class="section-label cta__label">
        <span class="section-label__mark" aria-hidden="true" />
        SYSTEMS®
      </p>

      <div class="cta__body" v-reveal>
        <h2 id="cta-title" class="section-title cta__title">
          Security isn’t optional. Resilience starts today.
          <span class="dim">
            Protect your business with a cybersecurity partner trusted by organizations worldwide.
          </span>
        </h2>

        <div class="cta__actions">
          <SplitButton
            label="Schedule audit"
            tone="light"
            size="lg"
            icon="chevron"
            @click="openAudit()"
          />
          <button
            type="button"
            class="cta__secondary"
            @click="openAudit('Talk to an expert')"
          >
            Talk to an expert
            <ArrowUpRight :size="16" :stroke-width="2" aria-hidden="true" />
          </button>
          <p class="cta__promise">
            <span class="cta__promise-dot" aria-hidden="true" />
            Response within 15 minutes
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta {
  position: relative;
  padding-top: 112px;
  padding-bottom: 104px;
  overflow: hidden;
}

.cta__rings {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.cta__ring {
  position: absolute;
  border-radius: 50%;
}

.cta__ring--outer {
  top: -120px;
  right: -70px;
  width: 520px;
  height: 520px;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.cta__ring--inner {
  top: -40px;
  right: 10px;
  width: 360px;
  height: 360px;
  border: 1px solid rgba(255, 90, 42, 0.28);
}

.cta__inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr);
  gap: 40px;
  align-items: start;
}

.cta__label {
  padding-top: 12px;
}

.cta__body {
  display: flex;
  flex-direction: column;
  gap: 36px;
}

.cta__title {
  font-size: clamp(30px, 3.35vw, 48px);
  line-height: 1.13;
  letter-spacing: -0.042em;
}

.cta__actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px 20px;
}

.cta__secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding-inline: 4px;
  color: #ffffff;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  white-space: nowrap;
  transition: color 0.2s ease;
}

.cta__secondary svg {
  transition: transform 0.24s var(--ease-out);
}

.cta__promise {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 42px;
  padding: 6px 14px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
  color: #dadada;
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
}

.cta__promise-dot {
  width: 7px;
  height: 7px;
  flex: none;
  border-radius: 50%;
  background: var(--success);
  box-shadow: 0 0 0 3px rgba(123, 242, 168, 0.14);
}

@media (hover: hover) {
  .cta__secondary:hover {
    color: #ffd7c9;
  }

  .cta__secondary:hover svg {
    transform: translate(2px, -2px);
  }
}

@media (max-width: 900px) {
  .cta {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .cta__inner {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .cta__label {
    padding-top: 0;
  }

  .cta__ring--outer {
    right: -260px;
    opacity: 0.7;
  }

  .cta__ring--inner {
    right: -160px;
    opacity: 0.7;
  }
}

@media (max-width: 560px) {
  .cta__body {
    gap: 28px;
  }

  .cta__actions {
    align-items: flex-start;
    flex-direction: column;
    gap: 12px;
  }
}
</style>
