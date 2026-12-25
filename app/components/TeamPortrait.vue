<script setup lang="ts">
import type { TeamMember } from '~/data/landing'

defineProps<{
  member: TeamMember
  index: number
}>()
</script>

<template>
  <figure class="team-card">
    <div class="team-card__frame" :style="{ background: member.background }">
      <svg
        class="team-card__portrait"
        viewBox="0 0 326 330"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        :aria-label="`Editorial portrait illustration of ${member.name}`"
      >
        <ellipse v-if="member.longHair" cx="162" cy="150" rx="94" ry="106" :fill="member.hair" />
        <ellipse v-if="member.hood" cx="162" cy="258" rx="114" ry="102" :fill="member.coat" />

        <path
          d="M10 330 L10 320 C28 270 86 238 136 224 L174 224 C224 238 282 270 300 320 L300 330 Z"
          :fill="member.coat"
        />
        <path
          d="M10 330 C30 280 88 244 138 230 L158 256 L180 230 C224 244 276 278 296 330 Z"
          fill="#000000"
          opacity="0.22"
        />

        <template v-if="member.hood">
          <ellipse cx="162" cy="228" rx="78" ry="58" :fill="member.coat" />
          <ellipse cx="162" cy="238" rx="62" ry="46" fill="#000000" opacity="0.26" />
        </template>

        <rect x="143" y="178" width="38" height="58" rx="16" :fill="member.skin" />
        <rect x="143" y="178" width="38" height="26" rx="12" fill="#000000" opacity="0.18" />

        <ellipse cx="113" cy="102" rx="7" ry="14" :fill="member.skin" />
        <ellipse cx="211" cy="102" rx="7" ry="14" :fill="member.skin" />

        <ellipse cx="162" cy="120" rx="48" ry="68" :fill="member.skin" />
        <ellipse cx="162" cy="120" rx="48" ry="68" fill="#000000" opacity="0.18" />

        <template v-if="member.longHair">
          <ellipse cx="116" cy="120" rx="11" ry="58" :fill="member.hair" />
          <ellipse cx="208" cy="120" rx="11" ry="58" :fill="member.hair" />
        </template>

        <ellipse cx="162" cy="62" rx="50" ry="26" :fill="member.hair" />

        <template v-if="member.cap">
          <path
            d="M86 96 C112 80 186 82 224 100 L216 110 C178 98 132 100 108 108 Z"
            :fill="member.hair"
          />
        </template>

        <rect x="132" y="98" width="23" height="4" rx="2" :fill="member.hair" opacity="0.8" />
        <rect x="169" y="98" width="23" height="4" rx="2" :fill="member.hair" opacity="0.8" />
        <ellipse cx="143.5" cy="110.5" rx="7.5" ry="2.6" fill="#120C0A" opacity="0.86" />
        <ellipse cx="180.5" cy="110.5" rx="7.5" ry="2.6" fill="#120C0A" opacity="0.86" />
        <path
          d="M162 106 L168 130 C167 136 162 138 156 135 C154 132 155 129 157 126 Z"
          fill="#000000"
          opacity="0.24"
        />
        <ellipse cx="162" cy="152" rx="16" ry="2" fill="#1D0D0A" opacity="0.65" />
      </svg>

      <span class="team-card__initials" aria-hidden="true">{{ member.initials }}</span>
      <span class="team-card__index" aria-hidden="true">0{{ index + 1 }}</span>
    </div>
    <figcaption class="team-card__meta">
      <h3 class="team-card__name">{{ member.name }}</h3>
      <p class="team-card__role">{{ member.role }}</p>
    </figcaption>
  </figure>
</template>

<style scoped>
.team-card {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.team-card__frame {
  position: relative;
  aspect-ratio: 326 / 330;
  overflow: hidden;
  border-radius: 22px;
  transition:
    transform 0.4s var(--ease-out),
    box-shadow 0.4s var(--ease-out);
}

.team-card__portrait {
  width: 100%;
  height: 100%;
}

.team-card__initials {
  position: absolute;
  top: 16px;
  left: 16px;
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding-inline: 10px;
  border-radius: var(--radius-full);
  background: rgba(11, 11, 11, 0.5);
  color: #ffffff;
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.06em;
}

.team-card__index {
  position: absolute;
  top: 20px;
  right: 18px;
  color: #ffffff;
  font-family: var(--font-mono);
  font-size: 10px;
  opacity: 0.75;
}

.team-card__meta {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding-top: 18px;
}

.team-card__name {
  color: #ffffff;
  font-size: 19px;
  font-weight: 500;
  letter-spacing: -0.015em;
  line-height: 25px;
}

.team-card__role {
  color: #9b9b9b;
  font-size: 13px;
  line-height: 19px;
}

@media (hover: hover) {
  .team-card:hover .team-card__frame {
    transform: translateY(-4px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.28);
  }
}
</style>
