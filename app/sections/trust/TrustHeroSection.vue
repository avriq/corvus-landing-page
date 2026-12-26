<script setup lang="ts">
import { ShieldCheck } from 'lucide-vue-next'
import { trustSnapshot } from '~/data/trust'
</script>

<template>
  <section class="trust-hero" aria-labelledby="trust-hero-title">
    <span class="trust-hero__glow" aria-hidden="true" />
    <span class="trust-hero__ring" aria-hidden="true" />
    <span class="trust-hero__grid" aria-hidden="true" />

    <div class="container trust-hero__inner">
      <div class="trust-hero__copy" v-reveal>
        <p class="trust-hero__eyebrow">
          <span aria-hidden="true" />
          TRUST CENTER / CORVUS
        </p>
        <h1 id="trust-hero-title" class="trust-hero__title">
          Security you can verify.<br />
          <span>Not just promise.</span>
        </h1>
        <p class="trust-hero__body">
          Everything your security, legal and procurement teams need to review Corvus — current
          certifications, how we protect the platform, who helps us run it and how to report a
          vulnerability.
        </p>
        <div class="trust-hero__note">
          <span class="trust-hero__chip">
            <span aria-hidden="true" />
            Last reviewed December 2026
          </span>
          <span>Reports available under NDA</span>
        </div>
      </div>

      <aside class="trust-hero__snapshot" aria-label="Trust snapshot" v-reveal="80">
        <div class="trust-hero__snapshot-head">
          <span>TRUST SNAPSHOT</span>
          <span>DEC 2026</span>
        </div>
        <h2>Independently reviewed. Continuously monitored.</h2>
        <div class="trust-hero__rule" aria-hidden="true" />
        <dl class="trust-hero__rows">
          <div v-for="row in trustSnapshot" :key="row.label">
            <dt>{{ row.label }}</dt>
            <dd>
              <span class="trust-hero__pill">
                <span aria-hidden="true" />
                {{ row.status }}
              </span>
            </dd>
          </div>
        </dl>
        <div class="trust-hero__rule" aria-hidden="true" />
        <p class="trust-hero__foot">
          <ShieldCheck :size="15" :stroke-width="1.8" aria-hidden="true" />
          Reports under NDA · DPA available
        </p>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.trust-hero {
  position: relative;
  overflow: hidden;
  padding-top: 168px;
  padding-bottom: 80px;
  background: var(--ink-950);
  color: #ffffff;
}

.trust-hero__glow {
  position: absolute;
  top: -220px;
  right: 40px;
  width: 760px;
  height: 760px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 90, 42, 0.13), transparent 68%);
  pointer-events: none;
}

.trust-hero__ring {
  position: absolute;
  top: 40px;
  right: 120px;
  width: 540px;
  height: 540px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 50%;
  pointer-events: none;
}

.trust-hero__grid {
  position: absolute;
  top: 0;
  right: 22%;
  bottom: 0;
  width: 1px;
  background: rgba(255, 255, 255, 0.05);
  pointer-events: none;
}

.trust-hero__inner {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 64px;
}

.trust-hero__copy {
  display: flex;
  max-width: 780px;
  flex: 1;
  flex-direction: column;
  gap: 24px;
}

.trust-hero__eyebrow {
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

.trust-hero__eyebrow > span {
  width: 8px;
  height: 8px;
  flex: none;
  border-radius: 2px;
  background: var(--accent-500);
}

.trust-hero__title {
  color: #ffffff;
  font-size: clamp(44px, 4.3vw, 62px);
  font-weight: 500;
  letter-spacing: -0.043em;
  line-height: 1.08;
}

.trust-hero__title span {
  color: #9c9c9c;
}

.trust-hero__body {
  max-width: 560px;
  color: var(--neutral-300);
  font-size: 17px;
  line-height: 26px;
}

.trust-hero__note {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 14px;
}

.trust-hero__chip {
  display: inline-flex;
  min-height: 32px;
  align-items: center;
  gap: 8px;
  padding: 0 12px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.06);
  color: #ffffff;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
}

.trust-hero__chip > span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--success);
}

.trust-hero__note > span:last-child {
  color: var(--neutral-500);
  font-size: 12px;
  line-height: 18px;
}

.trust-hero__snapshot {
  display: flex;
  width: 430px;
  flex: none;
  flex-direction: column;
  gap: 18px;
  padding: 28px;
  border: 1px solid var(--line-dark);
  border-radius: var(--radius-2xl);
  background: var(--ink-700);
}

.trust-hero__snapshot-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.trust-hero__snapshot-head span:first-child {
  color: var(--accent-500);
}

.trust-hero__snapshot-head span:last-child {
  color: var(--neutral-500);
}

.trust-hero__snapshot h2 {
  color: #ffffff;
  font-size: 22px;
  font-weight: 500;
  letter-spacing: -0.023em;
  line-height: 28px;
}

.trust-hero__rule {
  height: 1px;
  background: var(--ink-500);
}

.trust-hero__rows {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 0;
}

.trust-hero__rows > div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.trust-hero__rows dt {
  color: #dedede;
  font-size: 14px;
  line-height: 21px;
}

.trust-hero__rows dd {
  margin: 0;
}

.trust-hero__pill {
  display: inline-flex;
  min-height: 26px;
  align-items: center;
  gap: 6px;
  padding: 0 10px;
  border-radius: var(--radius-full);
  background: rgba(123, 242, 168, 0.12);
  color: var(--success);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
}

.trust-hero__pill > span {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--success);
}

.trust-hero__foot {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #9c9c9c;
  font-size: 12px;
  line-height: 18px;
}

.trust-hero__foot svg {
  flex: none;
  color: var(--accent-500);
}

@media (max-width: 1120px) {
  .trust-hero {
    padding-top: 150px;
    padding-bottom: 68px;
  }

  .trust-hero__inner {
    align-items: stretch;
    flex-direction: column;
    gap: 40px;
  }

  .trust-hero__copy {
    max-width: 720px;
  }

  .trust-hero__snapshot {
    width: 100%;
    max-width: 520px;
  }
}

@media (max-width: 760px) {
  .trust-hero {
    padding-top: 128px;
    padding-bottom: 56px;
  }

  .trust-hero__title {
    font-size: 40px;
  }

  .trust-hero__body {
    font-size: 16px;
    line-height: 24px;
  }

  .trust-hero__snapshot {
    padding: 22px;
    border-radius: 24px;
  }
}
</style>
