<script setup lang="ts">
import type { Component } from 'vue'
import { BadgeCheck, LockKeyhole, ScanSearch, ShieldCheck, ArrowUpRight } from 'lucide-vue-next'
import { trustCertifications, type TrustCertification } from '~/data/trust'

const icons: Record<TrustCertification['icon'], Component> = {
  badge: BadgeCheck,
  shield: ShieldCheck,
  lock: LockKeyhole,
  scan: ScanSearch
}
</script>

<template>
  <section id="certifications" class="section trust-certs" aria-labelledby="trust-certs-title">
    <div class="container trust-certs__inner">
      <div class="trust-certs__head" v-reveal>
        <div class="trust-certs__heading">
          <p class="section-label trust-certs__eyebrow">
            <span class="section-label__mark" aria-hidden="true" />
            CERTIFICATIONS &amp; STATUS
          </p>
          <h2 id="trust-certs-title" class="section-title trust-certs__title">
            Independently checked.<br />
            <span class="dim">Status you can cite.</span>
          </h2>
        </div>
        <p class="trust-certs__intro">
          Current certifications and audit status. Reports and certificates are available to
          customers and prospects under NDA.
        </p>
      </div>

      <div class="trust-certs__grid">
        <article
          v-for="(cert, index) in trustCertifications"
          :key="cert.title"
          class="trust-certs__card"
          v-reveal="index * 70"
        >
          <div class="trust-certs__card-top">
            <span class="trust-certs__icon">
              <component :is="icons[cert.icon]" :size="24" :stroke-width="1.8" aria-hidden="true" />
            </span>
            <span class="trust-certs__status">
              <span aria-hidden="true" />
              {{ cert.status }}
            </span>
          </div>
          <div class="trust-certs__copy">
            <h3>{{ cert.title }}</h3>
            <p>{{ cert.body }}</p>
          </div>
          <div class="trust-certs__foot">
            <span>{{ cert.meta }}</span>
            <ArrowUpRight :size="16" :stroke-width="1.8" aria-hidden="true" />
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.trust-certs {
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--paper-100);
}

.trust-certs__inner {
  display: flex;
  flex-direction: column;
  gap: 56px;
}

.trust-certs__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 48px;
}

.trust-certs__heading {
  display: flex;
  max-width: 680px;
  flex-direction: column;
  gap: 20px;
}

.trust-certs__eyebrow {
  padding-top: 0;
}

.trust-certs__title {
  font-size: clamp(36px, 3.8vw, 48px);
  line-height: 1.12;
}

.trust-certs__intro {
  max-width: 400px;
  color: var(--neutral-600);
  font-size: 15px;
  line-height: 23px;
}

.trust-certs__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.trust-certs__card {
  display: flex;
  min-height: 244px;
  flex-direction: column;
  justify-content: space-between;
  gap: 18px;
  padding: 28px;
  border-radius: var(--radius-2xl);
  background: var(--paper-50);
}

.trust-certs__card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.trust-certs__icon {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  flex: none;
  border-radius: 14px;
  background: var(--paper-100);
  color: var(--accent-500);
}

.trust-certs__status {
  display: inline-flex;
  min-height: 28px;
  align-items: center;
  gap: 6px;
  padding: 0 10px;
  border-radius: var(--radius-full);
  background: rgba(123, 242, 168, 0.24);
  color: #146c43;
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
  white-space: nowrap;
}

.trust-certs__status > span {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #1a9b61;
}

.trust-certs__copy {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.trust-certs__copy h3 {
  color: var(--ink-900);
  font-size: 22px;
  font-weight: 500;
  letter-spacing: -0.023em;
  line-height: 28px;
}

.trust-certs__copy p {
  color: var(--neutral-600);
  font-size: 15px;
  line-height: 23px;
}

.trust-certs__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.trust-certs__foot svg {
  color: var(--accent-700);
}

@media (max-width: 980px) {
  .trust-certs__head {
    align-items: flex-start;
    flex-direction: column;
    gap: 24px;
  }
}

@media (max-width: 760px) {
  .trust-certs {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .trust-certs__inner {
    gap: 40px;
  }

  .trust-certs__grid {
    grid-template-columns: 1fr;
  }

  .trust-certs__card {
    min-height: 0;
    padding: 22px;
    border-radius: 24px;
  }

  .trust-certs__copy h3 {
    font-size: 21px;
  }
}
</style>
