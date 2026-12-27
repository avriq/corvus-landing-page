<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'

const careersEmail =
  'mailto:careers@corvus.security?subject=Careers%20at%20Corvus'
</script>

<template>
  <section id="careers-cta" class="careers-cta" aria-labelledby="careers-cta-title">
    <span class="careers-cta__glow" aria-hidden="true" />
    <span class="careers-cta__ring" aria-hidden="true" />

    <div class="container careers-cta__inner">
      <div class="careers-cta__copy" v-reveal>
        <p class="section-label section-label--soft careers-cta__eyebrow">
          <span class="section-label__mark" aria-hidden="true" />
          THE NEXT STEP
        </p>
        <h2 id="careers-cta-title" class="careers-cta__title">
          Don’t see your role?<br />
          <span class="dim">Write to us anyway.</span>
        </h2>
        <p class="careers-cta__body">
          If you like the way we think, send a short note about the work you want to do next.
          We read every message.
        </p>
      </div>

      <div class="careers-cta__actions" v-reveal="80">
        <SplitButton
          label="Email careers"
          tone="light"
          size="lg"
          icon="chevron"
          :href="careersEmail"
        />
        <NuxtLink class="careers-cta__link" to="/about#team">
          Meet the team
          <ArrowUpRight :size="16" :stroke-width="2" aria-hidden="true" />
        </NuxtLink>
        <p class="careers-cta__proof">
          <span aria-hidden="true" />
          Remote-first · 6 countries
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.careers-cta {
  position: relative;
  overflow: hidden;
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--ink-950);
  color: #ffffff;
}

.careers-cta__glow {
  position: absolute;
  top: -200px;
  right: 40px;
  width: 640px;
  height: 640px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 90, 42, 0.12), transparent 68%);
  pointer-events: none;
}

.careers-cta__ring {
  position: absolute;
  top: -60px;
  right: 100px;
  width: 360px;
  height: 360px;
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 50%;
  pointer-events: none;
}

.careers-cta__inner {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 48px;
}

.careers-cta__copy {
  display: flex;
  max-width: 760px;
  flex-direction: column;
  gap: 20px;
}

.careers-cta__eyebrow {
  padding-top: 0;
}

.careers-cta__title {
  margin: 0;
  color: #ffffff;
  font-size: clamp(36px, 3.8vw, 48px);
  font-weight: 500;
  letter-spacing: -0.042em;
  line-height: 1.12;
}

.careers-cta__title .dim {
  color: #9c9c9c;
}

.careers-cta__body {
  max-width: 560px;
  margin: 0;
  color: #9c9c9c;
  font-size: 15px;
  line-height: 23px;
}

.careers-cta__actions {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
}

.careers-cta__link {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  gap: 6px;
  color: #ffffff;
  font-size: 14px;
  font-weight: 500;
  line-height: 17px;
  transition: color 0.2s ease;
}

.careers-cta__link svg {
  color: var(--accent-500);
  transition: transform 0.24s var(--ease-out);
}

.careers-cta__proof {
  display: inline-flex;
  min-height: 32px;
  align-items: center;
  gap: 8px;
  margin: 0;
  padding: 0 12px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.06);
  color: #ffffff;
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
}

.careers-cta__proof span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--success);
}

@media (hover: hover) {
  .careers-cta__link:hover {
    color: var(--accent-soft-text);
  }

  .careers-cta__link:hover svg {
    transform: translate(2px, -2px);
  }
}

@media (max-width: 980px) {
  .careers-cta__inner {
    align-items: flex-start;
    flex-direction: column;
    gap: 32px;
  }
}

@media (max-width: 760px) {
  .careers-cta {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .careers-cta__ring {
    right: -160px;
  }
}
</style>
