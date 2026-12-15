<script setup lang="ts">
/** 02-1 운영 안정성 패널 — 위 카드 1개(AWS 서울 리전) → 회색 연결선 → 아래 카드 3개. 상태 뱃지 없음
 * active(아코디언 열린 항목)와 같은 카드를 강조(primary 테두리), 나머지는 옅게 — 0.3s */
withDefaults(defineProps<{ items: { label: string, icon: string }[], active?: number }>(), { active: 0 })
const on = 'ring-2 ring-primary opacity-100'
const off = 'ring-2 ring-transparent opacity-60'
</script>

<template>
  <div data-component="GraphicInfraTree" class="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-2xl bg-white/[.04] p-6 ring-1 ring-white/10 ring-inset sm:p-10 lg:aspect-[696/640]">
    <div :class="active === 0 ? on : off" class="flex w-full max-w-[360px] items-center gap-4 rounded-xl bg-white p-5 transition-[opacity,box-shadow] duration-300" data-slot="root">
      <span class="grid size-11 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600"><UIcon :name="items[0]!.icon" class="size-6" /></span>
      <p class="type-title text-neutral-900">{{ items[0]!.label }}</p>
    </div>
    <svg viewBox="0 0 600 64" preserveAspectRatio="none" class="h-12 w-full max-w-[648px] max-xl:hidden" aria-hidden="true">
      <path d="M300 0 V32 M100 32 H500 M100 32 V64 M300 32 V64 M500 32 V64" stroke="currentColor" class="text-white/30" fill="none" vector-effect="non-scaling-stroke" />
    </svg>
    <div class="grid w-full max-w-[648px] grid-cols-3 gap-3 max-xl:mt-4 sm:gap-6" data-slot="children">
      <div v-for="(it, i) in items.slice(1)" :key="it.label" :class="active === i + 1 ? on : off" class="flex flex-col gap-3 rounded-xl bg-white p-4 transition-[opacity,box-shadow] duration-300 sm:p-5">
        <span class="grid size-9 place-items-center rounded-lg bg-neutral-100 text-neutral-700"><UIcon :name="it.icon" class="size-5" /></span>
        <p class="type-small font-bold text-neutral-900 sm:text-[16px] sm:leading-6">{{ it.label }}</p>
      </div>
    </div>
  </div>
</template>
