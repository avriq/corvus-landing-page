<script setup lang="ts">
defineProps<{
  variant: 'house' | 'vortex' | 'flower'
  tag: string
}>()
</script>

<template>
  <div class="insight-art" :class="`insight-art--${variant}`">
    <svg
      v-if="variant === 'house'"
      class="insight-art__svg"
      viewBox="0 0 432 304"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ia-house-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#6C9694" />
          <stop offset="0.5" stop-color="#A9A99B" />
          <stop offset="1" stop-color="#E3B27E" />
        </linearGradient>
        <radialGradient id="ia-house-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#FFD7B3" stop-opacity="0.85" />
          <stop offset="1" stop-color="#FFB27A" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="ia-house-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#2D575B" />
          <stop offset="1" stop-color="#14363A" />
        </linearGradient>
      </defs>
      <rect width="432" height="304" fill="url(#ia-house-bg)" />
      <circle cx="42" cy="142" r="118" fill="url(#ia-house-sun)" />
      <rect y="194" width="432" height="110" fill="url(#ia-house-sea)" />
      <ellipse cx="84" cy="204" rx="170" ry="34" fill="#244245" />
      <g transform="translate(146 92)">
        <rect x="-14" y="-6" width="228" height="8" rx="2" fill="#ABB7B4" />
        <rect width="198" height="92" rx="3" fill="#D8DEDA" />
        <rect x="14" y="14" width="164" height="48" fill="#17373A" />
        <rect x="18" y="48" width="92" height="30" fill="#E3B173" />
        <rect x="64" y="14" width="3" height="64" fill="#D8DEDA" />
        <rect x="112" y="14" width="3" height="48" fill="#D8DEDA" />
        <rect x="20" y="92" width="5" height="36" fill="#BFC8C4" />
        <rect x="168" y="92" width="5" height="36" fill="#BFC8C4" />
      </g>
      <path
        d="M0 304 L0 278 C50 252 92 268 140 252 C190 238 232 264 282 248 C334 230 380 258 432 242 L432 304 Z"
        fill="#1B3335"
        opacity="0.92"
      />
      <g fill="#D7B072" opacity="0.75">
        <circle cx="44" cy="276" r="2" />
        <circle cx="92" cy="286" r="1.6" />
        <circle cx="154" cy="272" r="1.8" />
        <circle cx="238" cy="282" r="1.6" />
        <circle cx="318" cy="270" r="2" />
        <circle cx="384" cy="282" r="1.6" />
      </g>
    </svg>

    <svg
      v-else-if="variant === 'vortex'"
      class="insight-art__svg"
      viewBox="0 0 432 304"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ia-vortex-bg" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stop-color="#0C2A2A" />
          <stop offset="0.55" stop-color="#173A32" />
          <stop offset="1" stop-color="#071819" />
        </linearGradient>
        <radialGradient id="ia-vortex-horizon" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#B5D59A" stop-opacity="0.32" />
          <stop offset="1" stop-color="#B5D59A" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="ia-vortex-core" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#F8FFE9" />
          <stop offset="0.45" stop-color="#BBD5A2" stop-opacity="0.85" />
          <stop offset="1" stop-color="#BBD5A2" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="432" height="304" fill="url(#ia-vortex-bg)" />
      <ellipse cx="196" cy="242" rx="240" ry="150" fill="url(#ia-vortex-horizon)" />
      <g fill="none" stroke-linecap="round">
        <circle
          cx="216"
          cy="140"
          r="112"
          stroke="#BFD8B4"
          stroke-width="2"
          stroke-dasharray="440 280"
          opacity="0.55"
          transform="rotate(-35 216 140)"
        />
        <circle
          cx="216"
          cy="140"
          r="86"
          stroke="#D6E8C9"
          stroke-width="2"
          stroke-dasharray="330 220"
          opacity="0.68"
          transform="rotate(-65 216 140)"
        />
        <circle
          cx="216"
          cy="140"
          r="60"
          stroke="#F2F8E8"
          stroke-width="2"
          stroke-dasharray="230 160"
          opacity="0.8"
          transform="rotate(-100 216 140)"
        />
      </g>
      <circle cx="216" cy="140" r="24" fill="url(#ia-vortex-core)" />
      <g fill="#E9F4DF">
        <circle cx="58" cy="44" r="2" opacity="0.9" />
        <circle cx="86" cy="210" r="1.5" opacity="0.8" />
        <circle cx="332" cy="80" r="1.5" opacity="0.7" />
        <circle cx="356" cy="232" r="2" opacity="0.8" />
        <circle cx="364" cy="150" r="1.4" opacity="0.6" />
      </g>
      <path
        d="M0 304 L56 280 L112 290 L176 264 L238 284 L304 262 L364 278 L432 256 L432 304 Z"
        fill="#0B1F1F"
        opacity="0.92"
      />
    </svg>

    <svg
      v-else
      class="insight-art__svg"
      viewBox="0 0 432 304"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ia-flower-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#8A70B7" />
          <stop offset="0.55" stop-color="#AD8FD0" />
          <stop offset="1" stop-color="#D6A9D8" />
        </linearGradient>
        <linearGradient id="ia-flower-p1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#FFE8D9" />
          <stop offset="1" stop-color="#F5A88C" />
        </linearGradient>
        <linearGradient id="ia-flower-p2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#FFD9CF" />
          <stop offset="1" stop-color="#EE8C80" />
        </linearGradient>
        <linearGradient id="ia-flower-p3" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#F8D5F0" />
          <stop offset="1" stop-color="#D7A5E8" />
        </linearGradient>
        <radialGradient id="ia-flower-core" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#E87A4A" />
          <stop offset="0.65" stop-color="#F6B48A" />
          <stop offset="1" stop-color="#FFD1B2" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="432" height="304" fill="url(#ia-flower-bg)" />
      <g opacity="0.9">
        <ellipse cx="216" cy="84" rx="94" ry="48" fill="url(#ia-flower-p1)" transform="rotate(-24 216 94)" />
        <ellipse cx="228" cy="130" rx="94" ry="48" fill="url(#ia-flower-p2)" transform="rotate(32 228 126)" />
        <ellipse cx="184" cy="146" rx="82" ry="44" fill="url(#ia-flower-p3)" transform="rotate(-52 184 146)" opacity="0.88" />
        <ellipse cx="236" cy="104" rx="76" ry="42" fill="url(#ia-flower-p1)" transform="rotate(62 236 104)" opacity="0.78" />
        <ellipse cx="210" cy="136" rx="70" ry="38" fill="url(#ia-flower-p1)" transform="rotate(8 210 136)" opacity="0.86" />
      </g>
      <circle cx="222" cy="132" r="30" fill="url(#ia-flower-core)" />
      <path
        d="M242 158 C230 200 218 250 220 304"
        fill="none"
        stroke="#E0CFEA"
        stroke-width="4"
        stroke-linecap="round"
      />
    </svg>

    <p class="insight-art__tag">{{ tag }}</p>
  </div>
</template>

<style scoped>
.insight-art {
  position: relative;
  aspect-ratio: 432 / 304;
  overflow: hidden;
  border-radius: var(--radius-lg);
}

.insight-art__svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.insight-art__tag {
  position: absolute;
  top: 18px;
  left: 18px;
  z-index: 1;
  color: #ffffff;
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.05em;
  line-height: 14px;
}

@media (hover: hover) {
  .insight-art__svg {
    transition: transform 0.7s var(--ease-out);
  }

  :global(article:hover) .insight-art__svg {
    transform: scale(1.035);
  }
}
</style>
