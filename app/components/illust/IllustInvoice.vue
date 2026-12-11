<script setup lang="ts">
/** 전자세금계산서 문서 카드 — 예시 데이터(가상 회사명·금액)로 실제 서식처럼 채운다. compact면 요약형 */
withDefaults(defineProps<{
  title?: string, stamp?: string, compact?: boolean,
  supplier?: string, buyer?: string, item?: string, amount?: string, tax?: string, total?: string, no?: string
}>(), {
  title: '전자세금계산서', supplier: '(주)바로상사', buyer: '(주)한빛유통', item: '클라우드 이용료 12월',
  amount: '1,000,000', tax: '100,000', total: '1,100,000', no: '20261211-41000022-****'
})
</script>

<template>
  <div class="illust-float rounded-[0.875em] bg-default p-[1em] ring-1 ring-default">
    <div class="flex items-center justify-between gap-[0.5em]">
      <div class="flex items-center gap-[0.5em]">
        <span class="grid size-[1.75em] place-items-center rounded-[0.5em] bg-accent-soft text-accent"><UIcon name="i-tabler-file-invoice" class="size-[1.1em]" /></span>
        <span class="text-[0.9375em] font-bold text-highlighted">{{ title }}</span>
      </div>
      <span v-if="!compact" class="rounded-[0.3em] bg-muted px-[0.5em] py-[0.15em] text-[0.5em] font-semibold text-muted">공급자 보관용</span>
    </div>
    <p v-if="!compact" class="mt-[0.4em] font-mono text-[0.5em] text-dimmed">승인번호 {{ no }}</p>
    <div class="mt-[0.75em] grid grid-cols-2 gap-[0.5em]">
      <div class="rounded-[0.5em] bg-muted px-[0.6em] py-[0.45em]"><p class="text-[0.5em] font-semibold text-muted">공급자</p><p class="mt-[0.1em] text-[0.6875em] font-bold text-highlighted">{{ supplier }}</p></div>
      <div class="rounded-[0.5em] bg-muted px-[0.6em] py-[0.45em]"><p class="text-[0.5em] font-semibold text-muted">공급받는자</p><p class="mt-[0.1em] text-[0.6875em] font-bold text-highlighted">{{ buyer }}</p></div>
    </div>
    <div v-if="!compact" class="mt-[0.75em] border-t border-default pt-[0.5em] text-[0.5625em]">
      <div class="grid grid-cols-[1fr_auto_auto] gap-x-[1.2em] gap-y-[0.35em]">
        <span class="font-semibold text-muted">품목</span><span class="text-right font-semibold text-muted">공급가액</span><span class="text-right font-semibold text-muted">세액</span>
        <span class="text-default">{{ item }}</span><span class="text-right text-default tabular-nums">{{ amount }}</span><span class="text-right text-default tabular-nums">{{ tax }}</span>
      </div>
    </div>
    <div class="mt-[0.65em] flex items-center justify-between rounded-[0.5em] bg-accent-soft px-[0.75em] py-[0.45em]">
      <span class="text-[0.625em] font-bold text-accent">합계금액</span><span class="text-[0.8125em] font-bold text-highlighted tabular-nums">{{ total }}원</span>
    </div>
    <IllustChip v-if="stamp" :label="stamp" icon="i-tabler-circle-check-filled" class="absolute -top-[0.9em] -right-[0.9em]" />
  </div>
</template>
