<script setup lang="ts">
/** 1-1 02 카드3 · 제휴 정산(역발행) — 플랫폼(우리 회사)이 대신 작성 → 공급자(입점사)가 승인하면 발행 */
</script>

<template>
  <IllustStage label="플랫폼이 세금계산서를 대신 작성하고 공급자가 승인하는 모습">
    <IllustWindow title="정산 관리 · 우리 플랫폼" icon="i-tabler-building" class="absolute top-[6%] left-[4%] w-[58%]">
      <div class="p-[0.8em]">
        <div class="flex items-center gap-[0.4em]"><span class="rounded-full bg-accent-soft px-[0.6em] py-[0.1em] text-[0.5625em] font-bold text-accent">역발행 작성</span><span class="text-[0.5625em] text-muted">12월 판매 정산</span></div>
        <IllustInvoice compact supplier="바로공방(입점사)" buyer="우리 플랫폼" total="3,300,000" class="mt-[0.6em] !shadow-none" />
        <p class="mt-[0.6em] flex items-center gap-[0.35em] text-[0.5625em] font-semibold text-toned"><UIcon name="i-tabler-clock" class="size-[1.1em] text-accent" />공급자 승인 대기</p>
      </div>
    </IllustWindow>
    <svg viewBox="0 0 100 60" class="absolute top-[56%] left-[56%] w-[14%] overflow-visible text-primary" fill="none">
      <path d="M4 6 C 30 58, 60 56, 92 40" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 9" />
      <path d="M82 32 L94 40 L82 48" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    <div class="illust-float absolute right-[4%] bottom-[8%] w-[30%] rounded-[0.875em] bg-default p-[0.9em] ring-1 ring-default">
      <div class="flex items-center gap-[0.5em]">
        <span class="grid size-[2em] place-items-center rounded-full bg-accent-soft text-accent"><UIcon name="i-tabler-user" class="size-[1.2em]" /></span>
        <div><p class="text-[0.5em] text-muted">공급자</p><p class="text-[0.75em] font-bold text-highlighted">바로공방</p></div>
      </div>
      <p class="mt-[0.6em] text-[0.625em] text-default">세금계산서 발행 요청이 도착했어요.</p>
      <div class="mt-[0.6em] grid grid-cols-2 gap-[0.4em] text-[0.6875em] font-bold">
        <span class="rounded-[0.45em] bg-muted py-[0.4em] text-center text-muted">반려</span>
        <span class="inline-flex items-center justify-center gap-[0.25em] rounded-[0.45em] bg-primary py-[0.4em] text-inverted"><UIcon name="i-tabler-check" class="size-[1.1em]" />승인</span>
      </div>
    </div>
  </IllustStage>
</template>
