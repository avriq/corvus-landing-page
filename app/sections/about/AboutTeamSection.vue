<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { aboutPeople } from '~/data/about'
</script>

<template>
  <section id="team" class="section about-team" aria-labelledby="about-team-title">
    <div class="container about-team__inner">
      <div class="about-team__head" v-reveal>
        <div class="about-team__heading">
          <p class="section-label about-team__eyebrow">
            <span class="section-label__mark" aria-hidden="true" />
            LEADERSHIP &amp; PRACTICE LEADS
          </p>
          <h2 id="about-team-title" class="section-title about-team__title">
            Senior people on the work.<br />
            <span class="dim">Not just on the pitch.</span>
          </h2>
        </div>
        <p class="about-team__intro">
          The people who scope, test and respond are the people you meet. No handoff to a junior
          bench after the sale.
        </p>
      </div>

      <div class="about-team__grid">
        <article
          v-for="(person, index) in aboutPeople"
          :key="person.name"
          class="about-team__card"
          v-reveal="index * 60"
        >
          <div class="about-team__visual" :class="`about-team__visual--${person.theme}`">
            <span class="about-team__ring about-team__ring--a" aria-hidden="true" />
            <span class="about-team__ring about-team__ring--b" aria-hidden="true" />
            <div class="about-team__visual-top">
              <span>{{ person.index }}</span>
              <span>{{ person.tag }}</span>
            </div>
            <p class="about-team__initials" aria-hidden="true">{{ person.initials }}</p>
          </div>
          <div class="about-team__body">
            <h3>{{ person.name }}</h3>
            <p>{{ person.role }}</p>
          </div>
        </article>
      </div>

      <div class="about-team__note" v-reveal>
        <p>Plus 44 practitioners across offensive security, SOC, advisory and compliance.</p>
        <a href="mailto:careers@corvus.security?subject=Open%20roles">
          See open roles
          <ArrowUpRight :size="15" :stroke-width="2" aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-team {
  padding-top: 112px;
  padding-bottom: 112px;
  background: var(--paper-100);
}

.about-team__inner {
  display: flex;
  flex-direction: column;
  gap: 56px;
}

.about-team__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 48px;
}

.about-team__heading {
  display: flex;
  max-width: 680px;
  flex-direction: column;
  gap: 20px;
}

.about-team__eyebrow {
  padding-top: 0;
}

.about-team__title {
  font-size: clamp(36px, 3.8vw, 48px);
  line-height: 1.12;
}

.about-team__intro {
  max-width: 400px;
  color: var(--neutral-600);
  font-size: 15px;
  line-height: 23px;
}

.about-team__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
}

.about-team__card {
  display: flex;
  min-height: 300px;
  flex-direction: column;
  overflow: hidden;
  border-radius: var(--radius-xl);
  background: var(--paper-50);
}

.about-team__visual {
  --person-ink: rgba(17, 17, 17, 0.25);
  --person-soft: #3f2e1f;
  position: relative;
  display: flex;
  height: 190px;
  flex: none;
  flex-direction: column;
  justify-content: space-between;
  padding: 20px;
  overflow: hidden;
  color: var(--person-soft);
  background: linear-gradient(155deg, #eadcc9 0%, #b79d82 100%);
}

.about-team__visual--stone {
  --person-soft: #3c3228;
  background: linear-gradient(155deg, #e1dacb 0%, #a69b88 100%);
}

.about-team__visual--mist {
  --person-ink: rgba(17, 17, 17, 0.22);
  --person-soft: #2e2e2e;
  background: linear-gradient(155deg, #f1f1f0 0%, #a9a9a6 100%);
}

.about-team__visual--indigo {
  --person-ink: rgba(255, 255, 255, 0.2);
  --person-soft: #dce6ff;
  background: linear-gradient(155deg, #3f5d96 0%, #253b68 100%);
}

.about-team__ring {
  position: absolute;
  border: 1px solid rgba(255, 255, 255, 0.28);
  border-radius: 50%;
  pointer-events: none;
}

.about-team__ring--a {
  top: -80px;
  right: 20px;
  width: 200px;
  height: 200px;
}

.about-team__ring--b {
  top: 60px;
  right: 110px;
  width: 130px;
  height: 130px;
  opacity: 0.7;
}

.about-team__visual-top {
  position: relative;
  z-index: 1;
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

.about-team__visual-top span:last-child {
  font-size: 10px;
  line-height: 14px;
}

.about-team__initials {
  position: relative;
  z-index: 1;
  color: var(--person-ink);
  font-size: 84px;
  font-weight: 600;
  letter-spacing: -0.048em;
  line-height: 0.98;
}

.about-team__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  padding: 20px 24px;
}

.about-team__body h3 {
  color: var(--ink-900);
  font-size: 18px;
  font-weight: 500;
  letter-spacing: -0.016em;
  line-height: 24px;
}

.about-team__body p {
  color: var(--neutral-600);
  font-size: 13px;
  line-height: 20px;
}

.about-team__note {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.about-team__note p {
  color: var(--neutral-600);
  font-size: 14px;
  line-height: 21px;
}

.about-team__note a {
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

.about-team__note a svg {
  color: var(--accent-500);
  transition: transform 0.24s var(--ease-out);
}

@media (hover: hover) {
  .about-team__note a:hover {
    color: var(--accent-600);
  }

  .about-team__note a:hover svg {
    transform: translate(2px, -2px);
  }
}

@media (max-width: 1080px) {
  .about-team__head {
    align-items: flex-start;
    flex-direction: column;
    gap: 24px;
  }

  .about-team__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 760px) {
  .about-team {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .about-team__inner {
    gap: 40px;
  }

  .about-team__grid {
    grid-template-columns: 1fr;
  }

  .about-team__note {
    align-items: flex-start;
    flex-direction: column;
    gap: 8px;
  }
}
</style>
