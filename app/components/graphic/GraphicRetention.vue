<script setup lang="ts">
/** WHY 카드 1 — 유지율 막대(Figma Bb/WhyCard 운영 안정성 · 328 시안): 라벨 → 큰 수치 → 막대(값만큼 채움) → 기준일. 근거 글자 13px 이상 */
const props = defineProps<{ value: string, unit: string, label: string, note: string }>()
const pct = computed(() => Math.max(0, Math.min(100, parseFloat(props.value))))
</script>

<template>
  <div data-component="GraphicRetention" class="flex w-full flex-col text-left">
    <p class="text-[13px] font-medium leading-[15px] text-highlighted">{{ label }}</p>
    <p class="mt-[25px] text-[45px] font-extrabold leading-4 tracking-[-0.02em] text-highlighted">{{ value }}<span class="text-[30px]">{{ unit }}</span></p>
    <div class="relative mt-[25px] h-[21px] overflow-hidden rounded-[3px] bg-accented" role="img" :aria-label="`${label} ${value}${unit}`">
      <span class="absolute inset-y-0 left-0 rounded-[3px] bg-primary" :style="{ width: `${pct}%` }" />
    </div>
    <p class="mt-3.5 text-[13px] leading-3 text-muted">{{ note }}</p>
  </div>
</template>
