<script setup lang="ts">
/** 1-13 구축형 Hero · 구성도 축소판 — 고객사 내부망(자사 서버 + 발행 모듈) → 국세청 직접 연계 */
</script>

<template>
  <IllustStage label="자사 서버에 구축한 발행 모듈이 국세청과 직접 연계되는 구성">
    <div class="absolute top-1/2 left-[5%] w-[54%] -translate-y-1/2 rounded-[1em] border-[0.125em] border-dashed border-accent-line p-[0.9em]">
      <p class="text-[0.6875em] font-bold text-accent">고객사 내부망</p>
      <div class="illust-float mt-[0.6em] rounded-[0.75em] bg-default p-[0.8em] ring-1 ring-default">
        <div class="flex items-center gap-[0.5em]"><UIcon name="i-tabler-server-2" class="size-[1.3em] text-muted" /><span class="text-[0.8125em] font-bold text-highlighted">자사 서버</span></div>
        <div class="mt-[0.6em] space-y-[0.4em]">
          <div class="flex items-center gap-[0.45em] rounded-[0.45em] bg-primary px-[0.6em] py-[0.4em] text-inverted"><UIcon name="i-tabler-file-invoice" class="size-[1em]" /><span class="text-[0.625em] font-bold">발행 모듈</span></div>
          <div class="flex items-center gap-[0.45em] rounded-[0.45em] bg-accent-soft px-[0.6em] py-[0.4em] text-accent ring-1 ring-accent-line"><UIcon name="i-tabler-send" class="size-[1em]" /><span class="text-[0.625em] font-bold">전송엔진</span></div>
          <div class="flex items-center gap-[0.45em] rounded-[0.45em] bg-muted px-[0.6em] py-[0.4em] text-muted"><UIcon name="i-tabler-layout-dashboard" class="size-[1em]" /><span class="text-[0.625em] font-bold">관리자 사이트</span></div>
        </div>
      </div>
    </div>
    <svg viewBox="0 0 100 20" class="absolute top-[47%] left-[60%] w-[13%] overflow-visible text-primary" fill="none">
      <path d="M2 10 H 90" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 10" />
      <path d="M82 2 L94 10 L82 18" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    <div class="illust-float absolute top-1/2 right-[5%] flex w-[22%] -translate-y-1/2 flex-col items-center rounded-[1em] bg-default p-[0.9em] ring-1 ring-default">
      <IllustSeal class="w-[78%] opacity-100" />
      <span class="mt-[0.6em] text-[0.6875em] font-semibold text-muted">직접 연계</span>
    </div>
  </IllustStage>
</template>
