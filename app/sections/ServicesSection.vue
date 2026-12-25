<script setup lang="ts">
import { Activity, Eye, Sparkles } from 'lucide-vue-next'
import { services } from '~/data/landing'
</script>

<template>
  <section id="services" class="section section--dark services" aria-labelledby="services-title">
    <div class="container services__inner">
      <div class="services__intro">
        <p class="section-label section-label--soft">
          <span class="section-label__mark" aria-hidden="true" />
          SERVICES
        </p>

        <div class="services__copy" v-reveal>
          <h2 id="services-title" class="section-title services__title">
            Enterprise protection<br />
            <span class="dim">built for modern threats.</span>
          </h2>
          <p class="services__lede">
            Our cybersecurity specialists combine advanced tooling, threat intelligence, and
            strategic expertise to defend critical infrastructure and sensitive digital assets.
          </p>
          <SplitButton label="Work with us" tone="light" size="md" icon="chevron" href="/schedule-audit" />
        </div>

        <div class="services__bento">
          <div
            v-for="(service, index) in services"
            :key="service.index"
            class="services__bento-card"
            :class="`bento__card--${index + 1}`"
            v-reveal="index * 70"
          >
            <ServiceCard
              :index="service.index"
              :slug="service.slug"
              :title="service.title"
              :description="service.description"
            />
          </div>
        </div>
      </div>

      <section id="nebula" class="nebula" aria-labelledby="nebula-title">
        <div class="nebula__intro" v-reveal>
          <p class="section-label section-label--soft nebula__label">
            <span class="section-label__mark" aria-hidden="true" />
            EXPERIENCE CORVUS™
          </p>
          <p class="nebula__summary">
            Defending organizations through proactive security architecture, continuous monitoring,
            and intelligent threat response.
          </p>
          <span class="nebula__spacer" aria-hidden="true" />
          <SplitButton
            label="Experience Nebula"
            tone="outline"
            size="md"
            icon="diagonal"
            href="#nebula"
          />
        </div>

        <div class="nebula__banner" v-reveal>
          <div class="nebula__smoke" aria-hidden="true">
            <span class="smoke smoke--far" />
            <span class="smoke smoke--pillar" />
            <span class="smoke smoke--drift" />
            <span class="smoke smoke--cap" />
          </div>
          <div class="nebula__vignette" aria-hidden="true" />

          <div class="nebula__content">
            <div class="nebula__top">
              <p class="nebula__chip">
                <span class="nebula__chip-dot" aria-hidden="true" />
                CORVUS PRODUCT / 01
              </p>
              <h3 id="nebula-title" class="sr-only">Nebula by Corvus</h3>
              <p class="nebula__wordmark" aria-hidden="true">Nebula®</p>
              <p class="nebula__positioning">
                Unified exposure visibility, AI-assisted triage, and guided response in one operating
                layer.
              </p>
            </div>

            <div class="nebula__bottom">
              <ul class="nebula__facts" aria-label="Nebula capabilities">
                <li><Eye :size="15" :stroke-width="1.8" aria-hidden="true" /> Live attack-surface map</li>
                <li><Sparkles :size="15" :stroke-width="1.8" aria-hidden="true" /> AI triage copilot</li>
                <li><Activity :size="15" :stroke-width="1.8" aria-hidden="true" /> One-click containment</li>
              </ul>
              <SplitButton
                label="Explore Nebula"
                tone="light"
                size="lg"
                icon="diagonal"
                href="#nebula"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  </section>
</template>

<style scoped>
.services {
  padding-top: 104px;
  padding-bottom: 104px;
}

.services__inner {
  display: flex;
  flex-direction: column;
  gap: 88px;
}

.services__intro {
  display: grid;
  grid-template-columns: 200px minmax(0, 500px) minmax(0, 1fr);
  gap: 28px;
  align-items: start;
}

.services__copy {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.services__title {
  font-size: clamp(34px, 3.75vw, 54px);
}

.services__lede {
  max-width: 450px;
  color: #b6b6b6;
  font-size: 16px;
  line-height: 25px;
}

.services__bento {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.services__bento-card {
  display: flex;
}

.services__bento-card > * {
  width: 100%;
}

.bento__card--1 {
  grid-column: 2;
  grid-row: 1;
}

.bento__card--2 {
  grid-column: 1;
  grid-row: 2;
}

.bento__card--3 {
  grid-column: 2;
  grid-row: 2;
}

.nebula {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.nebula__intro {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 24px 32px;
}

.nebula__label {
  width: 200px;
  flex: none;
  padding-top: 0;
}

.nebula__summary {
  max-width: 480px;
  color: #c3c3c3;
  font-size: 16px;
  line-height: 25px;
}

.nebula__spacer {
  flex: 1;
}

.nebula__banner {
  position: relative;
  min-height: 580px;
  overflow: hidden;
  border-radius: 26px;
  background:
    radial-gradient(480px 380px at 22% 30%, rgba(160, 160, 160, 0.55), transparent 70%),
    radial-gradient(500px 500px at 68% 58%, rgba(90, 90, 90, 0.45), transparent 74%),
    linear-gradient(120deg, #3a3a3a 0%, #262626 38%, #4a4a4a 60%, #1b1b1b 100%);
  color: #ffffff;
}

.nebula__smoke {
  position: absolute;
  inset: -8%;
  filter: blur(34px);
  pointer-events: none;
}

.smoke {
  position: absolute;
  border-radius: 50%;
}

.smoke--far {
  top: -20%;
  left: 36%;
  width: 48%;
  height: 142%;
  background: radial-gradient(
    closest-side,
    rgba(15, 15, 15, 0.86),
    rgba(25, 25, 25, 0.38) 55%,
    transparent 78%
  );
}

.smoke--pillar {
  top: 4%;
  left: 47%;
  width: 26%;
  height: 134%;
  background: linear-gradient(
    to bottom,
    rgba(11, 11, 11, 0.86) 0%,
    rgba(22, 22, 22, 0.9) 50%,
    rgba(30, 30, 30, 0.62) 100%
  );
  transform: rotate(4deg);
}

.smoke--drift {
  top: 50%;
  left: 31%;
  width: 40%;
  height: 66%;
  background: radial-gradient(
    closest-side,
    rgba(9, 9, 9, 0.82),
    rgba(20, 20, 20, 0.42) 62%,
    transparent 82%
  );
}

.smoke--cap {
  top: -7%;
  left: 52%;
  width: 20%;
  height: 40%;
  background: radial-gradient(
    closest-side,
    rgba(12, 12, 12, 0.9),
    rgba(32, 32, 32, 0.34) 55%,
    transparent 76%
  );
}

.nebula__vignette {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(0, 0, 0, 0.45), transparent 52%, rgba(0, 0, 0, 0.32));
}

.nebula__content {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 40px;
  min-height: 580px;
  padding: 44px 48px;
}

.nebula__chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 28px;
  width: fit-content;
  padding-inline: 12px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.06em;
  line-height: 16px;
}

.nebula__chip-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent-500);
}

.nebula__wordmark {
  margin-top: 38px;
  font-size: clamp(64px, 11.4vw, 168px);
  font-weight: 500;
  letter-spacing: -0.05em;
  line-height: 0.98;
}

.nebula__positioning {
  max-width: 520px;
  margin-top: 16px;
  color: #e9e9e9;
  font-size: 20px;
  letter-spacing: -0.015em;
  line-height: 29px;
}

.nebula__bottom {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 24px;
  margin-top: auto;
}

.nebula__facts {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px 24px;
}

.nebula__facts li {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #ffffff;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
}

@media (max-width: 1180px) {
  .services__intro {
    grid-template-columns: 200px minmax(0, 1fr);
  }

  .services__bento {
    grid-column: 1 / -1;
  }

  .bento__card--1,
  .bento__card--2,
  .bento__card--3 {
    grid-column: auto;
    grid-row: auto;
  }
}

@media (max-width: 900px) {
  .services {
    padding-top: 80px;
    padding-bottom: 80px;
  }

  .services__inner {
    gap: 64px;
  }

  .services__intro {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}

@media (max-width: 720px) {
  .services__bento {
    grid-template-columns: 1fr;
  }

  .nebula__label {
    width: auto;
  }

  .nebula__summary {
    font-size: 15px;
    line-height: 23px;
  }

  .nebula__spacer {
    display: none;
  }

  .nebula__banner {
    min-height: 0;
    border-radius: 22px;
  }

  .nebula__content {
    min-height: 0;
    padding: 28px 24px;
    gap: 44px;
  }

  .nebula__wordmark {
    margin-top: 34px;
    font-size: clamp(56px, 17vw, 104px);
  }

  .nebula__positioning {
    font-size: 16px;
    line-height: 24px;
  }

  .nebula__bottom {
    align-items: flex-start;
    flex-direction: column;
  }

  .nebula__facts {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
}
</style>
