<script setup lang="ts">
import { Layers, Orbit } from 'lucide-vue-next'
import { stats } from '~/data/landing'
</script>

<template>
  <section id="about" class="section section--light about" aria-labelledby="about-title">
    <div class="container about__inner">
      <div class="section-head about__head" v-reveal>
        <p class="section-label">
          <span class="section-label__mark" aria-hidden="true" />
          ABOUT US
        </p>
        <h2 id="about-title" class="section-title">
          Helping organizations detect vulnerabilities, prevent breaches,
          <span class="dim">and maintain compliance in increasingly complex digital environments.</span>
        </h2>
      </div>

      <div class="about__proof">
        <figure class="about__quote" v-reveal>
          <blockquote>
            “Their team reduced our attack surface significantly while improving our security
            posture across every department.”
          </blockquote>
          <figcaption class="about__author">
            <span class="about__avatar" aria-hidden="true">JO</span>
            <span class="about__author-meta">
              <span class="about__author-name">Jan Oblak</span>
              <span class="about__author-role">Chief Information Security Officer</span>
            </span>
          </figcaption>
        </figure>

        <div class="about__stats">
          <StatCard
            v-for="(stat, index) in stats"
            :key="stat.value"
            :value="stat.value"
            :description="stat.description"
            v-reveal="index * 70"
          />
        </div>
      </div>

      <div class="about__clients">
        <p class="about__incidents" v-reveal>
          4,200+ security incidents prevented annually across global organizations.
        </p>

        <ul class="about__logos" aria-label="Organizations we work with" v-reveal="80">
          <li class="logo-tile">
            <span class="logo-lockup">
              <span class="logo-dot" aria-hidden="true" />
              <span class="logo-stocktwits">stocktwits</span>
            </span>
            <span class="sr-only">Stocktwits</span>
          </li>
          <li class="logo-tile">
            <span class="logo-lockup" aria-hidden="true">
              <Orbit :size="22" :stroke-width="1.8" />
              <span class="logo-perplexity">perplexity</span>
            </span>
            <span class="sr-only">Perplexity</span>
          </li>
          <li class="logo-tile">
            <span class="logo-lockup" aria-hidden="true">
              <Layers :size="22" :stroke-width="1.8" />
              <span class="logo-forx">Forx Studio</span>
            </span>
            <span class="sr-only">Forx Studio</span>
          </li>
          <li class="logo-tile">
            <span class="logo-lockup" aria-hidden="true">
              <span class="logo-ap3">AP3</span>
              <span class="logo-ap3-copy">
                <span>TREDJE</span>
                <span>AP-FONDEN</span>
              </span>
            </span>
            <span class="sr-only">AP3 Tredje AP-Fonden</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about__inner {
  display: flex;
  flex-direction: column;
  gap: 72px;
}

.about__head {
  grid-template-columns: 300px minmax(0, 1fr);
}

.about__proof {
  display: grid;
  grid-template-columns: 320px minmax(0, 1fr);
  gap: 28px;
  align-items: stretch;
}

.about__quote {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 32px;
  min-height: 260px;
  padding-top: 10px;
  margin: 0;
}

.about__quote blockquote {
  color: #171717;
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1.42;
}

.about__author {
  display: flex;
  align-items: center;
  gap: 12px;
}

.about__avatar {
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  flex: none;
  border-radius: 16px;
  background:
    radial-gradient(circle at 32% 24%, rgba(255, 255, 255, 0.85), transparent 50%),
    linear-gradient(145deg, #696969 0%, #242424 54%, #0d0d0d 100%);
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
}

.about__author-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.about__author-name {
  color: #151515;
  font-size: 14px;
  font-weight: 600;
  line-height: 18px;
}

.about__author-role {
  color: #6f6f6f;
  font-size: 12px;
  line-height: 16px;
}

.about__stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.about__clients {
  display: grid;
  grid-template-columns: 320px minmax(0, 1fr);
  gap: 28px;
  align-items: center;
}

.about__incidents {
  color: #1a1a1a;
  font-size: 20px;
  letter-spacing: -0.015em;
  line-height: 28px;
}

.about__logos {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.logo-tile {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 164px;
  padding: 16px;
  border-radius: 24px;
  background: var(--paper-50);
  color: #161616;
}

.logo-lockup {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  white-space: nowrap;
}

.logo-dot {
  width: 18px;
  height: 18px;
  flex: none;
  border-radius: 50%;
  background: #111111;
}

.logo-stocktwits {
  font-size: 18px;
  font-style: italic;
  font-weight: 700;
  letter-spacing: -0.045em;
}

.logo-perplexity {
  font-size: 19px;
  font-weight: 500;
  letter-spacing: -0.035em;
}

.logo-forx {
  font-size: 19px;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.logo-ap3 {
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.035em;
  color: #343434;
}

.logo-ap3-copy {
  display: flex;
  flex-direction: column;
  gap: 1px;
  color: #5f5f5f;
  font-size: 7px;
  font-weight: 600;
  letter-spacing: 0.04em;
  line-height: 8px;
}

@media (hover: hover) {
  .logo-tile {
    transition:
      transform 0.3s var(--ease-out),
      box-shadow 0.3s var(--ease-out);
  }

  .logo-tile:hover {
    box-shadow: 0 12px 32px rgba(17, 17, 17, 0.06);
    transform: translateY(-2px);
  }
}

@media (max-width: 1024px) {
  .about__proof,
  .about__clients {
    grid-template-columns: 1fr;
  }

  .about__quote {
    max-width: 540px;
    min-height: 0;
  }
}

@media (max-width: 760px) {
  .about__inner {
    gap: 48px;
  }

  .about__head {
    grid-template-columns: 1fr;
  }

  .about__stats {
    grid-template-columns: 1fr;
  }

  .about__logos {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .logo-tile {
    min-height: 124px;
    border-radius: 20px;
  }

  .about__incidents {
    font-size: 18px;
    line-height: 26px;
  }
}

@media (max-width: 400px) {
  .logo-stocktwits,
  .logo-perplexity,
  .logo-forx {
    font-size: 16px;
  }

  .logo-ap3 {
    font-size: 19px;
  }
}
</style>
