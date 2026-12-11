<script setup lang="ts">
/** 1-1 02 카드5 · 재판매(리셀) — 재판매 현황 대시보드(월별 상승 막대, 금액·비율 숫자 없음) + 판매 태그 */
const bars = [{ m: '9월', h: 30 }, { m: '10월', h: 44 }, { m: '11월', h: 60 }, { m: '12월', h: 84 }]
</script>

<template>
  <IllustStage label="세금계산서 API를 재판매해 수익이 늘어나는 모습">
    <div class="illust-float absolute top-[7%] right-[4%] flex h-[78%] w-[60%] flex-col rounded-[0.875em] bg-default p-[0.9em] ring-1 ring-default">
      <div class="flex items-center justify-between">
        <p class="text-[0.75em] font-bold text-highlighted">재판매 현황</p>
        <span class="rounded-full bg-accent-soft px-[0.6em] py-[0.1em] text-[0.5625em] font-bold text-accent">매월 정산</span>
      </div>
      <div class="mt-[0.3em] flex gap-[1em] text-[0.5em] text-muted"><span class="flex items-center gap-[0.3em]"><i class="size-[0.7em] rounded-sm bg-primary" />판매 수익</span><span class="flex items-center gap-[0.3em]"><i class="size-[0.7em] rounded-sm bg-accented" />이전 달</span></div>
      <div class="relative mt-[0.6em] flex flex-1 items-end gap-[8%] border-b border-default px-[4%]">
        <div v-for="(b, i) in bars" :key="b.m" class="flex h-full flex-1 flex-col justify-end">
          <i class="block rounded-t-[0.35em]" :class="i === bars.length - 1 ? 'bg-primary' : 'bg-accented'" :style="{ height: `${b.h}%` }" />
        </div>
        <svg viewBox="0 0 100 50" preserveAspectRatio="none" class="absolute inset-x-[6%] top-[6%] h-[60%] w-[88%] overflow-visible text-primary" fill="none">
          <path d="M4 46 C 30 40, 60 28, 96 4" stroke="currentColor" stroke-width="2.5" vector-effect="non-scaling-stroke" stroke-linecap="round" />
        </svg>
      </div>
      <div class="mt-[0.3em] flex gap-[8%] px-[4%] text-center text-[0.5em] text-muted"><span v-for="b in bars" :key="b.m" class="flex-1">{{ b.m }}</span></div>
    </div>
    <div class="illust-float absolute bottom-[12%] left-[4%] w-[38%] -rotate-3 rounded-[0.875em] bg-default p-[0.9em] ring-1 ring-default">
      <div class="flex items-center gap-[0.5em]"><span class="grid size-[1.9em] place-items-center rounded-full bg-primary text-inverted"><UIcon name="i-tabler-tag" class="size-[1.1em]" /></span><span class="text-[0.875em] font-bold text-highlighted">재판매(리셀)</span></div>
      <p class="mt-[0.5em] text-[0.5625em] text-toned">우리 고객에게 세금계산서 서비스를 판매하고 차액을 수익으로</p>
    </div>
  </IllustStage>
</template>
