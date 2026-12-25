<script setup lang="ts">
import { useAudit } from '~/composables/useAudit'

const { openAudit } = useAudit()
</script>

<template>
  <section id="demo" class="section ncta" aria-labelledby="nebula-cta-title">
    <span class="ncta__glow" aria-hidden="true" />
    <span class="ncta__ring ncta__ring--outer" aria-hidden="true" />
    <span class="ncta__ring ncta__ring--inner" aria-hidden="true" />

    <div class="container ncta__inner" v-reveal>
      <p class="section-label section-label--soft ncta__eyebrow">
        <span class="section-label__mark" aria-hidden="true" />
        START WITH NEBULA
      </p>
      <h2 id="nebula-cta-title" class="section-title ncta__title">
        Your next exposure is already visible.<br />
        <span class="dim">See it first.</span>
      </h2>
      <p class="ncta__body">
        Start with a 30-day exposure assessment. We’ll map the paths that matter, prove what’s
        exposed and leave you with a plan either way.
      </p>
      <div class="ncta__actions">
        <SplitButton
          label="Book a demo"
          tone="light"
          size="lg"
          icon="chevron"
          @click="openAudit('Book a demo')"
        />
        <SplitButton
          label="Talk to an expert"
          tone="outline"
          size="lg"
          icon="diagonal"
          @click="openAudit('Talk to an expert')"
        />
      </div>
      <p class="ncta__proof">
        <span aria-hidden="true" />
        Read-only first · No endpoint agent · Live in under 15 minutes
      </p>
    </div>
  </section>
</template>

<style scoped>
.ncta {
  position: relative;
  overflow: hidden;
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--ink-950);
  color: #ffffff;
}

.ncta__glow {
  position: absolute;
  top: -160px;
  left: 50%;
  width: 600px;
  height: 600px;
  margin-left: -300px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 90, 42, 0.18), transparent 68%);
  pointer-events: none;
}

.ncta__ring {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}

.ncta__ring--outer {
  top: -180px;
  right: -40px;
  width: 560px;
  height: 560px;
  border: 1px solid rgba(255, 255, 255, 0.07);
}

.ncta__ring--inner {
  top: -60px;
  right: 60px;
  width: 320px;
  height: 320px;
  border: 1px solid rgba(255, 90, 42, 0.22);
}

.ncta__inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  text-align: center;
}

.ncta__eyebrow {
  padding-top: 0;
}

.ncta__title {
  max-width: 920px;
  color: #ffffff;
  font-size: clamp(36px, 3.8vw, 48px);
  line-height: 1.12;
}

.ncta__body {
  max-width: 560px;
  color: #9c9c9c;
  font-size: 15px;
  line-height: 23px;
}

.ncta__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-top: 2px;
}

.ncta__proof {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--neutral-500);
  font-size: 12px;
  line-height: 18px;
}

.ncta__proof span {
  width: 6px;
  height: 6px;
  flex: none;
  border-radius: 50%;
  background: var(--success);
  box-shadow: 0 0 0 3px rgba(123, 242, 168, 0.14);
}

@media (max-width: 760px) {
  .ncta {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .ncta__ring--outer {
    right: -240px;
  }

  .ncta__ring--inner {
    right: -140px;
  }

  .ncta__actions {
    align-items: flex-start;
    flex-direction: column;
  }

  .ncta__proof {
    align-items: flex-start;
    text-align: left;
  }
}
</style>
