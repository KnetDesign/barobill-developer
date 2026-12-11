<script setup lang="ts">
/** 재판매 솔루션 Hero · 수익 구조 — 바로빌 API → 우리 회사(판매가 직접 결정: 차액형/요율형) → 우리 고객. 금액·요율 숫자 없음(단가 비공개) */
const customers = ['A 쇼핑몰', 'B 회계사무소', 'C 프랜차이즈']
</script>

<template>
  <IllustStage label="바로빌 API를 우리 고객에게 판매하고 차액이나 요율로 수익을 받는 구조">
    <div class="illust-float absolute top-[8%] left-[4%] w-[28%] rounded-[0.875em] bg-default p-[0.8em] ring-1 ring-default">
      <div class="flex items-center gap-[0.45em]"><span class="grid size-[1.7em] place-items-center rounded-[0.45em] bg-accent-soft text-accent"><UIcon name="i-tabler-code" class="size-[1.05em]" /></span><span class="text-[0.75em] font-bold text-highlighted">BAROBILL API</span></div>
      <p class="mt-[0.45em] text-[0.5em] text-muted">세금계산서 · 현금영수증 · 문자 등</p>
    </div>
    <svg viewBox="0 0 100 100" class="absolute top-[26%] left-[16%] w-[14%] overflow-visible text-primary" fill="none">
      <path d="M6 4 C 6 60, 40 80, 94 82" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 10" />
    </svg>
    <div class="illust-float absolute top-[36%] left-[30%] w-[36%] rounded-[0.875em] bg-default p-[0.9em] ring-2 ring-primary">
      <div class="flex items-center gap-[0.5em]"><span class="grid size-[1.8em] place-items-center rounded-[0.5em] bg-primary text-inverted"><UIcon name="i-tabler-building" class="size-[1.1em]" /></span><span class="text-[0.875em] font-bold text-highlighted">우리 회사</span></div>
      <p class="mt-[0.6em] text-[0.5625em] font-semibold text-muted">정산 방식</p>
      <div class="mt-[0.3em] grid grid-cols-2 gap-[0.3em] rounded-[0.5em] bg-muted p-[0.25em] text-center text-[0.5625em] font-bold">
        <span class="rounded-[0.35em] bg-default py-[0.3em] text-accent ring-1 ring-accent-line">차액형</span><span class="py-[0.3em] text-muted">요율형</span>
      </div>
      <p class="mt-[0.5em] flex items-center gap-[0.3em] text-[0.5625em] text-toned"><UIcon name="i-tabler-tag" class="size-[1.1em] text-accent" />판매가 직접 결정</p>
      <IllustChip label="매월 정산" tone="primary" size="sm" class="absolute -top-[0.9em] -right-[0.9em]" />
    </div>
    <svg viewBox="0 0 100 100" class="absolute top-[30%] left-[66%] w-[9%] overflow-visible text-primary" fill="none">
      <path d="M4 70 C 40 70, 60 40, 92 10" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 10" />
    </svg>
    <div class="absolute top-[10%] right-[4%] w-[25%] space-y-[0.45em]">
      <p class="text-[0.5625em] font-bold text-muted">우리 고객</p>
      <div v-for="c in customers" :key="c" class="illust-float flex items-center gap-[0.5em] rounded-[0.65em] bg-default px-[0.6em] py-[0.45em] ring-1 ring-default">
        <span class="grid size-[1.5em] place-items-center rounded-full bg-muted text-muted"><UIcon name="i-tabler-building-store" class="size-[0.9em]" /></span>
        <span class="text-[0.5625em] font-semibold text-highlighted">{{ c }}</span>
      </div>
    </div>
  </IllustStage>
</template>
