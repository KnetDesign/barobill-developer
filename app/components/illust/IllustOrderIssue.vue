<script setup lang="ts">
/** 1-1 02 카드1 · 주문·청구 시 바로 발행 — 주문 관리 화면의 '세금계산서 발행' 버튼 → 발행된 세금계산서 */
const rows = [
  { who: '(주)한빛유통', amt: '1,100,000', on: true },
  { who: '그린푸드', amt: '352,000' },
  { who: '(주)누리테크', amt: '2,420,000' }
]
</script>

<template>
  <IllustStage label="주문·청구 화면에서 바로 세금계산서를 발행하는 모습">
    <IllustWindow title="주문 · 청구 관리" icon="i-tabler-shopping-cart" class="absolute top-[6%] left-[6%] w-[60%]">
      <ul class="px-[1em] pt-[0.5em]">
        <li v-for="r in rows" :key="r.who" class="flex items-center justify-between border-b border-default py-[0.6em] last:border-0">
          <span class="flex items-center gap-[0.5em]">
            <i class="size-[0.875em] rounded-[0.25em] ring-1" :class="r.on ? 'bg-primary ring-primary' : 'ring-accented'" />
            <span class="text-[0.75em] font-semibold text-highlighted">{{ r.who }}</span>
          </span>
          <span class="text-[0.75em] text-toned tabular-nums">{{ r.amt }}원</span>
        </li>
      </ul>
      <div class="px-[1em] pt-[0.25em] pb-[1em]">
        <span class="inline-flex items-center gap-[0.35em] rounded-[0.5em] bg-primary px-[0.9em] py-[0.5em] text-[0.6875em] font-semibold text-inverted">
          <UIcon name="i-tabler-file-invoice" class="size-[1.2em]" />세금계산서 발행
        </span>
      </div>
    </IllustWindow>
    <IllustInvoice compact stamp="발행 완료" class="illust-float absolute right-[6%] bottom-[8%] w-[40%]" />
  </IllustStage>
</template>
