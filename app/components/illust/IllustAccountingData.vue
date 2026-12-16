<script setup lang="ts">
/** 회계 데이터 솔루션 Hero — 계좌 · 카드 · 홈택스 내역이 자사 ERP 화면 한 표로 모이는 장면(가상 예시 데이터) */
const sources = [
  { label: '계좌', sub: '은행 입출금', icon: 'i-tabler-building-bank' },
  { label: '카드', sub: '승인 · 매입', icon: 'i-tabler-credit-card' },
  { label: '홈택스', sub: '매입 · 매출', icon: 'i-tabler-receipt-tax' }
]
const rows = [
  { d: '12.11', s: 0, who: '(주)한빛유통 입금', amt: '+1,100,000' },
  { d: '12.11', s: 1, who: '클라우드 이용료', amt: '-330,000' },
  { d: '12.10', s: 2, who: '매출 세금계산서', amt: '2,420,000' },
  { d: '12.10', s: 0, who: '임대료 출금', amt: '-1,500,000' },
  { d: '12.09', s: 2, who: '매입 세금계산서', amt: '880,000' }
]
</script>

<template>
  <IllustStage label="계좌·카드·홈택스 내역이 자사 ERP 화면 한곳에 모이는 모습">
    <ul class="absolute top-1/2 left-[6%] w-[22%] -translate-y-1/2 space-y-[0.75em]">
      <li v-for="s in sources" :key="s.label" class="flex items-center gap-[0.5em] rounded-[0.875em] bg-default px-[0.75em] py-[0.6em] ring-1 ring-default">
        <span class="grid size-[1.9em] place-items-center rounded-[0.5em] bg-accent-soft text-accent"><UIcon :name="s.icon" class="size-[1.1em]" /></span>
        <div><p class="text-[0.75em] font-bold text-highlighted">{{ s.label }}</p><p class="text-[0.5625em] text-muted">{{ s.sub }}</p></div>
      </li>
    </ul>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute top-1/2 left-[28%] h-[38%] w-[6%] -translate-y-1/2 overflow-visible text-accent-line" fill="none" aria-hidden="true">
      <path d="M0 8 C 50 8, 50 50, 100 50 M0 50 H 100 M0 92 C 50 92, 50 50, 100 50" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke" />
    </svg>
    <IllustWindow title="우리 회사 ERP" class="absolute top-1/2 right-[6%] w-[60%] -translate-y-1/2">
      <div class="p-[1em]">
        <div class="flex items-center justify-between"><p class="text-[0.75em] font-bold text-highlighted">통합 거래 내역</p><IllustChip label="자동 수집" tone="soft" size="sm" /></div>
        <ul class="mt-[0.5em]">
          <li v-for="(r, i) in rows" :key="i" class="grid grid-cols-[3em_4.6em_1fr_auto] items-center gap-[0.5em] border-b border-default py-[0.5em] text-[0.625em] last:border-0">
            <span class="text-muted tabular-nums">{{ r.d }}</span>
            <span class="inline-flex items-center gap-[0.25em] font-semibold text-accent"><UIcon :name="sources[r.s]!.icon" class="size-[1.1em]" />{{ sources[r.s]!.label }}</span>
            <span class="truncate text-highlighted">{{ r.who }}</span>
            <span class="text-toned tabular-nums">{{ r.amt }}</span>
          </li>
        </ul>
      </div>
    </IllustWindow>
  </IllustStage>
</template>
