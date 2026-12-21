<script setup lang="ts">
/**
 * 1-1 02 카드2 · 월말 세금계산서 일괄 발행 — REF-134(설계서 v64 추천 1): 거래처별 정산 표(선택 3건) 위에
 * '세금계산서 일괄 발행' 창과 '3건 일괄 발행' 버튼. 거래처·금액은 가상 예시.
 */
const rows = [
  { who: '(주)한빛유통', amt: '1,100,000', on: true },
  { who: '그린푸드', amt: '352,000', on: true },
  { who: '(주)누리테크', amt: '2,420,000', on: true },
  { who: '오름물산', amt: '880,000', on: false }
]
</script>

<template>
  <IllustStage label="월말 거래처별 정산 화면에서 세금계산서 3건을 한 번에 발행하는 모습">
    <IllustWindow title="11월 거래처별 정산" icon="i-tabler-calendar-month" class="absolute top-[6%] left-[5%] w-[62%]">
      <ul class="px-[1em] py-[0.5em]">
        <li v-for="r in rows" :key="r.who" class="flex items-center gap-[0.55em] border-b border-default py-[0.5em] text-[0.625em] last:border-0">
          <UIcon :name="r.on ? 'i-tabler-square-check-filled' : 'i-tabler-square'" class="size-[1.25em] shrink-0" :class="r.on ? 'text-accent' : 'text-dimmed'" />
          <span class="flex-1 font-semibold text-highlighted">{{ r.who }}</span><span class="text-toned tabular-nums">{{ r.amt }}원</span>
        </li>
      </ul>
    </IllustWindow>
    <div class="illust-float absolute right-[5%] bottom-[8%] w-[44%] rounded-[0.875em] bg-default p-[1em] ring-1 ring-default">
      <div class="flex items-center gap-[0.5em]">
        <span class="grid size-[1.9em] place-items-center rounded-[0.5em] bg-accent-soft text-accent"><UIcon name="i-tabler-files" class="size-[1.1em]" /></span>
        <p class="text-[0.75em] font-bold text-highlighted">세금계산서 일괄 발행</p>
      </div>
      <dl class="mt-[0.75em] space-y-[0.35em] border-t border-default pt-[0.6em] text-[0.625em]">
        <div class="flex justify-between"><dt class="text-muted">선택 거래처</dt><dd class="font-semibold text-highlighted">3곳</dd></div>
        <div class="flex justify-between"><dt class="text-muted">합계</dt><dd class="font-semibold text-highlighted tabular-nums">3,872,000원</dd></div>
      </dl>
      <span class="mt-[0.75em] flex items-center justify-center gap-[0.35em] rounded-[0.5em] bg-primary py-[0.55em] text-[0.6875em] font-semibold text-inverted"><UIcon name="i-tabler-send" class="size-[1.2em]" />3건 일괄 발행</span>
    </div>
  </IllustStage>
</template>
