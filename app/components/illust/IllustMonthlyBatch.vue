<script setup lang="ts">
/** 1-1 02 카드2 · 월말 일괄 발행 — 달력(말일 강조) + 겹친 세금계산서 묶음 + '일괄 발행' 칩 */
const days = Array.from({ length: 21 }, (_, i) => i)
</script>

<template>
  <IllustStage label="월말에 여러 거래처의 세금계산서를 한 번에 발행하는 모습">
    <div class="illust-float absolute top-[8%] left-[5%] w-[46%] overflow-hidden rounded-[0.875em] bg-default ring-1 ring-default">
      <div class="flex items-center justify-between bg-primary px-[1em] py-[0.55em] text-inverted">
        <span class="text-[0.875em] font-bold">월말 정산</span><UIcon name="i-tabler-calendar-month" class="size-[1.1em]" />
      </div>
      <div class="grid grid-cols-7 gap-[0.3em] p-[0.8em]">
        <i v-for="d in days" :key="d" class="grid aspect-square place-items-center rounded-[0.3em]" :class="d === 20 ? 'bg-primary text-inverted' : 'bg-muted'">
          <UIcon v-if="d === 20" name="i-tabler-check" class="size-[0.9em]" />
        </i>
      </div>
    </div>
    <div class="absolute top-[18%] right-[6%] w-[44%]">
      <IllustInvoice compact class="absolute inset-x-0 top-0 translate-x-[12%] -translate-y-[12%] opacity-60" />
      <IllustInvoice compact class="absolute inset-x-0 top-0 translate-x-[6%] -translate-y-[6%] opacity-80" />
      <IllustInvoice compact class="relative" />
    </div>
    <IllustChip label="일괄 발행" icon="i-tabler-send" size="lg" class="absolute bottom-[16%] left-[10%]" />
  </IllustStage>
</template>
