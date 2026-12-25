<script setup lang="ts">
defineProps<{
  value: string
  description: string
}>()
</script>

<template>
  <article class="stat-card">
    <p class="stat-card__value">{{ value }}</p>
    <p class="stat-card__desc">{{ description }}</p>
  </article>
</template>

<style scoped>
.stat-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;
  min-height: 260px;
  height: 100%;
  padding: 28px;
  border-radius: var(--radius-xl);
  background: var(--paper-50);
}

.stat-card__value {
  color: var(--ink-900);
  font-size: clamp(34px, 3.1vw, 46px);
  font-weight: 500;
  letter-spacing: -0.04em;
  line-height: 1.08;
}

.stat-card__desc {
  color: #747474;
  font-size: 15px;
  line-height: 23px;
}

@media (max-width: 760px) {
  .stat-card {
    min-height: 190px;
    padding: 24px;
  }
}
</style>
