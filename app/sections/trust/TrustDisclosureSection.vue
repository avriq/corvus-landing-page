<script setup lang="ts">
import { ArrowUpRight, ShieldCheck } from 'lucide-vue-next'
import { trustDisclosureSteps } from '~/data/trust'
</script>

<template>
  <section id="disclosure" class="section trust-disclosure" aria-labelledby="trust-disclosure-title">
    <div class="container trust-disclosure__grid">
      <div class="trust-disclosure__copy" v-reveal>
        <p class="section-label trust-disclosure__eyebrow">
          <span class="section-label__mark" aria-hidden="true" />
          RESPONSIBLE DISCLOSURE
        </p>
        <h2 id="trust-disclosure-title" class="section-title trust-disclosure__title">
          Found something?<br />
          <span class="dim">Tell us safely.</span>
        </h2>
        <p class="trust-disclosure__body">
          We welcome good-faith research. If you believe you’ve found a security issue in Corvus
          or Nebula, report it privately and give us a chance to fix it before public disclosure.
        </p>
        <div class="trust-disclosure__actions">
          <SplitButton
            label="Open disclosure form"
            tone="dark"
            size="lg"
            icon="chevron"
            href="mailto:security@corvus.security?subject=Responsible%20disclosure"
          />
          <NuxtLink class="trust-disclosure__link" to="/privacy#disclosure">
            Read disclosure policy
            <ArrowUpRight :size="15" :stroke-width="2" aria-hidden="true" />
          </NuxtLink>
        </div>
      </div>

      <aside class="trust-disclosure__card" aria-label="Safe harbor and response timeline" v-reveal="80">
        <div class="trust-disclosure__card-head">
          <span class="trust-disclosure__icon">
            <ShieldCheck :size="22" :stroke-width="1.8" aria-hidden="true" />
          </span>
          <div>
            <h3>Safe harbor &amp; what to expect.</h3>
            <p>Good-faith research under this policy won’t be pursued.</p>
          </div>
        </div>

        <div class="trust-disclosure__rule" aria-hidden="true" />

        <ol class="trust-disclosure__steps">
          <li v-for="step in trustDisclosureSteps" :key="step.index">
            <span class="trust-disclosure__step-index">{{ step.index }}</span>
            <div>
              <h4>{{ step.title }}</h4>
              <p>{{ step.body }}</p>
            </div>
            <span class="trust-disclosure__step-tag">{{ step.tag }}</span>
          </li>
        </ol>

        <div class="trust-disclosure__rule" aria-hidden="true" />

        <div class="trust-disclosure__card-foot">
          <p>Scope: Corvus website, Nebula platform and public APIs.</p>
          <span class="trust-disclosure__pill">
            <span aria-hidden="true" />
            SAFE HARBOR
          </span>
        </div>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.trust-disclosure {
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--paper-100);
}

.trust-disclosure__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 520px;
  gap: 64px;
  align-items: center;
}

.trust-disclosure__copy {
  display: flex;
  max-width: 760px;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
}

.trust-disclosure__eyebrow {
  padding-top: 0;
}

.trust-disclosure__title {
  font-size: clamp(36px, 3.8vw, 48px);
  line-height: 1.12;
}

.trust-disclosure__body {
  max-width: 560px;
  color: var(--neutral-600);
  font-size: 15px;
  line-height: 23px;
}

.trust-disclosure__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
}

.trust-disclosure__link {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  gap: 6px;
  color: var(--accent-700);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  transition: color 0.2s ease;
}

.trust-disclosure__link svg {
  color: var(--accent-500);
  transition: transform 0.24s var(--ease-out);
}

.trust-disclosure__card {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 28px;
  border: 1px solid var(--neutral-200);
  border-radius: var(--radius-2xl);
  background: var(--paper-50);
}

.trust-disclosure__card-head {
  display: flex;
  align-items: center;
  gap: 14px;
}

.trust-disclosure__icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  flex: none;
  border-radius: 12px;
  background: rgba(123, 242, 168, 0.24);
  color: #146c43;
}

.trust-disclosure__card-head h3 {
  color: var(--ink-900);
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 26px;
}

.trust-disclosure__card-head p {
  margin-top: 4px;
  color: var(--neutral-600);
  font-size: 12px;
  line-height: 18px;
}

.trust-disclosure__rule {
  height: 1px;
  background: var(--neutral-100);
}

.trust-disclosure__steps {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin: 0;
}

.trust-disclosure__steps li {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.trust-disclosure__step-index {
  flex: none;
  color: var(--accent-700);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.trust-disclosure__steps li > div {
  display: flex;
  flex: 1;
  min-width: 0;
  flex-direction: column;
  gap: 4px;
}

.trust-disclosure__steps h4 {
  color: var(--ink-900);
  font-size: 16px;
  font-weight: 500;
  letter-spacing: -0.012em;
  line-height: 22px;
}

.trust-disclosure__steps p {
  color: var(--neutral-600);
  font-size: 13px;
  line-height: 20px;
}

.trust-disclosure__step-tag {
  flex: none;
  color: var(--neutral-600);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  letter-spacing: 0.06em;
  text-align: right;
  white-space: nowrap;
}

.trust-disclosure__card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.trust-disclosure__card-foot > p {
  color: var(--neutral-600);
  font-size: 12px;
  line-height: 18px;
}

.trust-disclosure__pill {
  display: inline-flex;
  min-height: 28px;
  flex: none;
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
}

.trust-disclosure__pill > span {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #1a9b61;
}

@media (hover: hover) {
  .trust-disclosure__link:hover {
    color: var(--accent-600);
  }

  .trust-disclosure__link:hover svg {
    transform: translate(2px, -2px);
  }
}

@media (max-width: 1080px) {
  .trust-disclosure__grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .trust-disclosure__copy {
    max-width: 680px;
  }

  .trust-disclosure__card {
    max-width: 620px;
  }
}

@media (max-width: 760px) {
  .trust-disclosure {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .trust-disclosure__card {
    padding: 22px;
    border-radius: 24px;
  }

  .trust-disclosure__steps li {
    flex-wrap: wrap;
    gap: 8px 14px;
  }

  .trust-disclosure__steps li > div {
    flex-basis: calc(100% - 44px);
  }

  .trust-disclosure__step-tag {
    margin-left: 34px;
  }

  .trust-disclosure__card-foot {
    align-items: flex-start;
    flex-direction: column;
    gap: 10px;
  }
}
</style>
