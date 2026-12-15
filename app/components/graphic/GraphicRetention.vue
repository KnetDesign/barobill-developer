<script setup lang="ts">
/** WHY 카드 1 — 유지율 원 그래프(값만큼 채움). 회색조 + 브랜드 1색. 근거 글자(라벨·기준일)는 13px 이상(2026-12-15 UX 검토) */
const props = defineProps<{ value: string, unit: string, label: string, note: string }>()
const pct = computed(() => Math.max(0, Math.min(100, parseFloat(props.value))))
const C = 2 * Math.PI * 44
</script>

<template>
  <div data-component="GraphicRetention" class="flex h-full items-center gap-5">
    <svg viewBox="0 0 100 100" class="size-24 shrink-0 -rotate-90 lg:size-28" aria-hidden="true">
      <circle cx="50" cy="50" r="44" fill="none" stroke-width="10" class="stroke-neutral-200 dark:stroke-neutral-700" />
      <circle cx="50" cy="50" r="44" fill="none" stroke-width="10" stroke-linecap="round" class="stroke-primary" :stroke-dasharray="`${(pct / 100) * C} ${C}`" />
    </svg>
    <div class="min-w-0">
      <p class="text-[32px] font-bold leading-10 tracking-[-0.02em] text-highlighted lg:text-[40px] lg:leading-[48px]">{{ value }}<span class="text-[20px]">{{ unit }}</span></p>
      <p class="type-small mt-1 text-toned">{{ label }}</p>
      <p class="mt-2 text-[13px] leading-5 text-muted">{{ note }}</p>
    </div>
  </div>
</template>
