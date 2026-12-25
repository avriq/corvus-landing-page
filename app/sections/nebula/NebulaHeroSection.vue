<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { useAudit } from '~/composables/useAudit'

const { openAudit } = useAudit()
const gridLines = [52.8, 66.7, 80.6, 94.4]
</script>

<template>
  <section id="overview" class="nhero" aria-labelledby="nebula-hero-title">
    <div class="nhero__bg" aria-hidden="true" />
    <div class="nhero__grid" aria-hidden="true">
      <span v-for="left in gridLines" :key="left" :style="{ left: `${left}%` }" />
      <span class="nhero__grid-h" />
    </div>
    <div class="nhero__signal" aria-hidden="true">
      <span class="nhero__ring nhero__ring--outer" />
      <span class="nhero__ring nhero__ring--inner" />
      <span class="nhero__glow" />
    </div>

    <div class="container nhero__inner">
      <div class="nhero__copy">
        <p class="nhero__eyebrow">
          <span aria-hidden="true" />
          NEBULA / OPERATING LAYER
        </p>
        <h1 id="nebula-hero-title" class="nhero__title">
          See every exposure.<br />
          <span>Respond as one.</span>
        </h1>
        <p class="nhero__body">
          Nebula unifies exposure visibility, AI-assisted triage and guided response in one
          operating layer — so your team can move from signal to containment in minutes.
        </p>
        <div class="nhero__actions">
          <SplitButton
            label="Book a demo"
            tone="light"
            size="lg"
            icon="diagonal"
            @click="openAudit('Book a demo')"
          />
          <a class="nhero__link" href="#platform">
            Explore the platform
            <ArrowUpRight :size="16" :stroke-width="2" aria-hidden="true" />
          </a>
        </div>
        <div class="nhero__proof">
          <span class="nhero__chip">
            <span class="nhero__chip-dot" aria-hidden="true" />
            Live in under 15 minutes
          </span>
          <span class="nhero__proof-note">Read-only first · No endpoint agent</span>
        </div>
      </div>

      <div class="nhero__visual">
        <NebulaConsole />
      </div>
    </div>
  </section>
</template>

<style scoped>
.nhero {
  position: relative;
  overflow: hidden;
  background: var(--ink-950);
  color: #ffffff;
}

.nhero__bg {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(620px 620px at 72% 36%, rgba(255, 90, 42, 0.22), transparent 68%),
    radial-gradient(420px 360px at 88% 76%, rgba(255, 138, 76, 0.1), transparent 72%),
    var(--ink-950);
  pointer-events: none;
}

.nhero__grid {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.nhero__grid > span {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background: rgba(255, 255, 255, 0.055);
}

.nhero__grid > span.nhero__grid-h {
  top: 75%;
  right: 0;
  bottom: auto;
  left: 0;
  width: auto;
  height: 1px;
}

.nhero__signal {
  position: absolute;
  top: 100px;
  right: 100px;
  width: 640px;
  height: 640px;
  pointer-events: none;
}

.nhero__ring {
  position: absolute;
  border-radius: 50%;
}

.nhero__ring--outer {
  inset: 0;
  border: 1px solid rgba(255, 255, 255, 0.07);
}

.nhero__ring--inner {
  inset: 17.2%;
  border: 1px solid rgba(255, 90, 42, 0.22);
}

.nhero__glow {
  position: absolute;
  inset: 30%;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(255, 90, 42, 0.2) 0%,
    rgba(255, 90, 42, 0.06) 48%,
    transparent 72%
  );
  filter: blur(8px);
}

.nhero__inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 560px) minmax(0, 1fr);
  gap: 40px;
  align-items: center;
  min-height: 1016px;
  padding-top: 148px;
  padding-bottom: 66px;
}

.nhero__copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
}

.nhero__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--neutral-400);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.nhero__eyebrow > span {
  width: 8px;
  height: 8px;
  flex: none;
  border-radius: 2px;
  background: var(--accent-500);
}

.nhero__title {
  color: #ffffff;
  font-size: clamp(44px, 4.3vw, 62px);
  font-weight: 500;
  letter-spacing: -0.043em;
  line-height: 1.08;
}

.nhero__title span {
  color: #9c9c9c;
}

.nhero__body {
  max-width: 530px;
  color: var(--neutral-300);
  font-size: 17px;
  line-height: 26px;
}

.nhero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px;
}

.nhero__link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  color: #ffffff;
  font-size: 14px;
  font-weight: 500;
  line-height: 17px;
  white-space: nowrap;
  transition: color 0.2s ease;
}

.nhero__link svg {
  color: var(--accent-500);
  transition: transform 0.24s var(--ease-out);
}

.nhero__proof {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
}

.nhero__chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 32px;
  padding: 0 12px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.06);
  color: #ffffff;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  white-space: nowrap;
}

.nhero__chip-dot {
  width: 7px;
  height: 7px;
  flex: none;
  border-radius: 50%;
  background: var(--success);
  box-shadow: 0 0 0 3px rgba(123, 242, 168, 0.14);
}

.nhero__proof-note {
  color: var(--neutral-500);
  font-size: 12px;
  line-height: 18px;
}

.nhero__visual {
  min-width: 0;
}

@media (hover: hover) {
  .nhero__link:hover {
    color: #ffd7c9;
  }

  .nhero__link:hover svg {
    transform: translate(2px, -2px);
  }
}

@media (max-width: 1180px) {
  .nhero__inner {
    grid-template-columns: 1fr;
    gap: 48px;
    min-height: 0;
    padding-top: 154px;
    padding-bottom: 76px;
  }

  .nhero__copy {
    max-width: 620px;
  }

  .nhero__visual {
    width: 100%;
  }

  .nhero__signal {
    top: 20%;
    right: -12%;
    width: 520px;
    height: 520px;
    opacity: 0.8;
  }
}

@media (max-width: 760px) {
  .nhero__inner {
    gap: 36px;
    padding-top: 132px;
    padding-bottom: 56px;
  }

  .nhero__copy {
    gap: 20px;
  }

  .nhero__body {
    font-size: 16px;
    line-height: 24px;
  }

  .nhero__signal {
    top: 8%;
    right: -42%;
    width: 440px;
    height: 440px;
    opacity: 0.55;
  }
}

@media (max-width: 520px) {
  .nhero__title {
    font-size: 40px;
  }

  .nhero__actions {
    align-items: flex-start;
    flex-direction: column;
    gap: 10px;
  }
}
</style>
