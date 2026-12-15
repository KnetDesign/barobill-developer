<script setup lang="ts">
/** 1-1 02 카드3 · 제휴 정산 — 플랫폼(우리 회사)이 대신 작성 → 공급자가 승인하면 발행(REF-090 화살표).
 * 2026-12-15: 카드 문구(운영센터장 확정 12-08)에 '역발행'이 없고 조건 확인 전이라 태그를 '대신 작성'으로. */
</script>

<template>
  <IllustStage label="플랫폼이 세금계산서를 대신 작성하고 공급자가 승인하는 모습">
    <IllustWindow title="정산 관리 · 우리 플랫폼" icon="i-tabler-building" class="absolute top-[6%] left-[6%] w-[56%]">
      <div class="p-[1em]">
        <IllustChip label="대신 작성" tone="soft" size="sm" />
        <IllustInvoice compact supplier="바로공방" buyer="우리 플랫폼" total="3,300,000" class="mt-[0.75em] !p-0 !ring-0" />
      </div>
    </IllustWindow>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute inset-0 size-full text-accent-line" fill="none" aria-hidden="true">
      <path d="M 40 68 V 80 H 58" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3" vector-effect="non-scaling-stroke" />
    </svg>
    <span class="absolute top-[80%] left-[58%] size-[0.5em] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary" />
    <div class="illust-float absolute right-[6%] bottom-[8%] w-[32%] rounded-[0.875em] bg-default p-[1em] ring-1 ring-default">
      <div class="flex items-center gap-[0.5em]">
        <span class="grid size-[1.9em] place-items-center rounded-full bg-accent-soft text-accent"><UIcon name="i-tabler-user" class="size-[1.1em]" /></span>
        <div><p class="text-[0.625em] text-muted">공급자</p><p class="text-[0.75em] font-bold text-highlighted">바로공방</p></div>
      </div>
      <p class="mt-[0.75em] text-[0.6875em] text-toned">세금계산서 발행 요청이 도착했어요</p>
      <div class="mt-[0.75em] grid grid-cols-2 gap-[0.4em] text-[0.6875em] font-semibold">
        <span class="rounded-[0.5em] py-[0.45em] text-center text-toned ring-1 ring-default">반려</span>
        <span class="rounded-[0.5em] bg-primary py-[0.45em] text-center text-inverted">승인</span>
      </div>
    </div>
  </IllustStage>
</template>
