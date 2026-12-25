<script setup lang="ts">
import {
  ArrowRight,
  Cloud,
  Database,
  Fingerprint,
  Route,
  ScrollText,
  Sparkles,
  Workflow
} from 'lucide-vue-next'
</script>

<template>
  <section id="platform" class="section section--white nplatform" aria-labelledby="nebula-platform-title">
    <div class="container nplatform__inner">
      <div class="nplatform__head" v-reveal>
        <div class="nplatform__heading">
          <p class="section-label">
            <span class="section-label__mark" aria-hidden="true" />
            INSIDE THE PLATFORM
          </p>
          <h2 id="nebula-platform-title" class="section-title nplatform__title">
            Built for the moment<br />
            <span class="dim">the alert fires.</span>
          </h2>
        </div>
        <p class="nplatform__intro">
          Every panel in Nebula answers one question: what should happen next? Nothing sits more
          than a click away from the evidence behind it.
        </p>
      </div>

      <div class="nplatform__row nplatform__row--a">
        <article class="nplatform__graph" v-reveal>
          <span class="nplatform__ring nplatform__ring--outer" aria-hidden="true" />
          <span class="nplatform__ring nplatform__ring--inner" aria-hidden="true" />
          <span class="nplatform__graph-glow" aria-hidden="true" />

          <div class="nplatform__graph-copy">
            <p class="nplatform__kicker">LIVING EXPOSURE GRAPH</p>
            <h3>Every asset, identity and path in one living graph.</h3>
            <p>
              See how a single stale key connects to production data. Context follows the path, not
              a ticket.
            </p>
          </div>

          <div class="nplatform__path">
            <span class="nplatform__pill">
              <Fingerprint :size="18" :stroke-width="1.8" aria-hidden="true" />
              Identity
            </span>
            <ArrowRight :size="16" :stroke-width="1.8" class="nplatform__arrow" aria-hidden="true" />
            <span class="nplatform__pill">
              <Cloud :size="18" :stroke-width="1.8" aria-hidden="true" />
              Cloud
            </span>
            <ArrowRight :size="16" :stroke-width="1.8" class="nplatform__arrow" aria-hidden="true" />
            <span class="nplatform__pill nplatform__pill--hot">
              <Database :size="18" :stroke-width="1.8" aria-hidden="true" />
              Production data
            </span>
            <span class="nplatform__path-spacer" />
            <span class="nplatform__risk">
              <span aria-hidden="true" />
              4 hops to critical
            </span>
          </div>
        </article>

        <article class="nplatform__evidence" v-reveal="80">
          <div class="nplatform__evidence-copy">
            <p class="nplatform__kicker nplatform__kicker--dark">AI TRIAGE</p>
            <h3>Evidence, not guesswork.</h3>
            <p>
              Each conclusion arrives with its reasoning, its owners and the exact signals that
              shaped it.
            </p>
          </div>

          <div class="nplatform__rationale">
            <div class="nplatform__rationale-head">
              <span>
                <Sparkles :size="14" :stroke-width="1.8" aria-hidden="true" />
                Why this is critical
              </span>
              <strong>9.2</strong>
            </div>
            <p class="nplatform__rationale-path">Admin role → public bucket → prod API</p>
            <div class="nplatform__tags">
              <span>3 signals</span>
              <span>2 owners</span>
            </div>
          </div>
        </article>
      </div>

      <div class="nplatform__row nplatform__row--b">
        <article class="nplatform__feature" v-reveal>
          <div class="nplatform__feature-top">
            <span class="nplatform__icon"><Route :size="22" :stroke-width="1.8" /></span>
            <div>
              <h3>Guided playbooks</h3>
              <p>
                Turn a finding into the right sequence of actions across EDR, IAM, ticketing and
                comms.
              </p>
            </div>
          </div>
          <div class="nplatform__feature-foot">
            <span>42 RESPONSE ACTIONS</span>
            <em>Reversible</em>
          </div>
        </article>

        <article class="nplatform__feature" v-reveal="70">
          <div class="nplatform__feature-top">
            <span class="nplatform__icon"><Workflow :size="22" :stroke-width="1.8" /></span>
            <div>
              <h3>Automation with a brake</h3>
              <p>
                Automate the repeatable and keep a human checkpoint wherever judgment matters.
              </p>
            </div>
          </div>
          <div class="nplatform__feature-foot">
            <span>NO-CODE + API</span>
            <em>Approval gates</em>
          </div>
        </article>

        <article class="nplatform__feature" v-reveal="140">
          <div class="nplatform__feature-top">
            <span class="nplatform__icon"><ScrollText :size="22" :stroke-width="1.8" /></span>
            <div>
              <h3>Audit every decision</h3>
              <p>
                Every link, rationale and action is written to an immutable trail built for
                post-incident review.
              </p>
            </div>
          </div>
          <div class="nplatform__feature-foot">
            <span>IMMUTABLE TRAIL</span>
            <em>SOC 2 ready</em>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.nplatform {
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--paper-50);
}

.nplatform__inner {
  display: flex;
  flex-direction: column;
  gap: 56px;
}

.nplatform__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 48px;
}

.nplatform__heading {
  display: flex;
  max-width: 680px;
  flex-direction: column;
  gap: 20px;
}

.nplatform__heading .section-label {
  padding-top: 0;
}

.nplatform__title {
  font-size: clamp(36px, 3.8vw, 48px);
  line-height: 1.12;
}

.nplatform__intro {
  max-width: 400px;
  color: var(--neutral-600);
  font-size: 15px;
  line-height: 23px;
}

.nplatform__row {
  display: grid;
  gap: 24px;
}

.nplatform__row--a {
  grid-template-columns: minmax(0, 804fr) minmax(0, 524fr);
}

.nplatform__row--b {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.nplatform__graph,
.nplatform__evidence,
.nplatform__feature {
  border-radius: var(--radius-2xl);
}

.nplatform__graph {
  position: relative;
  display: flex;
  min-height: 360px;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;
  padding: 32px;
  overflow: hidden;
  background: var(--ink-800);
  color: #ffffff;
}

.nplatform__ring {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}

.nplatform__ring--outer {
  top: -150px;
  right: -20px;
  width: 340px;
  height: 340px;
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.nplatform__ring--inner {
  top: -100px;
  right: 30px;
  width: 240px;
  height: 240px;
  border: 1px solid rgba(255, 90, 42, 0.16);
}

.nplatform__graph-glow {
  position: absolute;
  top: -40px;
  right: 60px;
  width: 260px;
  height: 260px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 90, 42, 0.18), transparent 68%);
  pointer-events: none;
}

.nplatform__graph-copy {
  position: relative;
  z-index: 1;
  display: flex;
  max-width: 540px;
  flex-direction: column;
  gap: 12px;
}

.nplatform__kicker {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.nplatform__kicker--dark {
  color: var(--accent-700);
}

.nplatform__graph h3 {
  color: #ffffff;
  font-size: clamp(24px, 2.2vw, 30px);
  font-weight: 500;
  letter-spacing: -0.033em;
  line-height: 1.2;
}

.nplatform__graph-copy p:last-child {
  max-width: 500px;
  color: #9c9c9c;
  font-size: 15px;
  line-height: 23px;
}

.nplatform__path {
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.nplatform__pill {
  display: inline-flex;
  height: 48px;
  align-items: center;
  gap: 8px;
  padding: 0 16px;
  border: 1px solid var(--line-dark);
  border-radius: 14px;
  background: var(--ink-700);
  color: #dedede;
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  white-space: nowrap;
}

.nplatform__pill :deep(svg) {
  color: var(--neutral-500);
}

.nplatform__pill--hot {
  border-color: rgba(255, 90, 42, 0.4);
  background: #24130d;
  color: #ffffff;
}

.nplatform__pill--hot :deep(svg) {
  color: var(--accent-500);
}

.nplatform__arrow {
  color: var(--neutral-600);
}

.nplatform__path-spacer {
  flex: 1;
}

.nplatform__risk {
  display: inline-flex;
  height: 36px;
  align-items: center;
  gap: 6px;
  padding: 0 12px;
  border: 1px solid rgba(255, 90, 42, 0.25);
  border-radius: 10px;
  background: rgba(255, 90, 42, 0.12);
  color: var(--accent-500);
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  white-space: nowrap;
}

.nplatform__risk > span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent-500);
}

.nplatform__evidence {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  min-height: 360px;
  padding: 32px;
  border: 1px solid var(--neutral-200);
  background: var(--paper-100);
}

.nplatform__evidence-copy {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.nplatform__evidence-copy h3 {
  color: var(--ink-900);
  font-size: 24px;
  font-weight: 500;
  letter-spacing: -0.033em;
  line-height: 30px;
}

.nplatform__evidence-copy p:last-child {
  color: var(--neutral-600);
  font-size: 15px;
  line-height: 23px;
}

.nplatform__rationale {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px;
  border: 1px solid var(--neutral-200);
  border-radius: 16px;
  background: var(--paper-50);
}

.nplatform__rationale-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.nplatform__rationale-head span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--ink-900);
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
}

.nplatform__rationale-head span :deep(svg) {
  color: var(--accent-700);
}

.nplatform__rationale-head strong {
  color: var(--accent-700);
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
}

.nplatform__rationale-path {
  color: #444444;
  font-size: 12px;
  line-height: 18px;
}

.nplatform__tags {
  display: flex;
  gap: 8px;
}

.nplatform__tags span {
  display: inline-flex;
  height: 24px;
  align-items: center;
  padding: 0 8px;
  border-radius: 6px;
  background: var(--paper-100);
  color: var(--neutral-600);
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
}

.nplatform__feature {
  display: flex;
  min-height: 280px;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;
  padding: 28px;
  border: 1px solid var(--neutral-200);
  background: var(--paper-100);
}

.nplatform__feature-top {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.nplatform__icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--neutral-200);
  border-radius: 12px;
  background: var(--paper-50);
  color: var(--accent-500);
}

.nplatform__feature h3 {
  color: var(--ink-900);
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 26px;
}

.nplatform__feature p {
  margin-top: 8px;
  color: var(--neutral-600);
  font-size: 15px;
  line-height: 23px;
}

.nplatform__feature-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.nplatform__feature-foot > span {
  color: var(--neutral-600);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.nplatform__feature-foot em {
  padding: 4px 8px;
  border: 1px solid var(--neutral-200);
  border-radius: 6px;
  background: var(--paper-50);
  color: var(--neutral-600);
  font-size: 11px;
  font-style: normal;
  font-weight: 500;
  line-height: 15px;
  white-space: nowrap;
}

@media (max-width: 1120px) {
  .nplatform__row--a {
    grid-template-columns: 1fr;
  }

  .nplatform__row--b {
    grid-template-columns: 1fr;
  }

  .nplatform__evidence,
  .nplatform__feature {
    min-height: 0;
 }
}

@media (max-width: 760px) {
  .nplatform {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .nplatform__inner {
    gap: 40px;
  }

  .nplatform__head {
    align-items: flex-start;
    flex-direction: column;
    gap: 24px;
  }

  .nplatform__graph,
  .nplatform__evidence {
    padding: 24px;
    border-radius: 24px;
  }

  .nplatform__graph {
    min-height: 0;
  }

  .nplatform__feature {
    min-height: 0;
    padding: 24px;
    border-radius: 24px;
  }

  .nplatform__path-spacer {
    display: none;
  }
}
</style>
