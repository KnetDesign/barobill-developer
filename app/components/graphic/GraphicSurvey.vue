<script setup lang="ts">
/** 03 비용 경쟁력(328 시안) — 설문 카드 「바로빌을 선택한 이유」: 1~3위 순위 행(1위만 블루그레이 면 + 흰 뱃지 + 진한 글자), 숫자 비율 없음.
 * active(아코디언 열린 항목)는 카드 전체를 primary 테두리로 강조하지 않고, 순위 행과 무관하므로 그대로 둔다. */
defineProps<{ title: string, rows: { rank: number, name: string, desc: string }[], source: string }>()
</script>

<template>
  <GraphicPanel>
    <div data-component="GraphicSurvey" class="w-full max-w-[520px] rounded-2xl bg-default p-6 ring-1 ring-default sm:p-8">
      <p class="text-[20px] font-bold leading-8 text-highlighted sm:text-[22px]">{{ title }}</p>
      <ol class="mt-6 space-y-1.5 sm:mt-[25px]">
        <li v-for="r in rows" :key="r.rank" class="flex items-center gap-4 rounded-[10px] px-4 sm:gap-[23px] sm:px-5" :class="r.rank === 1 ? 'bg-[#dde4ef] py-[15px] dark:bg-white/10' : 'py-2.5'">
          <span class="grid size-[51px] shrink-0 place-items-center rounded-[10px] font-bold" :class="r.rank === 1 ? 'bg-white text-[22px] text-accent dark:bg-default' : 'bg-elevated text-[17px] text-muted'">{{ r.rank }}위</span>
          <span class="min-w-0">
            <b class="block text-[16px] font-bold leading-7 sm:text-[18px]" :class="r.rank === 1 ? 'text-highlighted' : 'text-default'">{{ r.name }}</b>
            <span class="block text-[14px] leading-6 sm:text-[16px]" :class="r.rank === 1 ? 'text-default' : 'text-dimmed'">{{ r.desc }}</span>
          </span>
        </li>
      </ol>
      <p class="mt-5 text-[12px] leading-4 text-muted">{{ source }}</p>
    </div>
  </GraphicPanel>
</template>
