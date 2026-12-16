<script setup lang="ts">
/** 재판매 솔루션 Hero · 수익 구조 — 바로빌 API → 우리 회사(판매가 직접 결정: 차액형/요율형 · 매월 정산) → 우리 고객. 금액·요율 숫자 없음(단가 비공개) */
const customers = ['A 쇼핑몰', 'B 회계사무소', 'C 프랜차이즈']
</script>

<template>
  <IllustStage label="바로빌 API를 우리 고객에게 판매하고 차액이나 요율로 수익을 받는 구조">
    <div class="absolute top-1/2 left-[6%] w-[24%] -translate-y-1/2 rounded-[0.875em] bg-default p-[1em] ring-1 ring-default">
      <span class="grid size-[2em] place-items-center rounded-[0.5em] bg-accent-soft text-accent"><UIcon name="i-tabler-code" class="size-[1.15em]" /></span>
      <p class="mt-[0.6em] text-[0.75em] font-bold text-highlighted">BAROBILL API</p>
      <p class="mt-[0.2em] text-[0.5625em] leading-[1.5] text-muted">세금계산서 · 문자 등</p>
    </div>
    <svg viewBox="0 0 100 10" class="absolute top-1/2 left-[30%] w-[6%] -translate-y-1/2 overflow-visible text-accent-line" fill="none" aria-hidden="true">
      <path d="M0 5 H 100" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke" /><circle cx="100" cy="5" r="2.5" class="fill-current" />
    </svg>
    <div class="illust-float absolute top-1/2 left-[36%] w-[30%] -translate-y-1/2 rounded-[0.875em] bg-default p-[1em] ring-1 ring-primary">
      <div class="flex items-center gap-[0.5em]"><span class="grid size-[2em] place-items-center rounded-[0.5em] bg-primary text-inverted"><UIcon name="i-tabler-building" class="size-[1.15em]" /></span><span class="text-[0.875em] font-bold text-highlighted">우리 회사</span></div>
      <p class="mt-[0.875em] text-[0.5625em] text-muted">정산 방식</p>
      <div class="mt-[0.3em] grid grid-cols-2 rounded-[0.5em] bg-muted p-[0.2em] text-center text-[0.625em] font-semibold">
        <span class="rounded-[0.375em] bg-default py-[0.35em] text-accent ring-1 ring-default">차액형</span><span class="py-[0.35em] text-muted">요율형</span>
      </div>
      <p class="mt-[0.75em] flex items-center justify-between text-[0.625em]"><span class="text-toned">판매가 직접 결정</span><span class="font-semibold text-accent">매월 정산</span></p>
    </div>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute top-1/2 left-[66%] h-[42%] w-[6%] -translate-y-1/2 overflow-visible text-accent-line" fill="none" aria-hidden="true">
      <path d="M0 50 C 50 50, 50 8, 100 8 M0 50 H 100 M0 50 C 50 50, 50 92, 100 92" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke" />
    </svg>
    <ul class="absolute top-1/2 right-[6%] w-[22%] -translate-y-1/2 space-y-[0.6em]">
      <li v-for="c in customers" :key="c" class="flex items-center gap-[0.5em] rounded-[0.75em] bg-default px-[0.75em] py-[0.55em] ring-1 ring-default">
        <span class="grid size-[1.7em] place-items-center rounded-full bg-muted text-muted"><UIcon name="i-tabler-building-store" class="size-[1em]" /></span>
        <span class="text-[0.6875em] font-semibold text-highlighted">{{ c }}</span>
      </li>
    </ul>
  </IllustStage>
</template>
