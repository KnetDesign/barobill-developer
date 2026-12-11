<script setup lang="ts">
/** 1-1 02 카드3 · 제휴 정산(역발행) — 플랫폼(우리 회사)이 대신 작성 → 공급자 승인 후 발행 */
</script>

<template>
  <IllustStage label="플랫폼이 세금계산서를 대신 작성하고 공급자가 승인하는 모습">
    <IllustWindow title="플랫폼(우리 회사)" icon="i-tabler-building" class="absolute top-[8%] left-[5%] h-[74%] w-[54%]">
      <div class="p-[0.9em]">
        <IllustInvoice compact title="세금계산서 작성" class="!shadow-none" />
      </div>
    </IllustWindow>
    <svg viewBox="0 0 100 60" class="absolute top-[50%] left-[46%] w-[20%] overflow-visible text-primary" fill="none">
      <path d="M4 6 C 30 58, 60 56, 92 40" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 9" />
      <path d="M82 32 L94 40 L82 48" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    <div class="illust-float absolute right-[5%] bottom-[10%] flex w-[30%] flex-col items-center rounded-[0.875em] bg-default p-[1em] ring-1 ring-default">
      <span class="grid size-[2.6em] place-items-center rounded-full bg-accent-soft text-accent"><UIcon name="i-tabler-user" class="size-[1.5em]" /></span>
      <p class="mt-[0.5em] text-[0.9375em] font-bold text-highlighted">공급자</p>
      <IllustLines :widths="[80]" class="mt-[0.5em] w-full" />
      <span class="mt-[0.75em] inline-flex w-full items-center justify-center gap-[0.35em] rounded-[0.5em] bg-primary py-[0.45em] text-[0.8125em] font-bold text-inverted"><UIcon name="i-tabler-check" class="size-[1.1em]" />승인</span>
    </div>
  </IllustStage>
</template>
