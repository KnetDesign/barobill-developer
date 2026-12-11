<script setup lang="ts">
/** 02-3 비용 경쟁력 — 설문 결과 카드: 숫자 없이 길이(6:3:1), 1위 단가는 굵고 진하게 */
defineProps<{ title: string, rows: { rank: number, name: string, ratio: number }[], source: string }>()
</script>

<template>
  <div data-component="GraphicSurvey" class="flex aspect-[4/3] w-full items-center justify-center rounded-2xl bg-muted p-6 sm:p-10 lg:aspect-[696/640]">
    <div class="w-full max-w-[440px] rounded-xl bg-default p-6 ring-1 ring-default sm:p-8">
      <p class="type-title text-highlighted">{{ title }}</p>
      <ol class="mt-6 space-y-4">
        <li v-for="r in rows" :key="r.rank" class="grid grid-cols-[24px_88px_1fr] items-center gap-3">
          <span class="grid size-6 place-items-center rounded-full text-[12px] font-bold" :class="r.rank === 1 ? 'bg-primary text-white' : 'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300'">{{ r.rank }}</span>
          <span class="type-small" :class="r.rank === 1 ? 'font-bold text-highlighted' : 'text-toned'">{{ r.name }}</span>
          <span class="block h-2.5 rounded-full" :class="r.rank === 1 ? 'bg-primary' : 'bg-neutral-300 dark:bg-neutral-600'" :style="{ width: `${r.ratio}%` }" />
        </li>
      </ol>
      <p class="type-caption mt-6 text-muted">{{ source }}</p>
    </div>
  </div>
</template>
