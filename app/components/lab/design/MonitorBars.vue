<script setup lang="ts">
const props = defineProps<{ v: string, p: Record<string, any> }>()
/* 결정적 샘플 패턴 (수치 주장 아님) */
const bars = Array.from({ length: 40 }, (_, i) => {
  const h = 38 + Math.round(Math.abs(Math.sin(i * 1.7) * 34 + Math.cos(i * 0.6) * 18))
  return { h: Math.min(96, h), warn: i === 27 }
})
const flow = computed(() => String(props.p.flow ?? '').split('→').map(s => s.trim()).filter(Boolean))
</script>

<template>
  <div class="mb">
    <p v-if="p.showTitle" class="bbl-title">{{ p.title }}</p>
    <div v-if="v !== 'flow'" class="mb-chart">
      <span class="mb-live"><i />LIVE</span>
      <div class="mb-bars">
        <i v-for="(b, i) in bars" :key="i" :class="b.warn && 'warn'" :style="{ height: `${b.h}%` }" />
      </div>
      <p class="mb-cap">{{ p.caption }}</p>
    </div>
    <ol v-else class="mb-flow">
      <li v-for="(f, i) in flow" :key="f" :class="i === 0 && 'on'"><span>{{ String(i + 1).padStart(2, '0') }}</span>{{ f }}</li>
    </ol>
  </div>
</template>
