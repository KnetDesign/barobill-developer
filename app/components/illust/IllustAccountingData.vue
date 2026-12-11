<script setup lang="ts">
/** 회계 데이터 솔루션 Hero — 계좌 · 카드 · 홈택스 내역이 자사 ERP 화면 한 표로 모이는 장면 */
const sources = [
  { label: '계좌', icon: 'i-tabler-building-bank' },
  { label: '카드', icon: 'i-tabler-credit-card' },
  { label: '홈택스', icon: 'i-tabler-receipt-tax' }
]
</script>

<template>
  <IllustStage label="계좌·카드·홈택스 내역이 자사 ERP 화면 한곳에 모이는 모습">
    <div class="absolute top-1/2 left-[4%] w-[22%] -translate-y-1/2 space-y-[0.7em]">
      <div v-for="s in sources" :key="s.label" class="illust-float flex items-center gap-[0.5em] rounded-[0.75em] bg-default px-[0.7em] py-[0.55em] ring-1 ring-default">
        <span class="grid size-[1.8em] place-items-center rounded-[0.5em] bg-accent-soft text-accent"><UIcon :name="s.icon" class="size-[1.1em]" /></span>
        <span class="text-[0.75em] font-bold text-highlighted">{{ s.label }}</span>
      </div>
    </div>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute top-1/2 left-[26%] h-[28%] w-[10%] -translate-y-1/2 overflow-visible text-primary" fill="none">
      <path d="M0 6 C 50 6, 50 50, 100 50 M0 50 H 100 M0 94 C 50 94, 50 50, 100 50" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke" stroke-dasharray="2 5" />
    </svg>
    <IllustWindow url="우리 회사 ERP" class="absolute top-[9%] right-[4%] h-[82%] w-[60%]">
      <div class="p-[0.8em]">
        <p class="text-[0.75em] font-bold text-highlighted">통합 거래 내역</p>
        <div class="mt-[0.6em] space-y-[0.35em]">
          <div v-for="(s, i) in [0, 1, 2, 0, 1, 2, 0]" :key="i" class="flex items-center gap-[0.5em] rounded-[0.4em] px-[0.4em] py-[0.35em]" :class="i === 0 ? 'bg-accent-soft' : 'bg-muted'">
            <UIcon :name="sources[s]!.icon" class="size-[0.9em] shrink-0 text-accent" />
            <i class="block h-[0.35em] flex-1 rounded-full bg-accented" /><i class="block h-[0.35em] w-[22%] rounded-full" :class="i === 0 ? 'bg-primary' : 'bg-accented'" />
          </div>
        </div>
      </div>
    </IllustWindow>
  </IllustStage>
</template>
