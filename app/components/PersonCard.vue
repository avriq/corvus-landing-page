<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    index: string
    initials: string
    tag: string
    name: string
    role: string
    theme?: 'sand' | 'stone' | 'mist' | 'indigo'
  }>(),
  {
    theme: 'sand'
  }
)
</script>

<template>
  <article class="person-card">
    <div class="person-card__visual" :class="`person-card__visual--${props.theme}`">
      <span class="person-card__ring person-card__ring--a" aria-hidden="true" />
      <span class="person-card__ring person-card__ring--b" aria-hidden="true" />
      <div class="person-card__visual-top">
        <span>{{ index }}</span>
        <span>{{ tag }}</span>
      </div>
      <p class="person-card__initials" aria-hidden="true">{{ initials }}</p>
    </div>
    <div class="person-card__body">
      <h3>{{ name }}</h3>
      <p>{{ role }}</p>
    </div>
  </article>
</template>

<style scoped>
.person-card {
  display: flex;
  min-height: 300px;
  flex-direction: column;
  overflow: hidden;
  border-radius: var(--radius-xl);
  background: var(--paper-50);
}

.person-card__visual {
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

.person-card__visual--stone {
  --person-soft: #3c3228;
  background: linear-gradient(155deg, #e1dacb 0%, #a69b88 100%);
}

.person-card__visual--mist {
  --person-ink: rgba(17, 17, 17, 0.22);
  --person-soft: #2e2e2e;
  background: linear-gradient(155deg, #f1f1f0 0%, #a9a9a6 100%);
}

.person-card__visual--indigo {
  --person-ink: rgba(255, 255, 255, 0.2);
  --person-soft: #dce6ff;
  background: linear-gradient(155deg, #3f5d96 0%, #253b68 100%);
}

.person-card__ring {
  position: absolute;
  border: 1px solid rgba(255, 255, 255, 0.28);
  border-radius: 50%;
  pointer-events: none;
}

.person-card__ring--a {
  top: -80px;
  right: 20px;
  width: 200px;
  height: 200px;
}

.person-card__ring--b {
  top: 60px;
  right: 110px;
  width: 130px;
  height: 130px;
  opacity: 0.7;
}

.person-card__visual-top {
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

.person-card__visual-top span:last-child {
  font-size: 10px;
  line-height: 14px;
}

.person-card__initials {
  position: relative;
  z-index: 1;
  margin: 0;
  color: var(--person-ink);
  font-size: 84px;
  font-weight: 600;
  letter-spacing: -0.048em;
  line-height: 0.98;
}

.person-card__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  padding: 20px 24px;
}

.person-card__body h3 {
  margin: 0;
  color: var(--ink-900);
  font-size: 18px;
  font-weight: 500;
  letter-spacing: -0.016em;
  line-height: 24px;
}

.person-card__body p {
  margin: 0;
  color: var(--neutral-600);
  font-size: 13px;
  line-height: 20px;
}
</style>
