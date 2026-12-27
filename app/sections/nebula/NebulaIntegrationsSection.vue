<script setup lang="ts">
import type { Component } from 'vue'
import {
  ArrowUpRight,
  Cloud,
  Fingerprint,
  MonitorSmartphone,
  Network,
  ScanSearch,
  Ticket
} from 'lucide-vue-next'
import { connectors, type Connector } from '~/data/nebula'

const icons: Record<Connector['icon'], Component> = {
  cloud: Cloud,
  identity: Fingerprint,
  endpoint: MonitorSmartphone,
  network: Network,
  siem: ScanSearch,
  workflow: Ticket
}
</script>

<template>
  <section id="integrations" class="section nintegrations" aria-labelledby="nebula-integrations-title">
    <div class="container nintegrations__inner">
      <div class="nintegrations__head" v-reveal>
        <div class="nintegrations__heading">
          <p class="section-label section-label--soft nintegrations__eyebrow">
            <span class="section-label__mark" aria-hidden="true" />
            CONNECTED BY DESIGN
          </p>
          <h2 id="nebula-integrations-title" class="section-title nintegrations__title">
            Fits your stack.<br />
            <span class="dim">Doesn’t add another silo.</span>
          </h2>
        </div>
        <p class="nintegrations__intro">
          Start read-only. Connect cloud, identity, endpoint, network and workflows in minutes —
          then let Nebula correlate what your tools already know.
        </p>
      </div>

      <ul class="nintegrations__grid">
        <li
          v-for="(connector, index) in connectors"
          :key="connector.label"
          class="nintegrations__card"
          v-reveal="index * 50"
        >
          <div class="nintegrations__card-top">
            <span class="nintegrations__icon">
              <component :is="icons[connector.icon]" :size="20" :stroke-width="1.8" />
            </span>
            <span class="nintegrations__mark" aria-hidden="true" />
          </div>
          <div class="nintegrations__card-copy">
            <h3>{{ connector.label }}</h3>
            <p>
              <span v-for="(line, lineIndex) in connector.tools" :key="line">
                {{ line }}<br v-if="lineIndex < connector.tools.length - 1" />
              </span>
            </p>
          </div>
        </li>
      </ul>

      <div class="nintegrations__foot" v-reveal>
        <span>200+ CONNECTORS · OPEN API + WEBHOOKS</span>
        <a href="#demo">
          Deploy read-only first
          <ArrowUpRight :size="15" :stroke-width="2" aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.nintegrations {
  padding-top: 96px;
  padding-bottom: 96px;
  background: var(--ink-950);
}

.nintegrations__inner {
  display: flex;
  flex-direction: column;
  gap: 48px;
}

.nintegrations__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 48px;
}

.nintegrations__heading {
  display: flex;
  max-width: 700px;
  flex-direction: column;
  gap: 20px;
}

.nintegrations__eyebrow {
  padding-top: 0;
}

.nintegrations__title {
  color: #ffffff;
  font-size: clamp(34px, 3.4vw, 42px);
  line-height: 1.14;
}

.nintegrations__intro {
  max-width: 420px;
  color: var(--neutral-400);
  font-size: 15px;
  line-height: 23px;
}

.nintegrations__grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 16px;
}

.nintegrations__card {
  display: flex;
  min-height: 188px;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  padding: 20px;
  border: 1px solid var(--line-dark);
  border-radius: var(--radius-xl);
  background: var(--ink-700);
}

.nintegrations__card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nintegrations__icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
  color: #ffffff;
}

.nintegrations__mark {
  width: 6px;
  height: 6px;
  background: var(--accent-500);
}

.nintegrations__card-copy {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nintegrations__card h3 {
  color: #ffffff;
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
}

.nintegrations__card p {
  color: #9c9c9c;
  font-size: 12px;
  line-height: 18px;
}

.nintegrations__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.nintegrations__foot > span {
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.nintegrations__foot a {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  gap: 6px;
  color: #ffffff;
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  transition: color 0.2s ease;
}

.nintegrations__foot a :deep(svg) {
  color: var(--accent-500);
  transition: transform 0.24s var(--ease-out);
}

@media (hover: hover) {
  .nintegrations__foot a:hover {
    color: var(--accent-soft-text);
  }

  .nintegrations__foot a:hover :deep(svg) {
    transform: translate(2px, -2px);
  }
}

@media (max-width: 1120px) {
  .nintegrations__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 760px) {
  .nintegrations {
    padding-top: 76px;
    padding-bottom: 76px;
  }

  .nintegrations__inner {
    gap: 36px;
  }

  .nintegrations__head {
    align-items: flex-start;
    flex-direction: column;
    gap: 24px;
  }

  .nintegrations__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }

  .nintegrations__card {
    min-height: 170px;
    padding: 18px;
    border-radius: 20px;
  }

  .nintegrations__foot {
    align-items: flex-start;
    flex-direction: column;
    gap: 12px;
  }
}

@media (max-width: 440px) {
  .nintegrations__grid {
    grid-template-columns: 1fr;
  }

  .nintegrations__card {
    min-height: 0;
  }
}
</style>
