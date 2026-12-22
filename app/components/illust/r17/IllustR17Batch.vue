<script setup lang="ts">
/** 카드2 · 여러 거래처 세금계산서 일괄 발행 — 형태: REF-139(월말 정산 칩 → 서식 묶음 → 일괄 발행 버튼). 디자인·색: ref3만. */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 26 })
</script>

<template>
  <div class="relative size-full overflow-hidden">
    <IllustStage :ratio="ratio" :units="units" label="월말 정산에서 여러 거래처 세금계산서를 묶어 한 번에 일괄 발행하는 흐름">
      <div class="r3-dots absolute inset-0" />
      <!-- 월말 정산 칩 -->
      <span class="r3-chip absolute top-[5%] left-1/2 inline-flex -translate-x-1/2 items-center gap-[0.5em] rounded-[0.75em] bg-white px-[0.95em] py-[0.55em]">
        <UIcon name="i-tabler-calendar-event" class="size-[1.15em] text-[#5b6578]" /><span class="text-[0.875em] font-medium text-[#3a4252]">11월 월말 정산</span>
      </span>
      <!-- 서식 묶음 -->
      <div class="absolute top-[30%] left-1/2 w-[52%] -translate-x-1/2">
        <div class="r3-chip absolute -top-[1em] right-[9%] left-[9%] h-[3em] rounded-[0.9em] bg-white" />
        <div class="r3-chip absolute -top-[0.5em] right-[4.5%] left-[4.5%] h-[3em] rounded-[0.9em] bg-white" />
        <div class="r3-chip relative rounded-[0.9em] bg-white px-[1em] py-[0.7em]">
          <div class="flex items-center gap-[0.5em]"><UIcon name="i-tabler-file-invoice" class="size-[1.15em] text-[#5b6578]" /><span class="text-[0.875em] font-semibold text-[#3a4252]">세금계산서</span><span class="ml-auto rounded-full bg-[#e8efff] px-[0.6em] py-[0.1em] text-[0.75em] font-semibold text-primary">3건</span></div>
          <div class="mt-[0.45em] flex gap-[0.35em]">
            <span v-for="n in ['가나상사', '다온물산', '새봄유통']" :key="n" class="rounded-[0.5em] bg-[#f1f3f7] px-[0.5em] py-[0.2em] text-[0.6875em] font-medium text-[#5b6578]">{{ n }}</span>
          </div>
        </div>
      </div>
      <!-- 주인공: 일괄 발행 -->
      <span class="r3-tag absolute bottom-[8%] left-1/2 inline-flex -translate-x-1/2 items-center gap-[0.6em] rounded-[0.8em] px-[1.3em] py-[0.75em] text-white">
        <UIcon name="i-tabler-send" class="size-[1.35em]" />
        <span class="text-[1.0625em] font-semibold whitespace-nowrap">일괄 발행</span>
      </span>
    </IllustStage>
  </div>
</template>

<style src="../r15/r15.css"></style>
