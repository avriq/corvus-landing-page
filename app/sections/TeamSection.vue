<script setup lang="ts">
import { team } from '~/data/landing'
</script>

<template>
  <section id="team" class="section section--dark team" aria-labelledby="team-title">
    <div class="container team__inner">
      <div class="section-head section-head--narrow team__head" v-reveal>
        <p class="section-label">
          <span class="section-label__mark" aria-hidden="true" />
          OUR TEAM
        </p>
        <h2 id="team-title" class="section-title team__title">
          Our multidisciplinary team works at the intersection of cybersecurity,
          <span class="dim">infrastructure, risk management, and business continuity.</span>
        </h2>
      </div>

      <div class="team__grid">
        <TeamPortrait
          v-for="(member, index) in team"
          :key="member.name"
          :member="member"
          :index="index"
          v-reveal="index * 70"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.team {
  padding-top: 112px;
  padding-bottom: 112px;
}

.team__inner {
  display: flex;
  flex-direction: column;
  gap: 64px;
}

.team__title {
  font-size: clamp(30px, 3.35vw, 48px);
  line-height: 1.13;
  letter-spacing: -0.042em;
}

.team__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
}

@media (max-width: 980px) {
  .team {
    padding-top: 84px;
    padding-bottom: 84px;
  }

  .team__inner {
    gap: 48px;
  }

  .team__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px 20px;
  }
}

@media (max-width: 520px) {
  .team__grid {
    gap: 24px 14px;
  }
}

@media (max-width: 360px) {
  .team__grid {
    grid-template-columns: 1fr;
  }
}
</style>
