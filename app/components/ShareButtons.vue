<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { Link as LinkIcon, Linkedin } from 'lucide-vue-next'

const props = withDefaults(
  defineProps<{
    url?: string
    title?: string
    label?: string
    showLabel?: boolean
  }>(),
  {
    label: 'SHARE',
    showLabel: true
  }
)

const requestUrl = useRequestURL()
const shareUrl = computed(() => props.url || requestUrl.href)
const encodedUrl = computed(() => encodeURIComponent(shareUrl.value))
const linkedInUrl = computed(
  () => `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl.value}`
)
const xUrl = computed(
  () =>
    `https://x.com/intent/post?url=${encodedUrl.value}${
      props.title ? `&text=${encodeURIComponent(props.title)}` : ''
    }`
)

const copied = ref(false)
let resetTimer: ReturnType<typeof setTimeout> | null = null

async function copyLink() {
  if (!import.meta.client) return
  if (resetTimer) clearTimeout(resetTimer)
  try {
    await navigator.clipboard.writeText(shareUrl.value)
    copied.value = true
    resetTimer = setTimeout(() => {
      copied.value = false
      resetTimer = null
    }, 2000)
  } catch {
    copied.value = false
  }
}

onBeforeUnmount(() => {
  if (resetTimer) clearTimeout(resetTimer)
})
</script>

<template>
  <div class="share-buttons">
    <p v-if="showLabel" class="share-buttons__label">{{ label }}</p>
    <div class="share-buttons__row">
      <a
        :href="linkedInUrl"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on LinkedIn"
      >
        <Linkedin :size="17" :stroke-width="1.8" aria-hidden="true" />
      </a>
      <a
        :href="xUrl"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on X"
      >
        <svg class="share-buttons__x" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
            fill="currentColor"
          />
        </svg>
      </a>
      <button
        type="button"
        :class="{ 'is-copied': copied }"
        :aria-label="copied ? 'Link copied' : 'Copy article link'"
        @click="copyLink"
      >
        <LinkIcon :size="17" :stroke-width="1.8" aria-hidden="true" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.share-buttons {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.share-buttons__label {
  margin: 0;
  color: var(--neutral-500);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.share-buttons__row {
  display: flex;
  gap: 8px;
}

.share-buttons__row a,
.share-buttons__row button {
  display: grid;
  width: 40px;
  height: 40px;
  place-items: center;
  border: 1px solid var(--neutral-200);
  border-radius: 50%;
  background: var(--paper-50);
  color: var(--ink-900);
  transition:
    border-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s var(--ease-out);
}

.share-buttons__row button.is-copied {
  border-color: var(--accent-500);
  color: var(--accent-700);
}

.share-buttons__x {
  width: 15px;
  height: 15px;
}

@media (hover: hover) {
  .share-buttons__row a:hover,
  .share-buttons__row button:hover {
    border-color: var(--accent-500);
    color: var(--accent-700);
    transform: translateY(-2px);
  }
}
</style>
