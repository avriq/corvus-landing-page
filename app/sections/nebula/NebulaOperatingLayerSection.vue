<script setup lang="ts">
import {
  BrainCircuit,
  CircleCheck,
  Radar,
  Route,
  Sparkles
} from 'lucide-vue-next'
</script>

<template>
  <section class="section nlayer" aria-labelledby="nebula-layer-title">
    <span class="nlayer__glow" aria-hidden="true" />

    <div class="container nlayer__inner">
      <div class="nlayer__head" v-reveal>
        <div class="nlayer__heading">
          <p class="section-label nlayer__eyebrow">
            <span class="section-label__mark" aria-hidden="true" />
            ONE OPERATING LAYER
          </p>
          <h2 id="nebula-layer-title" class="section-title nlayer__title">
            One shared context.<br />
            <span class="dim">Three decisive moves.</span>
          </h2>
        </div>
        <p class="nlayer__intro">
          Most tools stop at visibility. Nebula connects what you can see to what you should do
          next — then proves the action worked.
        </p>
      </div>

      <div class="nlayer__grid">
        <article class="nlayer__card" v-reveal>
          <div class="nlayer__card-top">
            <span class="nlayer__index">01 / SEE</span>
            <span class="nlayer__icon"><Radar :size="22" :stroke-width="1.8" /></span>
          </div>
          <div class="nlayer__copy">
            <h3>Every exposure, in context.</h3>
            <p>
              Assets, identities, data and attack paths mapped into one live graph — ranked by
              business impact, not just severity.
            </p>
          </div>
          <div class="nlayer__preview">
            <div class="nlayer__preview-head">
              <span>EXPOSURE GRAPH</span>
              <strong>42,118 entities</strong>
            </div>
            <ul class="nlayer__preview-list">
              <li>
                <span class="nlayer__bullet nlayer__bullet--hot" />
                <span class="nlayer__preview-label">Public bucket → prod data</span>
                <em class="nlayer__status nlayer__status--hot">CRITICAL</em>
              </li>
              <li>
                <span class="nlayer__bullet" />
                <span class="nlayer__preview-label nlayer__preview-label--muted">
                  Stale admin role on core VPC
                </span>
                <em class="nlayer__status">TIER 1</em>
              </li>
              <li>
                <span class="nlayer__bullet nlayer__bullet--ok" />
                <span class="nlayer__preview-label nlayer__preview-label--muted">
                  Unpatched edge host
                </span>
                <em class="nlayer__status">MEDIUM</em>
              </li>
            </ul>
          </div>
        </article>

        <article class="nlayer__card" v-reveal="70">
          <div class="nlayer__card-top">
            <span class="nlayer__index">02 / DECIDE</span>
            <span class="nlayer__icon"><BrainCircuit :size="22" :stroke-width="1.8" /></span>
          </div>
          <div class="nlayer__copy">
            <h3>AI triage that shows its work.</h3>
            <p>
              Nebula correlates signals, suppresses duplicates and explains the path in evidence —
              so analysts decide faster and trust every call.
            </p>
          </div>
          <div class="nlayer__preview">
            <div class="nlayer__preview-head">
              <span class="nlayer__ai-mark">
                <Sparkles :size="14" :stroke-width="1.8" aria-hidden="true" />
                AI TRIAGE
              </span>
              <strong class="nlayer__score">9.2 critical</strong>
            </div>
            <p class="nlayer__path">Admin role → public bucket → prod API</p>
            <div class="nlayer__tags">
              <span class="nlayer__tag nlayer__tag--ok">14 duplicates merged</span>
              <span class="nlayer__tag">3 related signals</span>
            </div>
          </div>
        </article>

        <article class="nlayer__card" v-reveal="140">
          <div class="nlayer__card-top">
            <span class="nlayer__index">03 / ACT</span>
            <span class="nlayer__icon"><Route :size="22" :stroke-width="1.8" /></span>
          </div>
          <div class="nlayer__copy">
            <h3>Guided response, not more tabs.</h3>
            <p>
              Turn a decision into a coordinated playbook across owners, tools and tickets — with
              every step logged and reversible.
            </p>
          </div>
          <div class="nlayer__preview">
            <div class="nlayer__preview-head">
              <span>RESPONSE PLAYBOOK</span>
              <strong class="nlayer__steps">3 STEPS</strong>
            </div>
            <ul class="nlayer__steps-list">
              <li>
                <span><CircleCheck :size="14" :stroke-width="1.8" aria-hidden="true" />Rotate exposed key</span>
                <em class="nlayer__done">DONE</em>
              </li>
              <li>
                <span><CircleCheck :size="14" :stroke-width="1.8" aria-hidden="true" />Isolate prod API</span>
                <em class="nlayer__done">DONE</em>
              </li>
              <li class="is-muted">
                <span><CircleCheck :size="14" :stroke-width="1.8" aria-hidden="true" />Notify service owner</span>
                <em>READY</em>
              </li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.nlayer {
  position: relative;
  overflow: hidden;
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--ink-950);
}

.nlayer__glow {
  position: absolute;
  top: -240px;
  right: 40px;
  width: 600px;
  height: 600px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 90, 42, 0.12), transparent 68%);
  pointer-events: none;
}

.nlayer__inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 56px;
}

.nlayer__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 48px;
}

.nlayer__heading {
  display: flex;
  max-width: 680px;
  flex-direction: column;
  gap: 20px;
}

.nlayer__eyebrow {
  padding-top: 0;
  color: var(--neutral-400);
}

.nlayer .nlayer__eyebrow .section-label__mark {
  opacity: 1;
}

.nlayer__title {
  color: #ffffff;
  font-size: clamp(36px, 3.8vw, 48px);
  line-height: 1.12;
}

.nlayer__intro {
  max-width: 420px;
  color: var(--neutral-400);
  font-size: 15px;
  line-height: 23px;
}

.nlayer__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

.nlayer__card {
  display: flex;
  min-height: 472px;
  flex-direction: column;
  gap: 20px;
  padding: 28px;
  border: 1px solid var(--line-dark);
  border-radius: var(--radius-xl);
  background: var(--ink-700);
}

.nlayer__card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.nlayer__index {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.nlayer__icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  flex: none;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
  color: #ffffff;
}

.nlayer__copy {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.nlayer__copy h3 {
  color: #ffffff;
  font-size: 22px;
  font-weight: 500;
  letter-spacing: -0.023em;
  line-height: 28px;
}

.nlayer__copy p {
  color: #9c9c9c;
  font-size: 15px;
  line-height: 23px;
}

.nlayer__preview {
  display: flex;
  margin-top: auto;
  flex-direction: column;
  gap: 10px;
  padding: 16px;
  border: 1px solid #242424;
  border-radius: 16px;
  background: var(--ink-900);
}

.nlayer__preview-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.nlayer__preview-head strong {
  color: #ffffff;
  font-family: var(--font-sans);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0;
  white-space: nowrap;
}

.nlayer__preview-head .nlayer__score {
  color: var(--accent-500);
}

.nlayer__preview-head .nlayer__steps {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.06em;
}

.nlayer__preview-list {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.nlayer__preview-list li {
  display: flex;
  align-items: center;
  gap: 8px;
}

.nlayer__bullet {
  width: 6px;
  height: 6px;
  flex: none;
  border-radius: 50%;
  background: #ffffff;
}

.nlayer__bullet--hot {
  background: var(--accent-500);
}

.nlayer__bullet--ok {
  background: var(--success);
}

.nlayer__preview-label {
  flex: 1;
  min-width: 0;
  color: #dedede;
  font-size: 11px;
  line-height: 15px;
}

.nlayer__preview-label--muted {
  color: var(--neutral-300);
}

.nlayer__status {
  flex: none;
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-style: normal;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.04em;
}

.nlayer__status--hot {
  color: var(--accent-500);
}

.nlayer__ai-mark {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--accent-500);
}

.nlayer__path {
  color: #ffffff;
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
}

.nlayer__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.nlayer__tag {
  display: inline-flex;
  min-height: 24px;
  align-items: center;
  padding: 0 8px;
  border-radius: 6px;
  background: var(--ink-600);
  color: var(--neutral-300);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
}

.nlayer__tag--ok {
  background: rgba(123, 242, 168, 0.1);
  color: var(--success);
}

.nlayer__steps-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.nlayer__steps-list li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  color: #ffffff;
  font-size: 11px;
  line-height: 15px;
}

.nlayer__steps-list li > span {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.nlayer__steps-list li :deep(svg) {
  color: var(--success);
}

.nlayer__steps-list em {
  color: var(--success);
  font-family: var(--font-mono);
  font-size: 10px;
  font-style: normal;
  font-weight: 500;
  line-height: 15px;
  letter-spacing: 0.06em;
}

.nlayer__steps-list .is-muted {
  color: var(--neutral-300);
}

.nlayer__steps-list .is-muted :deep(svg),
.nlayer__steps-list .is-muted em {
  color: var(--neutral-500);
}

@media (max-width: 1040px) {
  .nlayer__head {
    align-items: flex-start;
    flex-direction: column;
    gap: 24px;
  }

  .nlayer__grid {
    grid-template-columns: 1fr;
  }

  .nlayer__card {
    min-height: 0;
  }
}

@media (max-width: 760px) {
  .nlayer {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .nlayer__inner {
    gap: 40px;
  }

  .nlayer__card {
    padding: 24px;
    gap: 18px;
  }

  .nlayer__copy h3 {
    font-size: 21px;
    line-height: 27px;
  }
}
</style>
