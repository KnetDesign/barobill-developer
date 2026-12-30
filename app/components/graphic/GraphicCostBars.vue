<script setup lang="ts">
/** WHY 카드 3 — 비용 경쟁력(Figma Bb/WhyCard · 328 시안): 제목 → 바로빌(짧은 막대 + 0원) / A사·B사(옅은 긴 막대). 금액 숫자 없음(실제 요금 비율 아님). 라벨 13px 이상 */
defineProps<{ title: string, zero: string, bars: { name: string, ratio: number, highlight?: boolean }[] }>()
</script>

<template>
  <div data-component="GraphicCostBars" class="flex w-full flex-col items-center gap-[30px]">
    <p class="text-[13px] font-medium leading-4 text-highlighted">{{ title }}</p>
    <ul class="flex w-full flex-col gap-3 px-5">
      <li v-for="b in bars" :key="b.name" class="grid grid-cols-[53px_1fr] items-center">
        <span class="text-left text-[13px] leading-4" :class="b.highlight ? 'font-bold text-accent' : 'text-highlighted'">{{ b.name }}</span>
        <span v-if="b.highlight" class="flex items-center gap-2"><i class="block h-5 w-[71px] rounded bg-primary" /><b class="text-[13px] font-bold leading-4 text-accent">{{ zero }}</b></span>
        <i v-else class="block h-5 rounded bg-[#e8eef9] dark:bg-white/10" />
      </li>
    </ul>
  </div>
</template>
