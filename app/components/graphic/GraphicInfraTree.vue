<script setup lang="ts">
/** 01 운영 안정성 패널(328 시안) — 위 카드(AWS 서울 리전) → 흰 연결선 → 아래 카드 3개. 카드는 아이콘+제목만(와이어프레임 4-2·4-5 ③: 내부 구성 이름 비노출, sub는 선택 prop).
 * active(아코디언 열린 항목)와 같은 카드를 primary 2px 테두리로 강조, 나머지는 옅게 — 0.3s */
withDefaults(defineProps<{ items: { label: string, icon: string, sub?: string }[], active?: number }>(), { active: 0 })
const on = 'ring-2 ring-primary opacity-100'
const off = 'ring-2 ring-transparent opacity-60'
</script>

<template>
  <GraphicPanel>
    <div data-component="GraphicInfraTree" class="flex w-full max-w-[547px] flex-col items-center">
      <div :class="active === 0 ? on : off" class="flex w-full max-w-[360px] items-center justify-center gap-4 rounded-[18px] bg-default p-5 transition-[opacity,box-shadow] duration-300" data-slot="root">
        <span class="grid size-11 shrink-0 place-items-center rounded-[12px] bg-[#f2f6ff] text-highlighted dark:bg-primary/15"><UIcon :name="items[0]!.icon" class="size-5" /></span>
        <span class="min-w-0">
          <b class="block text-[18px] font-bold leading-7 tracking-[-0.01em] text-highlighted">{{ items[0]!.label }}</b>
          <span v-if="items[0]!.sub" class="mt-[5px] block text-[16px] leading-6 text-toned max-sm:text-[14px]">{{ items[0]!.sub }}</span>
        </span>
      </div>
      <svg viewBox="0 0 364 98" preserveAspectRatio="none" class="h-[98px] w-[66.6%] text-white dark:text-white/30 max-sm:h-10" aria-hidden="true">
        <path d="M182 0 V49 M0 98 V49 H364 V98 M182 49 V98" stroke="currentColor" fill="none" vector-effect="non-scaling-stroke" />
      </svg>
      <div class="grid w-full grid-cols-3 gap-3 sm:gap-6" data-slot="children">
        <div v-for="(it, i) in items.slice(1)" :key="it.label" :class="active === i + 1 ? on : off" class="flex flex-col gap-3 rounded-[18px] bg-default p-3 transition-[opacity,box-shadow] duration-300 sm:p-5">
          <span class="grid size-9 place-items-center rounded-[12px] bg-[#f3f4f6] text-default dark:bg-white/10"><UIcon :name="it.icon" class="size-5" /></span>
          <span>
            <b class="block text-[14px] font-bold leading-5 text-highlighted sm:text-[16px] sm:leading-6">{{ it.label }}</b>
            <span v-if="it.sub" class="mt-[5px] block text-[14px] leading-5 text-toned sm:text-[16px] sm:leading-6">{{ it.sub }}</span>
          </span>
        </div>
      </div>
    </div>
  </GraphicPanel>
</template>
