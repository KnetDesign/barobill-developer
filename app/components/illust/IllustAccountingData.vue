<script setup lang="ts">
/** 회계 데이터 솔루션 Hero — 계좌 · 카드 · 홈택스 내역이 자사 ERP 화면 한 표로 모이는 장면(예시 데이터) */
const sources = [
  { label: '계좌', sub: '은행 입출금', icon: 'i-tabler-building-bank' },
  { label: '카드', sub: '승인 · 매입', icon: 'i-tabler-credit-card' },
  { label: '홈택스', sub: '매입 · 매출', icon: 'i-tabler-receipt-tax' }
]
const rows = [
  { d: '12.11', s: 0, who: '(주)한빛유통 입금', amt: '+1,100,000' },
  { d: '12.11', s: 1, who: '클라우드 서버 이용료', amt: '-330,000' },
  { d: '12.10', s: 2, who: '매출 세금계산서', amt: '2,420,000' },
  { d: '12.10', s: 0, who: '임대료 출금', amt: '-1,500,000' },
  { d: '12.09', s: 1, who: '사무용품 구매', amt: '-48,000' },
  { d: '12.09', s: 2, who: '매입 세금계산서', amt: '880,000' }
]
</script>

<template>
  <IllustStage label="계좌·카드·홈택스 내역이 자사 ERP 화면 한곳에 모이는 모습">
    <div class="absolute top-1/2 left-[4%] w-[24%] -translate-y-1/2 space-y-[0.7em]">
      <div v-for="s in sources" :key="s.label" class="illust-float flex items-center gap-[0.5em] rounded-[0.75em] bg-default px-[0.6em] py-[0.5em] ring-1 ring-default">
        <span class="grid size-[1.8em] place-items-center rounded-[0.5em] bg-accent-soft text-accent"><UIcon :name="s.icon" class="size-[1.1em]" /></span>
        <div><p class="text-[0.6875em] font-bold text-highlighted">{{ s.label }}</p><p class="text-[0.5em] text-muted">{{ s.sub }}</p></div>
      </div>
    </div>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute top-1/2 left-[28%] h-[34%] w-[7%] -translate-y-1/2 overflow-visible text-primary" fill="none">
      <path d="M0 6 C 50 6, 50 50, 100 50 M0 50 H 100 M0 94 C 50 94, 50 50, 100 50" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke" stroke-dasharray="2 5" />
    </svg>
    <IllustWindow url="우리 회사 ERP" class="absolute top-1/2 right-[4%] w-[60%] -translate-y-1/2">
      <div class="p-[0.8em]">
        <div class="flex items-center justify-between"><p class="text-[0.75em] font-bold text-highlighted">통합 거래 내역</p><span class="rounded-full bg-accent-soft px-[0.6em] py-[0.1em] text-[0.5em] font-bold text-accent">자동 수집</span></div>
        <div class="mt-[0.5em] space-y-[0.25em]">
          <div v-for="(r, i) in rows" :key="i" class="grid grid-cols-[3.4em_4.6em_1fr_auto] items-center gap-[0.4em] rounded-[0.4em] px-[0.45em] py-[0.3em] text-[0.5em]" :class="i === 0 ? 'bg-accent-soft' : 'bg-muted'">
            <span class="tabular-nums text-muted">{{ r.d }}</span>
            <span class="inline-flex items-center gap-[0.2em] font-semibold text-accent"><UIcon :name="sources[r.s]!.icon" class="size-[1.1em]" />{{ sources[r.s]!.label }}</span>
            <span class="truncate font-semibold text-highlighted">{{ r.who }}</span>
            <span class="tabular-nums text-default">{{ r.amt }}</span>
          </div>
        </div>
      </div>
    </IllustWindow>
  </IllustStage>
</template>
