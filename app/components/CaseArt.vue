<script setup lang="ts">
defineProps<{
  variant: 'finance' | 'health' | 'cloud'
  meta: string
}>()
</script>

<template>
  <div class="case-art" :class="`case-art--${variant}`">
    <svg
      v-if="variant === 'finance'"
      class="case-art__svg"
      viewBox="0 0 432 368"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ca-fin-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#8A2B12" />
          <stop offset="0.56" stop-color="#2B0D08" />
          <stop offset="1" stop-color="#37110B" />
        </linearGradient>
        <radialGradient id="ca-fin-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#FFC08B" stop-opacity="0.8" />
          <stop offset="0.4" stop-color="#FF6A2A" stop-opacity="0.36" />
          <stop offset="1" stop-color="#FF6A2A" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="ca-fin-table" cx="50%" cy="46%" r="54%">
          <stop offset="0" stop-color="#2A0D08" stop-opacity="0" />
          <stop offset="0.56" stop-color="#2A0D08" stop-opacity="0.82" />
          <stop offset="1" stop-color="#5F2416" />
        </radialGradient>
      </defs>
      <rect width="432" height="368" fill="url(#ca-fin-bg)" />
      <circle cx="354" cy="46" r="188" fill="url(#ca-fin-glow)" />
      <ellipse cx="230" cy="242" rx="152" ry="140" fill="url(#ca-fin-table)" />
      <circle cx="230" cy="242" r="106" fill="none" stroke="#F6B38A" stroke-opacity="0.28" />
      <g fill="#170705">
        <circle cx="128" cy="207" r="16" />
        <circle cx="300" cy="195" r="16" />
        <circle cx="214" cy="134" r="16" />
      </g>
      <g transform="translate(212 216)" fill="#FFE4CE">
        <path d="M0 17 L18 4 L36 17 Z" />
        <rect x="4" y="20" width="4" height="17" />
        <rect x="12" y="20" width="4" height="17" />
        <rect x="20" y="20" width="4" height="17" />
        <rect x="28" y="20" width="4" height="17" />
        <rect x="0" y="39" width="36" height="3" rx="1" />
        <rect x="3" y="44" width="30" height="2" rx="1" />
      </g>
    </svg>

    <svg
      v-else-if="variant === 'health'"
      class="case-art__svg"
      viewBox="0 0 432 368"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ca-health-bg" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stop-color="#F2F0ED" />
          <stop offset="0.5" stop-color="#D8D5D1" />
          <stop offset="1" stop-color="#BCB7B1" />
        </linearGradient>
        <linearGradient id="ca-health-trail" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#FF5B2E" stop-opacity="0" />
          <stop offset="0.5" stop-color="#FF5B2E" stop-opacity="0.82" />
          <stop offset="1" stop-color="#FF5B2E" stop-opacity="0" />
        </linearGradient>
        <filter id="ca-health-blur" x="-30%" y="-80%" width="160%" height="260%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>
      <rect width="432" height="368" fill="url(#ca-health-bg)" />
      <ellipse cx="170" cy="250" rx="260" ry="20" fill="url(#ca-health-trail)" filter="url(#ca-health-blur)" />
      <ellipse cx="180" cy="286" rx="280" ry="12" fill="url(#ca-health-trail)" opacity="0.6" filter="url(#ca-health-blur)" />
      <path
        d="M56 300 C70 260 116 242 166 236 C208 198 284 194 332 230 C376 236 410 252 432 280 L432 302 L56 302 Z"
        fill="#2D2D30"
      />
      <path d="M188 238 C220 212 276 210 312 232 L300 240 Z" fill="#C9CDD3" opacity="0.55" />
      <circle cx="166" cy="302" r="20" fill="#141416" />
      <circle cx="358" cy="302" r="20" fill="#141416" />
      <circle cx="166" cy="302" r="8" fill="#3A3A3D" />
      <circle cx="358" cy="302" r="8" fill="#3A3A3D" />
    </svg>

    <svg
      v-else
      class="case-art__svg"
      viewBox="0 0 432 368"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ca-cloud-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#6D4CC0" />
          <stop offset="0.52" stop-color="#A866B9" />
          <stop offset="1" stop-color="#E58A9A" />
        </linearGradient>
        <radialGradient id="ca-cloud-haze" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#FFB4C8" stop-opacity="0.78" />
          <stop offset="1" stop-color="#FF8FB0" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="432" height="368" fill="url(#ca-cloud-bg)" />
      <ellipse cx="310" cy="42" rx="210" ry="130" fill="url(#ca-cloud-haze)" />
      <path d="M0 368 L72 284 L128 318 L214 196 L286 300 L338 250 L432 368 Z" fill="#3B2B6B" />
      <path
        d="M172 234 L214 196 L256 278 L230 264 L212 282 L194 260 L170 276 Z"
        fill="#FFD5DF"
        opacity="0.82"
      />
      <path d="M0 368 L58 316 L112 342 L184 288 L256 334 L324 300 L432 368 Z" fill="#2A1D55" />
      <ellipse
        cx="180"
        cy="332"
        rx="330"
        ry="110"
        fill="none"
        stroke="#FFC4D2"
        stroke-opacity="0.3"
      />
    </svg>

    <p class="case-art__meta">{{ meta }}</p>
    <span class="case-art__marker" aria-hidden="true" />
  </div>
</template>

<style scoped>
.case-art {
  position: relative;
  height: clamp(250px, 25.5vw, 368px);
  overflow: hidden;
  border-radius: var(--radius-lg);
}

.case-art__svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.case-art__meta {
  position: absolute;
  top: 20px;
  left: 20px;
  z-index: 1;
  color: #ffe4d1;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.04em;
  line-height: 16px;
}

.case-art--health .case-art__meta {
  color: #2f2f2f;
}

.case-art__marker {
  position: absolute;
  top: 22px;
  right: 20px;
  width: 18px;
  height: 2px;
  border-radius: 2px;
  background: #ffffff;
  opacity: 0.65;
}

.case-art--health .case-art__marker {
  background: #1a1a1a;
  opacity: 0.5;
}

@media (hover: hover) {
  .case-art__svg {
    transition: transform 0.7s var(--ease-out);
  }

  :global(article:hover) .case-art__svg {
    transform: scale(1.035);
  }
}
</style>
