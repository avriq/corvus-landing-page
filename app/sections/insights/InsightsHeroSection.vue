<template>
  <section class="insights-hero" aria-labelledby="insights-hero-title">
    <span class="insights-hero__glow" aria-hidden="true" />
    <span class="insights-hero__ring" aria-hidden="true" />
    <span class="insights-hero__grid" aria-hidden="true" />

    <div class="container insights-hero__inner">
      <div class="insights-hero__copy" v-reveal>
        <p class="insights-hero__eyebrow">
          <span aria-hidden="true" />
          INSIGHTS / FIELD NOTES
        </p>
        <h1 id="insights-hero-title" class="insights-hero__title">
          Clear thinking for<br />
          <span>louder threats.</span>
        </h1>
        <p class="insights-hero__body">
          Field notes, explainers and practical guides from the people who defend, test and run
          security operations.
        </p>
        <div class="insights-hero__note">
          <span class="insights-hero__chip">
            <span aria-hidden="true" />
            Issue 04 · December 2026
          </span>
          <span>Written by practitioners, not a content team</span>
        </div>
      </div>

      <div class="insights-hero__form" v-reveal="80">
        <InsightsBriefForm />
      </div>
    </div>
  </section>
</template>

<style scoped>
.insights-hero {
  position: relative;
  overflow: hidden;
  padding-top: 168px;
  padding-bottom: 80px;
  background: var(--ink-950);
  color: #ffffff;
}

.insights-hero__glow {
  position: absolute;
  top: -220px;
  right: 40px;
  width: 760px;
  height: 760px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 90, 42, 0.13), transparent 68%);
  pointer-events: none;
}

.insights-hero__ring {
  position: absolute;
  top: 40px;
  right: 120px;
  width: 540px;
  height: 540px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 50%;
  pointer-events: none;
}

.insights-hero__grid {
  position: absolute;
  top: 0;
  right: 22%;
  bottom: 0;
  width: 1px;
  background: rgba(255, 255, 255, 0.05);
  pointer-events: none;
}

.insights-hero__inner {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 64px;
}

.insights-hero__copy {
  display: flex;
  max-width: 780px;
  flex: 1;
  flex-direction: column;
  gap: 24px;
}

.insights-hero__eyebrow {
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

.insights-hero__eyebrow > span {
  width: 8px;
  height: 8px;
  flex: none;
  border-radius: 2px;
  background: var(--accent-500);
}

.insights-hero__title {
  color: #ffffff;
  font-size: clamp(44px, 4.3vw, 62px);
  font-weight: 500;
  letter-spacing: -0.043em;
  line-height: 1.08;
}

.insights-hero__title span {
  color: #9c9c9c;
}

.insights-hero__body {
  max-width: 560px;
  color: var(--neutral-300);
  font-size: 17px;
  line-height: 26px;
}

.insights-hero__note {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 14px;
}

.insights-hero__chip {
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

.insights-hero__chip > span {
  width: 6px;
  height: 6px;
  border-radius: 2px;
  background: var(--accent-500);
}

.insights-hero__note > span:last-child {
  color: var(--neutral-500);
  font-size: 12px;
  line-height: 18px;
}

.insights-hero__form {
  display: flex;
  justify-content: flex-end;
}

@media (max-width: 1120px) {
  .insights-hero {
    padding-top: 150px;
    padding-bottom: 68px;
  }

  .insights-hero__inner {
    align-items: stretch;
    flex-direction: column;
    gap: 40px;
  }

  .insights-hero__copy {
    max-width: 720px;
  }

  .insights-hero__form {
    justify-content: flex-start;
  }
}

@media (max-width: 760px) {
  .insights-hero {
    padding-top: 128px;
    padding-bottom: 56px;
  }

  .insights-hero__title {
    font-size: 40px;
  }

  .insights-hero__body {
    font-size: 16px;
    line-height: 24px;
  }
}
</style>
