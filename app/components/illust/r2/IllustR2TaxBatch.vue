<script setup lang="ts">
/** 1-1 02 카드2 · 여러 거래처 세금계산서 일괄 발행 — REF-139: 월말 정산 알약 · 겹친 세금계산서 묶음 · 일괄 발행 버튼. */
withDefaults(defineProps<{ chip?: string, button?: string, count?: string }>(), { chip: '월말 정산', button: '일괄 발행', count: '24' })
</script>

<template>
  <IllustR2Stage :label="`${chip}에 여러 거래처 세금계산서를 묶어 한 번에 발행하는 모습`">
    <span class="r2-shadow-sm absolute top-[5%] left-1/2 flex -translate-x-1/2 items-center gap-[0.5em] rounded-full bg-white py-[0.45em] pr-[1.2em] pl-[0.5em]">
      <span class="r2-blue grid size-[1.7em] place-items-center rounded-full text-white"><UIcon name="i-tabler-calendar-event" class="size-[1em]" /></span>
      <span class="text-[0.8125em] font-bold whitespace-nowrap text-[#1b2333]">{{ chip }}</span>
    </span>
    <div class="absolute top-[27%] left-1/2 w-[52%] -translate-x-1/2">
      <div class="absolute inset-x-[10%] -top-[1.3em] h-[4em] rounded-[0.9em] bg-[#d9e4fc]" />
      <div class="r2-shadow-sm absolute inset-x-[5%] -top-[0.65em] h-[4em] rounded-[0.9em] bg-[#f1f5ff] ring-1 ring-[#dfe7fa]" />
      <IllustR2Invoice class="relative" />
      <span class="r2-blue r2-shadow-sm absolute -top-[1.2em] -right-[1.1em] grid h-[2.2em] min-w-[2.2em] place-items-center rounded-full px-[0.5em] text-[0.8125em] font-extrabold text-white ring-[0.15em] ring-white">{{ count }}</span>
    </div>
    <span class="absolute top-[87%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-[1.1em]"><IllustR2Button :label="button" icon="i-tabler-send" /></span>
  </IllustR2Stage>
</template>
