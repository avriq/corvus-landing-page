<script setup lang="ts">
import {
  CircleCheck,
  LayoutDashboard,
  Orbit,
  Radar,
  Route,
  Settings2,
  ShieldCheck,
  Sparkles,
  TriangleAlert
} from 'lucide-vue-next'

const kpis = [
  { label: 'MONITORED ASSETS', value: '3.2M', delta: '+12% this week', warn: false },
  { label: 'OPEN EXPOSURES', value: '1,284', delta: '−18% after triage', warn: false },
  { label: 'MEDIAN TRIAGE', value: '3m 12s', delta: '−64% vs manual', warn: true }
]

const actions = [
  { label: 'Rotate exposed key', done: true },
  { label: 'Isolate prod API', done: true },
  { label: 'Notify service owner', done: false }
]
</script>

<template>
  <div class="console" aria-hidden="true">
    <div class="console__window">
      <div class="console__top">
        <div class="console__brand">
          <span class="console__dots">
            <span class="console__dot" />
            <span class="console__dot" />
            <span class="console__dot" />
          </span>
          <span class="console__divider" />
          <span class="console__brand-mark" />
          <span>NEBULA</span>
        </div>
        <div class="console__workspace">
          <span>ACME SECURITY / PROD</span>
          <span class="console__avatar">AK</span>
        </div>
      </div>

      <div class="console__body">
        <div class="console__rail">
          <span class="console__rail-mark"><Orbit :size="17" :stroke-width="1.8" /></span>
          <span class="console__rail-item is-active">
            <LayoutDashboard :size="17" :stroke-width="1.8" />
          </span>
          <Radar :size="17" :stroke-width="1.8" />
          <TriangleAlert :size="17" :stroke-width="1.8" />
          <Route :size="17" :stroke-width="1.8" />
          <span class="console__rail-spacer" />
          <Settings2 :size="17" :stroke-width="1.8" />
        </div>

        <div class="console__main">
          <div class="console__heading">
            <div>
              <p class="console__title">Exposure overview</p>
              <p class="console__subtitle">Live posture across cloud, identity and endpoint</p>
            </div>
            <span class="console__live">
              <span class="console__live-dot" />
              Live telemetry
            </span>
          </div>

          <div class="console__kpis">
            <div v-for="kpi in kpis" :key="kpi.label" class="console__kpi">
              <span class="console__kpi-label">{{ kpi.label }}</span>
              <span class="console__kpi-value">{{ kpi.value }}</span>
              <span class="console__kpi-delta" :class="{ 'is-warn': kpi.warn }">
                {{ kpi.delta }}
              </span>
            </div>
          </div>

          <div class="console__grid">
            <div class="console__map">
              <div class="console__map-head">
                <span class="console__map-title">Exposure map</span>
                <span class="console__map-entities">42,118 ENTITIES</span>
              </div>
              <div class="console__map-canvas">
                <svg viewBox="0 0 380 270" preserveAspectRatio="xMidYMid meet">
                  <circle cx="144" cy="124" r="106" fill="none" stroke="#2a2a2a" stroke-width="1.4" />
                  <circle cx="144" cy="124" r="58" fill="none" stroke="#3a3a3a" stroke-width="1.4" />
                  <circle cx="144" cy="124" r="26" fill="none" stroke="#ff5a2a" stroke-width="1.2" opacity="0.5" />
                  <circle cx="144" cy="124" r="14" fill="url(#map-core)" />
                  <circle cx="144" cy="124" r="4" fill="#ffffff" />

                  <path
                    d="M144 124 L88 56 M144 124 L286 66 M144 124 L308 176 M144 124 L116 214 M144 124 L232 226"
                    fill="none"
                    stroke="#3a3a3a"
                    stroke-width="1.4"
                  />

                  <circle cx="88" cy="56" r="6" fill="#141414" stroke="#ff5a2a" stroke-width="1.5" />
                  <circle cx="286" cy="66" r="6" fill="#141414" stroke="#ffffff" stroke-width="1.5" />
                  <circle cx="308" cy="176" r="6" fill="#141414" stroke="#7bf2a8" stroke-width="1.5" />
                  <circle cx="116" cy="214" r="6" fill="#141414" stroke="#ffffff" stroke-width="1.5" />
                  <circle cx="231" cy="225" r="5" fill="#141414" stroke="#8e8e8e" stroke-width="1.5" />

                  <g font-family="Inter, sans-serif" font-size="10" font-weight="500" fill="#dedede" text-anchor="middle">
                    <rect x="26" y="18" width="76" height="22" rx="6" fill="#1c1c1c" stroke="#2c2c2c" />
                    <text x="64" y="33">Admin role</text>
                    <rect x="236" y="24" width="94" height="22" rx="6" fill="#1c1c1c" stroke="#2c2c2c" />
                    <text x="283" y="39">Public bucket</text>
                    <rect x="266" y="190" width="66" height="22" rx="6" fill="#1c1c1c" stroke="#2c2c2c" />
                    <text x="299" y="205">Prod API</text>
                    <rect x="32" y="228" width="66" height="22" rx="6" fill="#1c1c1c" stroke="#2c2c2c" />
                    <text x="65" y="243">Stale key</text>
                  </g>
                  <g>
                    <rect x="238" y="228" width="122" height="22" rx="6" fill="#ff5a2a" fill-opacity="0.12" />
                    <text x="246" y="243" font-family="Inter, sans-serif" font-size="10" font-weight="500" fill="#ff5a2a">
                      4 hops to critical
                    </text>
                  </g>

                  <defs>
                    <radialGradient id="map-core" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stop-color="#ff8a4c" />
                      <stop offset="55%" stop-color="#ff5a2a" stop-opacity="0.55" />
                      <stop offset="100%" stop-color="#ff5a2a" stop-opacity="0" />
                    </radialGradient>
                  </defs>
                </svg>
              </div>
            </div>

            <div class="console__ai">
              <div class="console__ai-head">
                <span class="console__ai-mark">
                  <Sparkles :size="14" :stroke-width="1.8" />
                  AI TRIAGE
                </span>
                <span class="console__ai-score">9.2</span>
              </div>

              <p class="console__ai-title">Privilege escalation path</p>
              <p class="console__ai-body">
                An admin role can reach production data through a public bucket.
              </p>

              <ul class="console__evidence">
                <li><span />Admin role → Public bucket</li>
                <li><span />Public bucket → Prod API</li>
              </ul>

              <div class="console__rule" />
              <p class="console__ai-label">NEXT BEST ACTION</p>

              <ul class="console__actions">
                <li v-for="action in actions" :key="action.label" :class="{ 'is-muted': !action.done }">
                  <CircleCheck :size="14" :stroke-width="1.8" />
                  <span>{{ action.label }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="console__toast">
      <span class="console__toast-icon"><ShieldCheck :size="17" :stroke-width="1.8" /></span>
      <span>
        <strong>Playbook ready</strong>
        <small>Contain in one click</small>
      </span>
    </div>
  </div>
</template>

<style scoped>
.console {
  position: relative;
  width: 100%;
  max-width: 730px;
  padding-top: 24px;
  padding-bottom: 20px;
  color: #ffffff;
}

.console__window {
  display: flex;
  flex-direction: column;
  height: 560px;
  overflow: hidden;
  border: 1px solid var(--line-dark);
  border-radius: var(--radius-xl);
  background: #0e0e0e;
  box-shadow: 0 30px 90px rgba(0, 0, 0, 0.7);
}

.console__top {
  display: flex;
  height: 48px;
  flex: none;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  background: var(--ink-800);
}

.console__brand,
.console__workspace {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 15px;
  letter-spacing: 0.07em;
}

.console__brand {
  color: #dedede;
}

.console__workspace {
  color: var(--neutral-500);
}

.console__dots {
  display: flex;
  align-items: center;
  gap: 5px;
}

.console__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #3a3a3a;
}

.console__dot:last-child {
  background: #2a2a2a;
}

.console__divider {
  width: 1px;
  height: 16px;
  background: var(--line-dark);
}

.console__brand-mark {
  width: 8px;
  height: 8px;
  background: var(--accent-500);
}

.console__avatar {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--ink-500);
  color: #ffffff;
  font-family: var(--font-sans);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0;
}

.console__body {
  display: flex;
  flex: 1;
  min-height: 0;
}

.console__rail {
  display: flex;
  width: 50px;
  flex: none;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 14px 0;
  background: #0b0b0b;
  color: var(--neutral-500);
}

.console__rail-mark,
.console__rail-item {
  display: grid;
  place-items: center;
}

.console__rail-mark {
  width: 28px;
  height: 28px;
  border-radius: 9px;
  background: var(--accent-500);
  color: #ffffff;
}

.console__rail-item.is-active {
  width: 32px;
  height: 32px;
  border-radius: 9px;
  background: var(--ink-600);
  color: #ffffff;
}

.console__rail-spacer {
  flex: 1;
}

.console__main {
  display: flex;
  flex: 1;
  min-width: 0;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
}

.console__heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.console__title {
  font-size: 15px;
  font-weight: 500;
  line-height: 20px;
}

.console__subtitle {
  margin-top: 2px;
  color: var(--neutral-500);
  font-size: 11px;
  line-height: 15px;
}

.console__live {
  display: inline-flex;
  height: 26px;
  flex: none;
  align-items: center;
  gap: 6px;
  padding: 0 10px;
  border: 1px solid rgba(123, 242, 168, 0.25);
  border-radius: var(--radius-full);
  background: rgba(123, 242, 168, 0.12);
  color: var(--success);
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  white-space: nowrap;
}

.console__live-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--success);
}

.console__kpis {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.console__kpi {
  display: flex;
  height: 92px;
  flex-direction: column;
  justify-content: space-between;
  padding: 12px;
  border: 1px solid #242424;
  border-radius: 12px;
  background: var(--ink-800);
}

.console__kpi-label {
  overflow: hidden;
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 15px;
  letter-spacing: 0.07em;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.console__kpi-value {
  color: #ffffff;
  font-size: 24px;
  font-weight: 500;
  line-height: 28px;
  letter-spacing: -0.03em;
}

.console__kpi-delta {
  color: var(--success);
  font-size: 11px;
  line-height: 14px;
  white-space: nowrap;
}

.console__kpi-delta.is-warn {
  color: var(--accent-500);
}

.console__grid {
  display: grid;
  flex: 1;
  min-height: 0;
  grid-template-columns: minmax(0, 1fr) 232px;
  gap: 10px;
}

.console__map {
  display: flex;
  min-width: 0;
  min-height: 0;
  flex-direction: column;
  gap: 10px;
  padding: 14px;
  overflow: hidden;
  border: 1px solid #242424;
  border-radius: 16px;
  background: var(--ink-800);
}

.console__map-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.console__map-title {
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
}

.console__map-entities {
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 15px;
  letter-spacing: 0.07em;
  white-space: nowrap;
}

.console__map-canvas {
  display: flex;
  flex: 1;
  min-height: 0;
}

.console__map-canvas svg {
  display: block;
  width: 100%;
  height: 100%;
}

.console__ai {
  display: flex;
  min-height: 0;
  flex-direction: column;
  gap: 9px;
  padding: 14px;
  overflow: hidden;
  border: 1px solid rgba(255, 90, 42, 0.3);
  border-radius: 16px;
  background: #17110e;
}

.console__ai-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 15px;
  letter-spacing: 0.07em;
}

.console__ai-mark {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--accent-500);
}

.console__ai-score {
  color: var(--accent-500);
  font-family: var(--font-sans);
  font-size: 11px;
  letter-spacing: 0;
}

.console__ai-title {
  font-size: 15px;
  font-weight: 500;
  line-height: 20px;
}

.console__ai-body {
  color: var(--neutral-300);
  font-size: 11px;
  line-height: 16px;
}

.console__evidence {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.console__evidence li,
.console__actions li {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #dedede;
  font-size: 11px;
  line-height: 15px;
}

.console__evidence li span {
  width: 4px;
  height: 4px;
  flex: none;
  border-radius: 50%;
  background: var(--accent-500);
}

.console__rule {
  width: 100%;
  height: 1px;
  background: var(--line-dark);
}

.console__ai-label {
  color: var(--accent-500);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 15px;
  letter-spacing: 0.07em;
}

.console__actions {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.console__actions li {
  gap: 8px;
  color: #ffffff;
}

.console__actions li :deep(svg) {
  color: var(--success);
}

.console__actions li.is-muted {
  color: var(--neutral-300);
}

.console__actions li.is-muted :deep(svg) {
  color: var(--neutral-500);
}

.console__toast {
  position: absolute;
  right: 0;
  bottom: 14px;
  display: flex;
  width: 234px;
  height: 62px;
  align-items: center;
  gap: 10px;
  padding: 0 14px;
  border: 1px solid #3a3a3a;
  border-radius: 16px;
  background: var(--ink-600);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.65);
}

.console__toast-icon {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  flex: none;
  border-radius: 10px;
  background: var(--accent-500);
  color: #ffffff;
}

.console__toast strong {
  display: block;
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
}

.console__toast small {
  display: block;
  margin-top: 2px;
  color: #9c9c9c;
  font-size: 11px;
  line-height: 15px;
}

@media (max-width: 1180px) {
  .console {
    margin-inline: auto;
  }
}

@media (max-width: 760px) {
  .console {
    max-width: 620px;
    padding-top: 0;
    padding-bottom: 0;
  }

  .console__window {
    height: auto;
    min-height: 460px;
  }

  .console__rail,
  .console__ai,
  .console__toast {
    display: none;
  }

  .console__grid {
    grid-template-columns: 1fr;
    min-height: 270px;
  }

  .console__map {
    min-height: 270px;
  }
}

@media (max-width: 520px) {
  .console__window {
    min-height: 0;
  }

  .console__workspace > span:first-child {
    display: none;
  }

  .console__kpis {
    grid-template-columns: 1fr;
  }

  .console__kpi {
    height: 76px;
  }

  .console__header {
    align-items: flex-start;
  }
}
</style>
