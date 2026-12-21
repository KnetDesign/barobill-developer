<script setup lang="ts">
/**
 * 1-1 02 카드1 · 주문·청구 시 바로 발행 — REF-133(설계서 v64 추천 1): 주문 관리 표에서 한 행이 떠오르고
 * '세금계산서 발행 → 국세청 전송 완료' 알림. 주문번호·거래처·금액은 가상 예시.
 */
const rows = [
  { no: 'ORD-24118', who: '그린푸드', amt: '352,000', st: '완료' },
  { no: 'ORD-24119', who: '(주)누리테크', amt: '2,420,000', st: '완료' },
  { no: 'ORD-24121', who: '오름물산', amt: '880,000', st: '대기' },
  { no: 'ORD-24122', who: '바로상사', amt: '1,540,000', st: '대기' }
]
</script>

<template>
  <IllustStage label="주문 관리 화면에서 주문 한 건의 세금계산서를 바로 발행하고 국세청 전송까지 끝난 모습">
    <IllustWindow title="주문 관리" icon="i-tabler-shopping-cart" class="absolute top-[6%] left-[5%] w-[72%]">
      <div class="px-[1em] pt-[0.4em] pb-[0.8em]">
        <div class="grid grid-cols-[5.6em_1fr_auto_3.4em] gap-x-[0.8em] border-b border-default py-[0.45em] text-[0.5625em] whitespace-nowrap text-muted">
          <span>주문번호</span><span>거래처</span><span class="text-right">금액</span><span class="text-right">발행</span>
        </div>
        <template v-for="(r, i) in rows" :key="r.no">
          <!-- 떠오른 행: 표 흐름 안에서 살짝 넓게 들려 있음 -->
          <div v-if="i === 2" class="illust-float relative z-10 -mx-[1.2em] my-[0.3em] grid grid-cols-[5.6em_1fr_auto_auto] items-center gap-x-[0.8em] rounded-[0.6em] bg-default px-[1.2em] py-[0.6em] text-[0.625em] whitespace-nowrap ring-1 ring-accent-line">
            <span class="font-mono text-accent">ORD-24120</span><span class="font-semibold text-highlighted">(주)한빛유통</span>
            <span class="text-right text-highlighted tabular-nums">1,100,000</span>
            <span class="inline-flex items-center gap-[0.3em] rounded-[0.45em] bg-primary px-[0.7em] py-[0.3em] font-semibold text-inverted"><UIcon name="i-tabler-file-invoice" class="size-[1.2em]" />세금계산서 발행</span>
          </div>
          <div class="grid grid-cols-[5.6em_1fr_auto_3.4em] items-center gap-x-[0.8em] border-b border-default py-[0.5em] text-[0.625em] whitespace-nowrap last:border-0">
            <span class="font-mono text-muted">{{ r.no }}</span><span class="font-semibold text-highlighted">{{ r.who }}</span>
            <span class="text-right text-toned tabular-nums">{{ r.amt }}</span>
            <span class="justify-self-end rounded-full px-[0.6em] py-[0.1em] text-[0.9em] font-semibold" :class="r.st === '대기' ? 'bg-muted text-muted' : 'bg-accent-soft text-accent'">{{ r.st }}</span>
          </div>
        </template>
      </div>
    </IllustWindow>
    <!-- 알림 -->
    <div class="illust-float absolute right-[4%] bottom-[8%] flex w-[48%] items-center gap-[0.6em] rounded-[0.75em] bg-default px-[0.9em] py-[0.7em] ring-1 ring-default">
      <span class="grid size-[2em] shrink-0 place-items-center rounded-full bg-primary text-inverted"><UIcon name="i-tabler-check" class="size-[1.1em]" /></span>
      <div class="min-w-0"><p class="text-[0.6875em] font-bold text-highlighted">세금계산서 발행 → 국세청 전송 완료</p><p class="text-[0.5625em] text-muted">ORD-24120 · (주)한빛유통</p></div>
    </div>
  </IllustStage>
</template>
