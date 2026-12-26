<template>
  <section class="section about-belief" aria-labelledby="about-belief-title">
    <div class="container about-belief__grid">
      <div class="about-belief__heading" v-reveal>
        <p class="section-label about-belief__eyebrow">
          <span class="section-label__mark" aria-hidden="true" />
          OUR BELIEF
        </p>
        <h2 id="about-belief-title" class="section-title about-belief__title">
          Security should<br />
          <span class="dim">empower, not slow.</span>
        </h2>
      </div>

      <div class="about-belief__body" v-reveal="80">
        <p class="about-belief__lead">
          We started Corvus because security work was becoming a pile of dashboards instead of a
          clear decision.
        </p>
        <p>
          The teams we admired had the same challenge: too much signal, too little shared context,
          and too many handoffs between the people who see a risk and the people who can fix it.
        </p>
        <p>
          So we built a different kind of partner. Senior practitioners who stay close to the
          work, backed by Nebula — one layer that connects exposure, triage and response with
          evidence behind every move.
        </p>
        <figure class="about-belief__note">
          <span aria-hidden="true" />
          <div>
            <blockquote>
              “Our measure of good security is simple: the business moves faster because the team
              can see clearly.”
            </blockquote>
            <figcaption>— The Corvus founding team</figcaption>
          </div>
        </figure>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-belief {
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--paper-100);
}

.about-belief__grid {
  display: grid;
  grid-template-columns: 380px minmax(0, 1fr);
  gap: 64px;
  align-items: start;
}

.about-belief__heading {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.about-belief__eyebrow {
  padding-top: 0;
}

.about-belief__title {
  font-size: clamp(32px, 3.2vw, 40px);
  line-height: 1.15;
}

.about-belief__body {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.about-belief__lead {
  color: var(--ink-900);
  font-size: 24px;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 34px;
}

.about-belief__body > p:not(.about-belief__lead) {
  color: var(--neutral-600);
  font-size: 15px;
  line-height: 24px;
}

.about-belief__note {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  margin: 0;
  padding: 24px;
  border: 1px solid var(--neutral-200);
  border-radius: 18px;
  background: var(--paper-50);
}

.about-belief__note > span {
  width: 3px;
  min-height: 62px;
  flex: none;
  align-self: stretch;
  background: var(--accent-500);
}

.about-belief__note div {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.about-belief__note blockquote {
  color: var(--ink-900);
  font-size: 17px;
  font-weight: 500;
  letter-spacing: -0.01em;
  line-height: 26px;
}

.about-belief__note figcaption {
  color: var(--neutral-600);
  font-size: 12px;
  line-height: 18px;
}

@media (max-width: 980px) {
  .about-belief__grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .about-belief__heading {
    max-width: 600px;
  }
}

@media (max-width: 760px) {
  .about-belief {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .about-belief__lead {
    font-size: 21px;
    line-height: 30px;
  }

  .about-belief__note {
    padding: 20px;
  }
}
</style>
