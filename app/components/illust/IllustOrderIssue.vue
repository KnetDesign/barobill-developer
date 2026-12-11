<script setup lang="ts">
/** 1-1 02 카드1 · 주문·청구 시 바로 발행 — 자사 주문 관리 화면에서 '세금계산서 발행' 버튼 → 발행된 세금계산서 */
const rows = [
  { no: 'ORD-1211-08', who: '(주)한빛유통', amt: '1,100,000', st: '결제 완료', on: true },
  { no: 'ORD-1211-07', who: '그린푸드', amt: '352,000', st: '발행 완료' },
  { no: 'ORD-1211-06', who: '(주)누리테크', amt: '2,420,000', st: '발행 완료' }
]
</script>

<template>
  <IllustStage label="주문·청구 화면에서 바로 세금계산서를 발행하는 모습">
    <IllustWindow title="주문·청구 관리" icon="i-tabler-shopping-cart" class="absolute top-[6%] left-[4%] w-[66%]">
      <div class="p-[0.8em]">
        <div class="grid grid-cols-[1.1fr_1fr_0.9fr_0.8fr] px-[0.5em] pb-[0.35em] text-[0.5em] font-semibold text-muted"><span>주문번호</span><span>거래처</span><span class="text-right">금액</span><span class="text-right">상태</span></div>
        <div v-for="r in rows" :key="r.no" class="mb-[0.3em] grid grid-cols-[1.1fr_1fr_0.9fr_0.8fr] items-center rounded-[0.45em] px-[0.5em] py-[0.45em] text-[0.5625em]" :class="r.on ? 'bg-accent-soft ring-1 ring-accent-line' : 'bg-muted'">
          <span class="font-mono text-toned">{{ r.no }}</span><span class="font-semibold text-highlighted">{{ r.who }}</span><span class="text-right tabular-nums text-default">{{ r.amt }}</span>
          <span class="text-right"><span class="rounded-full px-[0.5em] py-[0.1em] text-[0.9em] font-semibold" :class="r.on ? 'bg-default text-accent' : 'bg-default text-muted'">{{ r.st }}</span></span>
        </div>
        <div class="mt-[0.5em] flex">
          <span class="relative inline-flex items-center gap-[0.35em] rounded-[0.5em] bg-primary px-[0.8em] py-[0.45em] text-[0.6875em] font-bold text-inverted">
            <UIcon name="i-tabler-file-invoice" class="size-[1.2em]" />세금계산서 발행
            <UIcon name="i-tabler-pointer-filled" class="absolute -right-[0.9em] -bottom-[1em] size-[1.6em] text-highlighted drop-shadow" />
          </span>
        </div>
      </div>
    </IllustWindow>
    <IllustInvoice compact stamp="발행 완료" class="absolute right-[4%] bottom-[6%] w-[42%]" />
  </IllustStage>
</template>
