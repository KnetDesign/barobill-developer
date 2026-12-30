<script setup lang="ts">
/** 1-1 02 카드2 · 월말 일괄 발행 — 12월 달력(말일 강조) + 거래처별 발행 대상 목록 + '일괄 발행' */
const days = Array.from({ length: 35 }, (_, i) => i - 1) // 2026-12-01 = 화
const list = [['(주)한빛유통', '1,100,000'], ['그린푸드', '352,000'], ['(주)누리테크', '2,420,000'], ['오름물산', '880,000']]
</script>

<template>
  <IllustStage label="월말에 여러 거래처의 세금계산서를 한 번에 발행하는 모습">
    <div class="absolute top-[8%] left-[6%] w-[40%] rounded-[0.875em] bg-default p-[1em] ring-1 ring-default">
      <p class="text-[0.75em] font-bold text-highlighted">2026년 12월</p>
      <div class="mt-[0.625em] grid grid-cols-7 gap-y-[0.25em] text-center text-[0.5625em]">
        <span v-for="w in ['일','월','화','수','목','금','토']" :key="w" class="pb-[0.25em] text-muted">{{ w }}</span>
        <span v-for="d in days" :key="d" class="mx-auto grid size-[1.9em] place-items-center rounded-full tabular-nums" :class="d + 1 === 31 ? 'bg-primary font-bold text-inverted' : d < 0 || d > 30 ? 'invisible' : 'text-toned'">{{ d + 1 }}</span>
      </div>
    </div>
    <div class="illust-float absolute top-[16%] right-[6%] w-[46%] rounded-[0.875em] bg-default p-[1em] ring-1 ring-default">
      <div class="flex items-center justify-between"><p class="text-[0.75em] font-bold text-highlighted">31일 발행 대상</p><IllustChip label="4건" tone="soft" size="sm" /></div>
      <ul class="mt-[0.5em]">
        <li v-for="l in list" :key="l[0]" class="flex items-center gap-[0.5em] border-b border-default py-[0.5em] text-[0.6875em] last:border-0">
          <UIcon name="i-tabler-square-check-filled" class="size-[1.2em] text-accent" />
          <span class="flex-1 font-semibold text-highlighted">{{ l[0] }}</span><span class="text-toned tabular-nums">{{ l[1] }}원</span>
        </li>
      </ul>
      <span class="mt-[0.75em] flex items-center justify-center gap-[0.35em] rounded-[0.5em] bg-primary py-[0.55em] text-[0.6875em] font-semibold text-inverted"><UIcon name="i-tabler-send" class="size-[1.2em]" />일괄 발행</span>
    </div>
  </IllustStage>
</template>
