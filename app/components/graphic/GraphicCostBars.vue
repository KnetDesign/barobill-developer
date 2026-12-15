<script setup lang="ts">
/** WHY 카드 3 — 월 이용 비용 비교: 가로 막대, 금액 숫자 없음, 바로빌만 강조(실제 요금 비율 아님). 라벨 13px 이상 */
defineProps<{ title: string, zero: string, bars: { name: string, ratio: number, highlight?: boolean }[] }>()
</script>

<template>
  <div data-component="GraphicCostBars" class="flex h-full flex-col justify-center">
    <p class="type-small font-semibold text-highlighted">{{ title }}</p>
    <ul class="mt-4 space-y-3">
      <li v-for="b in bars" :key="b.name" class="grid grid-cols-[52px_1fr] items-center gap-3">
        <span class="text-[13px] leading-5" :class="b.highlight ? 'font-bold text-highlighted' : 'text-muted'">{{ b.name }}</span>
        <span class="relative block">
          <span v-if="b.highlight" class="mb-1 block text-[13px] font-semibold leading-5 text-accent">{{ zero }}</span>
          <span class="block h-2.5 rounded-full" :class="b.highlight ? 'bg-primary' : 'bg-neutral-300 dark:bg-neutral-600'" :style="{ width: `${b.ratio}%` }" />
        </span>
      </li>
    </ul>
  </div>
</template>
