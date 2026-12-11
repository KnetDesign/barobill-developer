<script setup lang="ts">
/** 1-1 02 카드2 · 월말 일괄 발행 — 12월 달력(말일 강조) + 거래처별 발행 대상 목록 + '일괄 발행' 버튼 */
const days = Array.from({ length: 35 }, (_, i) => i - 1) // 12/1 = 화요일
const list = [['(주)한빛유통', '1,100,000'], ['그린푸드', '352,000'], ['(주)누리테크', '2,420,000'], ['오름물산', '880,000']]
</script>

<template>
  <IllustStage label="월말에 여러 거래처의 세금계산서를 한 번에 발행하는 모습">
    <div class="illust-float absolute top-[7%] left-[4%] w-[44%] overflow-hidden rounded-[0.875em] bg-default ring-1 ring-default">
      <div class="flex items-center justify-between bg-primary px-[0.9em] py-[0.5em] text-inverted">
        <span class="text-[0.8125em] font-bold">2026년 12월</span><UIcon name="i-tabler-calendar-month" class="size-[1.1em]" />
      </div>
      <div class="grid grid-cols-7 gap-[0.2em] p-[0.6em] text-center text-[0.5em]">
        <span v-for="w in ['일','월','화','수','목','금','토']" :key="w" class="font-semibold text-muted">{{ w }}</span>
        <span v-for="d in days" :key="d" class="rounded-[0.35em] py-[0.25em] tabular-nums" :class="d + 1 === 31 ? 'bg-primary font-bold text-inverted' : d < 0 || d > 30 ? 'text-transparent' : 'text-default'">{{ d + 1 }}</span>
      </div>
      <p class="border-t border-default px-[0.9em] py-[0.45em] text-[0.5625em] font-semibold text-accent">31일 · 월말 정산 발행일</p>
    </div>
    <div class="illust-float absolute top-[14%] right-[4%] w-[46%] rounded-[0.875em] bg-default p-[0.9em] ring-1 ring-default">
      <div class="flex items-center justify-between"><p class="text-[0.75em] font-bold text-highlighted">발행 대상 거래처</p><span class="rounded-full bg-accent-soft px-[0.6em] py-[0.1em] text-[0.5625em] font-bold text-accent">4건 선택</span></div>
      <ul class="mt-[0.6em] space-y-[0.3em]">
        <li v-for="l in list" :key="l[0]" class="flex items-center gap-[0.5em] rounded-[0.4em] bg-muted px-[0.5em] py-[0.35em] text-[0.5625em]">
          <span class="grid size-[1.3em] place-items-center rounded-[0.3em] bg-primary text-inverted"><UIcon name="i-tabler-check" class="size-[1em]" /></span>
          <span class="flex-1 font-semibold text-highlighted">{{ l[0] }}</span><span class="tabular-nums text-default">{{ l[1] }}원</span>
        </li>
      </ul>
    </div>
    <IllustChip label="세금계산서 일괄 발행" icon="i-tabler-send" size="lg" class="absolute right-[6%] bottom-[20%]" />
  </IllustStage>
</template>
