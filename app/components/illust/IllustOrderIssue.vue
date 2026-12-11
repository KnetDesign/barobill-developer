<script setup lang="ts">
/** 1-1 02 카드1 · 주문·청구 시 바로 발행 — 자사 주문 화면의 '세금계산서 발행' 버튼 → 발행된 세금계산서 */
</script>

<template>
  <IllustStage label="주문·청구 화면에서 바로 세금계산서를 발행하는 모습">
    <IllustWindow title="주문·청구" icon="i-tabler-shopping-cart" class="absolute top-[8%] left-[5%] h-[78%] w-[62%]">
      <div class="space-y-[0.5em] p-[0.9em]">
        <div v-for="(w, i) in [70, 56, 64]" :key="i" class="flex items-center gap-[0.6em] rounded-[0.5em] p-[0.45em]" :class="i === 0 ? 'bg-accent-soft ring-1 ring-accent-line' : 'bg-muted'">
          <span class="grid size-[1.6em] shrink-0 place-items-center rounded-[0.4em] bg-default text-muted"><UIcon name="i-tabler-package" class="size-[1em]" /></span>
          <IllustLines :widths="[w, w - 24]" class="flex-1" gap="0.3em" />
        </div>
        <div class="flex pt-[0.2em]">
          <span class="relative inline-flex items-center gap-[0.35em] rounded-[0.5em] bg-primary px-[0.8em] py-[0.4em] text-[0.6875em] font-bold text-inverted">
            <UIcon name="i-tabler-file-invoice" class="size-[1.2em]" />세금계산서 발행
            <UIcon name="i-tabler-pointer-filled" class="absolute -right-[0.9em] -bottom-[1em] size-[1.6em] text-highlighted drop-shadow" />
          </span>
        </div>
      </div>
    </IllustWindow>
    <IllustInvoice compact stamp="발행 완료" class="absolute right-[4%] bottom-[6%] w-[40%]" />
  </IllustStage>
</template>
