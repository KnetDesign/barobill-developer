<script setup lang="ts">
const props = defineProps<{ v: string, p: Record<string, any> }>()
const pct = computed(() => Math.max(0, Math.min(100, Number(props.p.percent) || 0)))
const C = 2 * Math.PI * 70
const dash = computed(() => `${(C * pct.value) / 100} ${C}`)
/* 파이: 12시 왼쪽이 비는 부채꼴 */
const piePath = computed(() => {
  const r = 80, cx = 100, cy = 100
  const missing = 100 - pct.value
  const start = -90 + missing * 3.6
  const end = 270
  const rad = (a: number) => (a * Math.PI) / 180
  const x1 = cx + r * Math.cos(rad(start)), y1 = cy + r * Math.sin(rad(start))
  const x2 = cx + r * Math.cos(rad(end)), y2 = cy + r * Math.sin(rad(end))
  const large = end - start > 180 ? 1 : 0
  return `M${cx},${cy} L${x1.toFixed(2)},${y1.toFixed(2)} A${r},${r} 0 ${large} 1 ${x2.toFixed(2)},${y2.toFixed(2)} Z`
})
</script>

<template>
  <div class="sr">
    <p v-if="p.showTitle" class="bbl-title">{{ p.title }}</p>

    <template v-if="v === 'pie'">
      <p class="sr-label sr-label--top">{{ p.label }}</p>
      <svg class="sr-pie" viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="99" class="sr-halo" />
        <path :d="piePath" class="sr-pie-fill" />
      </svg>
      <p class="sr-value sr-value--pie">{{ p.value }}<small>{{ p.unit }}</small></p>
      <p class="sr-note sr-note--bl">{{ p.note }}</p>
    </template>

    <template v-else-if="v === 'center'">
      <div class="sr-center">
        <div class="sr-ring-c">
          <svg viewBox="0 0 200 200" aria-hidden="true">
            <circle cx="100" cy="100" r="70" class="sr-track" />
            <circle cx="100" cy="100" r="70" class="sr-arc" :stroke-dasharray="dash" transform="rotate(-90 100 100)" />
          </svg>
          <p class="sr-value sr-value--c">{{ p.value }}<small>{{ p.unit }}</small></p>
        </div>
        <p class="sr-foot">{{ p.label }} <small>· {{ p.note }}</small></p>
      </div>
    </template>

    <template v-else>
      <p class="sr-value sr-value--corner">{{ p.value }}<small>{{ p.unit }}</small></p>
      <p class="sr-label">{{ p.label }}</p>
      <svg class="sr-ring" viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="99" class="sr-halo" />
        <circle cx="100" cy="100" r="70" class="sr-track" />
        <circle cx="100" cy="100" r="70" class="sr-arc" :stroke-dasharray="dash" transform="rotate(-90 100 100)" />
        <circle cx="100" cy="100" r="47" class="sr-core" />
      </svg>
      <p class="sr-note sr-note--br">{{ p.note }}</p>
    </template>
  </div>
</template>
