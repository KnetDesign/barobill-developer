<script setup lang="ts">
/** 전자세금계산서 카드 — 가상 예시 데이터. 정보는 3단(제목 · 거래 당사자 · 합계)만, compact가 아니면 품목 1줄 추가 */
withDefaults(defineProps<{
  title?: string, stamp?: string, compact?: boolean,
  supplier?: string, buyer?: string, item?: string, total?: string
}>(), { title: '전자세금계산서', supplier: '(주)바로상사', buyer: '(주)한빛유통', item: '클라우드 이용료 12월', total: '1,100,000' })
</script>

<template>
  <div class="rounded-[0.875em] bg-default p-[1.125em] ring-1 ring-default">
    <div class="flex items-center gap-[0.5em]">
      <span class="grid size-[1.75em] place-items-center rounded-[0.5em] bg-accent-soft text-accent"><UIcon name="i-tabler-file-invoice" class="size-[1.1em]" /></span>
      <span class="text-[0.875em] font-bold text-highlighted">{{ title }}</span>
    </div>
    <dl class="mt-[1em] grid grid-cols-2 gap-x-[1em] gap-y-[0.75em] border-t border-default pt-[0.875em]">
      <div><dt class="text-[0.625em] text-muted">공급자</dt><dd class="mt-[0.15em] text-[0.75em] font-semibold text-highlighted">{{ supplier }}</dd></div>
      <div><dt class="text-[0.625em] text-muted">공급받는자</dt><dd class="mt-[0.15em] text-[0.75em] font-semibold text-highlighted">{{ buyer }}</dd></div>
      <div v-if="!compact" class="col-span-2"><dt class="text-[0.625em] text-muted">품목</dt><dd class="mt-[0.15em] text-[0.75em] text-default">{{ item }}</dd></div>
    </dl>
    <div class="mt-[0.875em] flex items-baseline justify-between border-t border-default pt-[0.75em]">
      <span class="text-[0.625em] text-muted">합계금액</span><span class="text-[0.9375em] font-bold text-highlighted tabular-nums">{{ total }}<span class="text-[0.75em] font-semibold">원</span></span>
    </div>
    <IllustChip v-if="stamp" :label="stamp" icon="i-tabler-circle-check-filled" class="absolute -top-[1em] right-[1em]" />
  </div>
</template>
