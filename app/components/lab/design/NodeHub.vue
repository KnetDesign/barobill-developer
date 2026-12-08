<script setup lang="ts">
import { splitList } from '~/utils/lab-registry'
const props = defineProps<{ v: string, p: Record<string, any> }>()
const nodes = computed(() => splitList(props.p.nodes))
const left = computed(() => splitList(props.p.left))
const pos = computed(() => nodes.value.map((n, i) => {
  const a = (-90 + (360 / nodes.value.length) * i) * Math.PI / 180
  return { n, x: 50 + Math.cos(a) * 36, y: 50 + Math.sin(a) * 34 }
}))
</script>

<template>
  <div class="nh">
    <p v-if="p.showTitle" class="bbl-title">{{ p.title }}</p>
    <div v-if="v === 'lanes'" class="nh-lanes">
      <ul class="nh-side"><li v-for="l in left" :key="l">{{ l }}</li></ul>
      <span class="nh-wire" />
      <b class="nh-core">{{ p.center }}</b>
      <span class="nh-wire" />
      <ul class="nh-side nh-side--r"><li v-for="n in nodes" :key="n">{{ n }}</li></ul>
    </div>
    <div v-else class="nh-radial">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <line v-for="q in pos" :key="q.n" x1="50" y1="50" :x2="q.x" :y2="q.y" />
      </svg>
      <span class="nh-orbit" />
      <b class="nh-core">{{ p.center }}</b>
      <span v-for="q in pos" :key="q.n" class="nh-node" :style="{ left: `${q.x}%`, top: `${q.y}%` }">{{ q.n }}</span>
    </div>
  </div>
</template>
