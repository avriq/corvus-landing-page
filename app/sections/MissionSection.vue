<script setup lang="ts">
import { useAudit } from '~/composables/useAudit'

const { openAudit } = useAudit()
</script>

<template>
  <section id="mission" class="section section--dark mission" aria-labelledby="mission-title">
    <div class="container mission__grid">
      <div class="mission__copy" v-reveal>
        <p class="section-label">
          <span class="section-label__mark" aria-hidden="true" />
          OUR MISSION
        </p>

        <h2 id="mission-title" class="section-title mission__title">
          We believe cybersecurity<br />
          should <span class="dim">empower<br />organizations, not<br />slow them down.</span>
        </h2>

        <p class="mission__lead">
          By combining security expertise with operational efficiency, we help organizations stay
          protected while maintaining business agility and innovation.
        </p>

        <SplitButton
          label="Schedule audit"
          tone="light"
          size="lg"
          icon="chevron"
          @click="openAudit()"
        />

        <div class="mission__author">
          <span class="mission__avatar" aria-hidden="true">JO</span>
          <span class="mission__author-meta">
            <span class="mission__author-name">Jan Oblak</span>
            <span class="mission__author-role">Chief Information Security Officer</span>
          </span>
        </div>
      </div>

      <figure class="mission__figure" v-reveal="100">
        <svg
          viewBox="0 0 760 680"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label="Editorial portrait illustration of Jan Oblak"
        >
          <defs>
            <linearGradient id="mi-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#F1F1F1" />
              <stop offset="0.55" stop-color="#DCDCDC" />
              <stop offset="1" stop-color="#C9C9C9" />
            </linearGradient>
            <radialGradient id="mi-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.92" />
              <stop offset="1" stop-color="#FFFFFF" stop-opacity="0" />
            </radialGradient>
            <linearGradient id="mi-hoodie" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#555555" />
              <stop offset="0.52" stop-color="#2C2C2C" />
              <stop offset="1" stop-color="#1A1A1A" />
            </linearGradient>
            <linearGradient id="mi-head" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#6B6B6B" />
              <stop offset="0.5" stop-color="#3E3E3E" />
              <stop offset="1" stop-color="#222222" />
            </linearGradient>
            <linearGradient id="mi-beard" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#1A1A1A" stop-opacity="0" />
              <stop offset="1" stop-color="#161616" stop-opacity="0.95" />
            </linearGradient>
            <linearGradient id="mi-cap" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#444444" />
              <stop offset="0.52" stop-color="#222222" />
              <stop offset="1" stop-color="#111111" />
            </linearGradient>
            <linearGradient id="mi-brim" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#2E2E2E" />
              <stop offset="1" stop-color="#0B0B0B" />
            </linearGradient>
            <linearGradient id="mi-neck" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#3A3A3A" />
              <stop offset="1" stop-color="#222222" />
            </linearGradient>
          </defs>

          <rect width="760" height="680" fill="url(#mi-bg)" />
          <ellipse cx="320" cy="120" rx="460" ry="380" fill="url(#mi-halo)" />

          <g transform="translate(62 428)">
            <path
              d="M0 270 C38 170 132 92 232 62 L270 34 L370 34 L408 62 C508 92 602 170 640 270 Z"
              fill="url(#mi-hoodie)"
            />
          </g>

          <rect x="336" y="388" width="96" height="92" rx="26" fill="url(#mi-neck)" />
          <ellipse cx="384" cy="304" rx="84" ry="118" fill="url(#mi-head)" />
          <ellipse cx="384" cy="352" rx="68" ry="58" fill="url(#mi-beard)" />
          <ellipse cx="300" cy="292" rx="11" ry="24" fill="#484848" />
          <ellipse cx="468" cy="292" rx="11" ry="24" fill="#333333" />

          <rect x="328" y="268" width="42" height="6" rx="3" fill="#181818" opacity="0.75" />
          <rect x="398" y="268" width="42" height="6" rx="3" fill="#141414" opacity="0.8" />
          <ellipse cx="349" cy="286" rx="11" ry="4" fill="#0D0D0D" opacity="0.7" />
          <ellipse cx="419" cy="286" rx="11" ry="4" fill="#0D0D0D" opacity="0.7" />
          <path
            d="M384 278 L396 322 C394 332 386 336 374 332 C368 328 368 322 372 316 Z"
            fill="#1B1B1B"
            opacity="0.38"
          />
          <ellipse cx="384" cy="364" rx="28" ry="2.5" fill="#0C0C0C" opacity="0.5" />

          <ellipse cx="385" cy="208" rx="99" ry="66" fill="url(#mi-cap)" />
          <path
            d="M252 250 C302 220 422 226 492 260 L476 276 C408 262 316 264 274 272 Z"
            fill="url(#mi-brim)"
          />
          <circle cx="385" cy="146" r="8" fill="#1B1B1B" />
        </svg>

        <figcaption class="mission__caption">
          <span class="mission__caption-dot" aria-hidden="true" />
          JAN OBLAK / CISO
        </figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.mission {
  padding-top: 104px;
  padding-bottom: 112px;
}

.mission__grid {
  display: grid;
  grid-template-columns: minmax(0, 560px) minmax(0, 1fr);
  align-items: center;
  gap: 48px;
}

.mission__copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 28px;
}

.mission__title {
  font-size: clamp(34px, 3.35vw, 48px);
  line-height: 1.125;
  letter-spacing: -0.042em;
}

.mission__lead {
  max-width: 460px;
  color: #c5c5c5;
  font-size: 17px;
  line-height: 26px;
}

.mission__author {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-top: 12px;
}

.mission__avatar {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  flex: none;
  border-radius: 50%;
  background:
    radial-gradient(circle at 32% 24%, rgba(255, 255, 255, 0.9), transparent 48%),
    linear-gradient(145deg, #d5d5d5 0%, #767676 62%, #2e2e2e 100%);
  color: #ffffff;
  font-size: 12px;
  font-weight: 600;
}

.mission__author-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.mission__author-name {
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
}

.mission__author-role {
  color: #9a9a9a;
  font-size: 12px;
  line-height: 16px;
}

.mission__figure {
  position: relative;
  height: 680px;
  margin: 0;
  overflow: hidden;
  border-radius: 26px;
  background: #dcdcdc;
}

.mission__figure svg {
  width: 100%;
  height: 100%;
}

.mission__caption {
  position: absolute;
  left: 28px;
  bottom: 28px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 32px;
  padding-inline: 12px;
  border-radius: var(--radius-full);
  background: rgba(15, 15, 15, 0.62);
  backdrop-filter: blur(8px);
  color: #ffffff;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.055em;
  line-height: 16px;
}

.mission__caption-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent-500);
}

@media (max-width: 1024px) {
  .mission__grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .mission__figure {
    height: 560px;
  }
}

@media (max-width: 760px) {
  .mission {
    padding-top: 80px;
    padding-bottom: 84px;
  }

  .mission__title {
    font-size: 34px;
  }

  .mission__lead {
    font-size: 16px;
    line-height: 24px;
  }

  .mission__figure {
    height: 460px;
    border-radius: 22px;
  }

  .mission__caption {
    left: 16px;
    bottom: 16px;
  }
}

@media (max-width: 420px) {
  .mission__title {
    font-size: 31px;
  }
}
</style>
