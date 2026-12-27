<script setup lang="ts">
import { Fingerprint, Layers, LockKeyhole, Radar } from 'lucide-vue-next'
import { processSteps, type ProcessStep } from '~/data/landing'

const icons = {
  fingerprint: Fingerprint,
  layers: Layers,
  lock: LockKeyhole,
  radar: Radar
} as const satisfies Record<ProcessStep['icon'], unknown>
</script>

<template>
  <section id="process" class="section section--light process" aria-labelledby="process-title">
    <div class="container process__inner">
      <div class="section-head process__head" v-reveal>
        <p class="section-label">
          <span class="section-label__mark" aria-hidden="true" />
          OUR PROCESS
        </p>
        <h2 id="process-title" class="section-title">
          Proven results for every project,
          <span class="dim">with a focus on achieving perfect continuous protection.</span>
        </h2>
      </div>

      <div class="process__body">
        <div class="process__brand" v-reveal>
          <div class="brand-tile" aria-hidden="true">
            <span class="brand-tile__petal brand-tile__petal--a" />
            <span class="brand-tile__petal brand-tile__petal--b" />
            <span class="brand-tile__petal brand-tile__petal--c" />
            <span class="brand-tile__title">Corvus™</span>
          </div>
          <p class="process__note">
            A clear four-stage engagement model, built for measurable risk reduction from week one.
          </p>
        </div>

        <ol class="process__steps">
          <li
            v-for="(step, index) in processSteps"
            :key="step.index"
            class="step"
            v-reveal="index * 60"
          >
            <div class="step__row">
              <span class="step__icon" aria-hidden="true">
                <component :is="icons[step.icon]" :size="30" :stroke-width="1.6" />
              </span>
              <div class="step__copy">
                <h3 class="step__title">{{ step.title }}</h3>
                <p class="step__desc">{{ step.description }}</p>
              </div>
              <span class="step__index" aria-hidden="true">{{ step.index }}</span>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<style scoped>
.process {
  padding-top: 112px;
  padding-bottom: 112px;
}

.process__inner {
  display: flex;
  flex-direction: column;
  gap: 64px;
}

.process__head {
  grid-template-columns: 300px minmax(0, 1fr);
}

.process__body {
  display: grid;
  grid-template-columns: 300px minmax(0, 1fr);
  gap: 40px;
  align-items: start;
}

.process__brand {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.brand-tile {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 208px;
  height: 112px;
  overflow: hidden;
  border-radius: 22px;
  background:
    radial-gradient(120% 140% at 82% 18%, rgba(176, 82, 48, 0.75), transparent 62%),
    linear-gradient(135deg, #5a3930 0%, #171d1d 48%, #2d2520 100%);
}

.brand-tile__petal {
  position: absolute;
  border-radius: 50%;
  filter: blur(1px);
}

.brand-tile__petal--a {
  top: 14px;
  left: 86px;
  width: 84px;
  height: 40px;
  background: #ff8b55;
  opacity: 0.7;
  transform: rotate(-28deg);
}

.brand-tile__petal--b {
  top: 50px;
  left: 118px;
  width: 84px;
  height: 40px;
  background: #ffc092;
  opacity: 0.58;
  transform: rotate(32deg);
}

.brand-tile__petal--c {
  top: 58px;
  left: 52px;
  width: 78px;
  height: 34px;
  background: #b94b2a;
  opacity: 0.75;
  transform: rotate(24deg);
}

.brand-tile__title {
  position: relative;
  z-index: 1;
  color: #ffffff;
  font-size: 15px;
  font-weight: 500;
  letter-spacing: -0.01em;
}

.process__note {
  max-width: 250px;
  color: #6b6b6b;
  font-size: 14px;
  line-height: 21px;
}

.process__steps {
  display: flex;
  flex-direction: column;
}

.step {
  border-bottom: 1px solid var(--neutral-200);
}

.step__row {
  display: grid;
  grid-template-columns: 72px minmax(0, 1fr) auto;
  align-items: center;
  gap: 24px;
  padding-block: 24px;
}

.step__icon {
  display: grid;
  place-items: center;
  width: 72px;
  height: 72px;
  border: 1px solid #e2e2e2;
  border-radius: 20px;
  background: #f1f1f1;
  color: #8c8c8c;
  transition:
    border-color 0.3s ease,
    color 0.3s ease,
    background-color 0.3s ease;
}

.step__copy {
  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
}

.step__title {
  color: var(--ink-900);
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 26px;
}

.step__desc {
  color: #6e6e6e;
  font-size: 15px;
  line-height: 23px;
}

.step__index {
  color: #666666;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
}

@media (hover: hover) {
  .step:hover .step__icon {
    border-color: #ffd0c0;
    background: var(--accent-soft);
    color: var(--accent-700);
  }
}

@media (max-width: 900px) {
  .process {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .process__inner {
    gap: 48px;
  }

  .process__head {
    grid-template-columns: 1fr;
  }

  .process__body {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .process__brand {
    flex-direction: row;
    align-items: center;
    gap: 20px;
  }

  .brand-tile {
    flex: none;
  }

  .process__note {
    max-width: 320px;
  }
}

@media (max-width: 560px) {
  .process__brand {
    align-items: flex-start;
    flex-direction: column;
    gap: 14px;
  }

  .brand-tile {
    width: 188px;
    height: 100px;
  }

  .step__row {
    grid-template-columns: 56px minmax(0, 1fr);
    gap: 16px;
    padding-block: 20px;
  }

  .step__icon {
    width: 56px;
    height: 56px;
    border-radius: 17px;
  }

  .step__index {
    display: none;
  }

  .step__title {
    font-size: 18px;
    line-height: 24px;
  }

  .step__desc {
    font-size: 14px;
    line-height: 22px;
  }
}
</style>
