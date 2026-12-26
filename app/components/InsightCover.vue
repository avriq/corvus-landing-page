<script setup lang="ts">
import type { Component } from 'vue'
import { Cloud, Route, ScanSearch, ScrollText, ShieldCheck, Sparkles } from 'lucide-vue-next'
import type { InsightArticle } from '~/data/insights'

const props = defineProps<{
  tag: string
  cover: InsightArticle['cover']
  icon: InsightArticle['icon']
}>()

const icons: Record<InsightArticle['icon'], Component> = {
  shield: ShieldCheck,
  scan: ScanSearch,
  cloud: Cloud,
  sparkles: Sparkles,
  route: Route,
  scroll: ScrollText
}

const iconComponent = icons[props.icon]
</script>

<template>
  <div class="insight-cover" :class="`insight-cover--${cover}`" aria-hidden="true">
    <span class="insight-cover__glow" />
    <span class="insight-cover__ring insight-cover__ring--outer" />
    <span class="insight-cover__ring insight-cover__ring--inner" />
    <span class="insight-cover__icon">
      <component :is="iconComponent" :size="26" :stroke-width="1.8" />
    </span>
    <span class="insight-cover__tag">{{ tag }}</span>
  </div>
</template>

<style scoped>
.insight-cover {
  position: relative;
  height: 210px;
  overflow: hidden;
  border-radius: 18px;
  background:
    radial-gradient(240px 240px at 8% 0%, rgba(255, 255, 255, 0.14), transparent 70%),
    linear-gradient(155deg, #a16b45 0%, #3e514a 55%, #122021 100%);
  color: #ffffff;
}

.insight-cover--teal {
  background:
    radial-gradient(240px 240px at 8% 0%, rgba(255, 255, 255, 0.14), transparent 70%),
    linear-gradient(155deg, #2f7a6b 0%, #18453f 55%, #0a1b1b 100%);
}

.insight-cover--violet {
  background:
    radial-gradient(240px 240px at 8% 0%, rgba(255, 255, 255, 0.14), transparent 70%),
    linear-gradient(155deg, #8a70b7 0%, #5c468d 55%, #22183d 100%);
}

.insight-cover--ember {
  background:
    radial-gradient(240px 240px at 8% 0%, rgba(255, 255, 255, 0.14), transparent 70%),
    linear-gradient(155deg, #b3572d 0%, #4a2414 55%, #150d08 100%);
}

.insight-cover--indigo {
  background:
    radial-gradient(240px 240px at 8% 0%, rgba(255, 255, 255, 0.14), transparent 70%),
    linear-gradient(155deg, #3d5b92 0%, #24385f 55%, #0c1528 100%);
}

.insight-cover--forest {
  background:
    radial-gradient(240px 240px at 8% 0%, rgba(255, 255, 255, 0.14), transparent 70%),
    linear-gradient(155deg, #3d6e54 0%, #1f3f31 55%, #0a1812 100%);
}

.insight-cover__glow {
  position: absolute;
  top: -70px;
  left: -40px;
  width: 240px;
  height: 240px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.14), transparent 68%);
}

.insight-cover__ring {
  position: absolute;
  top: 50%;
  left: 50%;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 50%;
  transform: translate(-50%, -50%);
}

.insight-cover__ring--outer {
  width: 180px;
  height: 180px;
}

.insight-cover__ring--inner {
  width: 114px;
  height: 114px;
  opacity: 0.78;
}

.insight-cover__icon {
  position: absolute;
  top: 50%;
  left: 50%;
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.12);
  transform: translate(-50%, -50%);
}

.insight-cover__tag {
  position: absolute;
  top: 16px;
  left: 16px;
  color: rgba(255, 255, 255, 0.9);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

@media (max-width: 760px) {
  .insight-cover {
    height: 190px;
  }
}
</style>
