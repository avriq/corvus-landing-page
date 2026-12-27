<script setup lang="ts">
import { ArrowDown, ArrowUpRight, ChevronRight, Mail } from 'lucide-vue-next'
import { jobOpenings } from '~/data/careers'
</script>

<template>
  <section class="careers-hero" aria-labelledby="careers-hero-title">
    <span class="careers-hero__glow" aria-hidden="true" />
    <span class="careers-hero__ring" aria-hidden="true" />

    <div class="container careers-hero__inner">
      <div class="careers-hero__top">
        <nav class="careers-hero__breadcrumb" aria-label="Breadcrumb">
          <NuxtLink to="/">HOME</NuxtLink>
          <ChevronRight :size="12" :stroke-width="1.8" aria-hidden="true" />
          <span class="is-current" aria-current="page">CAREERS</span>
        </nav>
        <p class="careers-hero__mark">
          <span aria-hidden="true" />
          HUMANS / FIELD TEAM
        </p>
      </div>

      <div class="careers-hero__content">
        <div class="careers-hero__copy" v-reveal>
          <h1 id="careers-hero-title" class="careers-hero__title">
            <span>Senior people.</span>
            <span class="dim">Real problems.</span>
          </h1>
          <p class="careers-hero__deck">
            Corvus is a small, independent team of practitioners. We hire people who like the
            hard question, own the outcome and make the team around them better.
          </p>

          <div class="careers-hero__actions">
            <SplitButton
              label="See open roles"
              tone="light"
              size="lg"
              icon="chevron"
              href="#open-roles"
            />
            <a class="careers-hero__link" href="#how-we-hire">
              How we hire
              <ArrowDown :size="16" :stroke-width="1.8" aria-hidden="true" />
            </a>
          </div>

          <div class="careers-hero__proof">
            <span class="careers-hero__chip">
              <span aria-hidden="true" />
              Remote-first · 6 countries
            </span>
            <span>We hire for judgement, not just tooling.</span>
          </div>
        </div>

        <aside class="careers-hero__panel" aria-label="Open roles" v-reveal="80">
          <div class="careers-hero__panel-head">
            <span>OPEN ROLES / 0{{ jobOpenings.length }}</span>
            <span>UPDATED DEC 2026</span>
          </div>

          <div class="careers-hero__role-list">
            <a
              v-for="job in jobOpenings"
              :key="job.id"
              class="careers-hero__role"
              :href="job.applyHref"
            >
              <span class="careers-hero__role-main">
                <span class="careers-hero__role-index">{{ job.index }}</span>
                <span class="careers-hero__role-copy">
                  <strong>{{ job.title }}</strong>
                  <span>{{ job.meta }}</span>
                </span>
              </span>
              <ArrowUpRight :size="16" :stroke-width="1.8" aria-hidden="true" />
            </a>
          </div>

          <p class="careers-hero__panel-note">
            <Mail :size="15" :stroke-width="1.8" aria-hidden="true" />
            <span>
              Don’t see your role? Write to
              <a href="mailto:careers@corvus.security">careers@corvus.security</a>.
            </span>
          </p>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.careers-hero {
  position: relative;
  overflow: hidden;
  padding-top: 136px;
  padding-bottom: 88px;
  background: var(--ink-950);
  color: #ffffff;
}

.careers-hero__glow {
  position: absolute;
  top: -300px;
  right: -120px;
  width: 820px;
  height: 820px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 90, 42, 0.13), transparent 68%);
  pointer-events: none;
}

.careers-hero__ring {
  position: absolute;
  top: -80px;
  right: 20px;
  width: 560px;
  height: 560px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 50%;
  pointer-events: none;
}

.careers-hero__inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.careers-hero__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px 24px;
}

.careers-hero__breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.careers-hero__breadcrumb a {
  color: var(--neutral-500);
  transition: color 0.2s ease;
}

.careers-hero__breadcrumb svg {
  color: #5a5a5a;
}

.careers-hero__breadcrumb .is-current {
  color: var(--accent-500);
}

.careers-hero__mark {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.careers-hero__mark > span {
  width: 6px;
  height: 6px;
  background: var(--accent-500);
}

.careers-hero__content {
  display: flex;
  align-items: center;
  gap: 48px;
}

.careers-hero__copy {
  display: flex;
  width: 780px;
  flex: none;
  flex-direction: column;
  gap: 24px;
}

.careers-hero__title {
  margin: 0;
  color: #ffffff;
  font-size: clamp(44px, 4.45vw, 64px);
  font-weight: 500;
  letter-spacing: -0.041em;
  line-height: 1.047;
}

.careers-hero__title span {
  display: block;
}

.careers-hero__title .dim {
  color: #9c9c9c;
}

.careers-hero__deck {
  max-width: 620px;
  margin: 0;
  color: var(--neutral-300);
  font-size: 19px;
  line-height: 30px;
}

.careers-hero__actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px 22px;
  padding-top: 6px;
}

.careers-hero__link {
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

.careers-hero__link svg {
  color: var(--accent-500);
  transition: transform 0.24s var(--ease-out);
}

.careers-hero__proof {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  padding-top: 4px;
  color: var(--neutral-500);
  font-size: 12px;
  line-height: 18px;
}

.careers-hero__chip {
  display: inline-flex;
  height: 32px;
  align-items: center;
  gap: 8px;
  padding: 0 12px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.06);
  color: #ffffff;
  font-weight: 500;
  line-height: 16px;
}

.careers-hero__chip > span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--success);
}

.careers-hero__panel {
  display: flex;
  width: 524px;
  flex: none;
  flex-direction: column;
  gap: 20px;
  padding: 28px;
  border: 1px solid var(--line-dark);
  border-radius: var(--radius-2xl);
  background: var(--ink-800);
}

.careers-hero__panel-head {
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

.careers-hero__panel-head span:first-child {
  color: var(--accent-500);
}

.careers-hero__panel-head span:last-child {
  color: var(--neutral-500);
  font-size: 10px;
  line-height: 14px;
}

.careers-hero__role-list {
  display: flex;
  flex-direction: column;
}

.careers-hero__role {
  display: flex;
  min-height: 72px;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  border-bottom: 1px solid var(--line-dark);
  color: #ffffff;
  text-decoration: none;
}

.careers-hero__role-main {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 14px;
}

.careers-hero__role-index {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.05em;
}

.careers-hero__role-copy {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 3px;
}

.careers-hero__role-copy strong {
  color: #ffffff;
  font-size: 16px;
  font-weight: 500;
  letter-spacing: -0.015em;
  line-height: 21px;
}

.careers-hero__role-copy span {
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  letter-spacing: 0.05em;
}

.careers-hero__role > svg {
  flex: none;
  color: var(--accent-500);
  transition: transform 0.24s var(--ease-out);
}

.careers-hero__panel-note {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin: 0;
  color: var(--neutral-500);
  font-size: 12px;
  line-height: 19px;
}

.careers-hero__panel-note > svg {
  flex: none;
  margin-top: 2px;
}

.careers-hero__panel-note a {
  color: #d6d6d6;
  text-decoration: underline;
  text-underline-offset: 3px;
}

@media (hover: hover) {
  .careers-hero__breadcrumb a:hover,
  .careers-hero__link:hover {
    color: #ffffff;
  }

  .careers-hero__link:hover svg {
    transform: translateY(2px);
  }

  .careers-hero__role:hover .careers-hero__role-copy strong {
    color: var(--accent-soft-text);
  }

  .careers-hero__role:hover > svg {
    transform: translate(2px, -2px);
  }
}

@media (max-width: 1180px) {
  .careers-hero {
    padding-top: 128px;
    padding-bottom: 72px;
  }

  .careers-hero__content {
    align-items: stretch;
    flex-direction: column;
    gap: 44px;
  }

  .careers-hero__copy {
    width: auto;
    max-width: 780px;
  }

  .careers-hero__panel {
    width: 100%;
    max-width: 620px;
  }
}

@media (max-width: 760px) {
  .careers-hero {
    padding-top: 112px;
    padding-bottom: 56px;
  }

  .careers-hero__top {
    align-items: flex-start;
    flex-direction: column;
    gap: 12px;
  }

  .careers-hero__title {
    font-size: 42px;
  }

  .careers-hero__deck {
    font-size: 17px;
    line-height: 27px;
  }

  .careers-hero__panel {
    padding: 22px;
  }

  .careers-hero__role {
    min-height: 66px;
  }
}
</style>
