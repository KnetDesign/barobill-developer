<script setup lang="ts">
/** 카드2 · 여러 거래처 세금계산서 일괄 발행 — 형태: 설계서 REF-139(월말 정산 칩 → 서식 묶음 → 일괄 발행 버튼). 디자인: ref3. */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 30 })
</script>

<template>
  <div class="relative size-full overflow-hidden">
    <IllustStage :ratio="ratio" :units="units" label="월말 정산에서 여러 거래처 세금계산서 서식을 묶어 한 번에 일괄 발행하는 흐름">
      <div class="r3-dots absolute inset-0" />
      <!-- 월말 정산 칩 -->
      <span class="r3-chip absolute top-[6%] left-1/2 inline-flex -translate-x-1/2 items-center gap-[0.5em] rounded-full bg-white py-[0.45em] pr-[1em] pl-[0.5em]">
        <span class="grid size-[1.6em] place-items-center rounded-full bg-[#e8efff] text-primary"><UIcon name="i-tabler-calendar-event" class="size-[1em]" /></span>
        <span class="text-[0.875em] font-semibold text-[#3a4252]">11월 월말 정산</span>
      </span>
      <!-- 서식 묶음 -->
      <div class="absolute top-[27%] left-1/2 w-[48%] -translate-x-1/2">
        <div class="r3-chip absolute -top-[0.9em] right-[8%] left-[8%] h-[3em] rounded-[0.8em] bg-white" />
        <div class="r3-chip absolute -top-[0.45em] right-[4%] left-[4%] h-[3em] rounded-[0.8em] bg-white" />
        <div class="r3-chip relative rounded-[0.8em] bg-white px-[0.9em] py-[0.6em]">
          <div class="flex items-center gap-[0.45em]"><span class="r3-tag h-[0.45em] w-[40%] rounded-full" /><span class="r3-tip ml-auto rounded-[0.4em] px-[0.55em] py-[0.1em] text-[0.625em] font-semibold text-white">3건</span></div>
          <div class="mt-[0.45em] grid grid-cols-2 gap-[0.35em]">
            <div class="rounded-[0.45em] bg-[#f1efff] px-[0.45em] py-[0.28em] ring-1 ring-[#dcd6ff]"><p class="text-[0.5625em] text-[#7a6ff0]">공급자</p><p class="text-[0.625em] font-semibold text-[#3a4252]">우리 회사</p></div>
            <div class="rounded-[0.45em] bg-[#e8efff] px-[0.45em] py-[0.28em] ring-1 ring-[#c9d8ff]"><p class="text-[0.5625em] text-primary">공급받는자</p><p class="text-[0.625em] font-semibold text-[#3a4252]">거래처 3곳</p></div>
          </div>
          <p class="mt-[0.35em] border-t border-[#f1f3f7] pt-[0.3em] text-[0.625em] text-[#8a95aa]">가나상사 · 다온물산 · 새봄유통</p>
        </div>
      </div>
      <!-- 주인공: 일괄 발행 -->
      <span class="r3-tag absolute bottom-[7%] left-1/2 inline-flex -translate-x-1/2 items-center gap-[0.6em] rounded-[0.8em] px-[1.3em] py-[0.7em] text-white">
        <UIcon name="i-tabler-send" class="size-[1.3em]" />
        <span class="text-[1.0625em] font-semibold whitespace-nowrap">일괄 발행</span>
      </span>
    </IllustStage>
  </div>
</template>

<style src="../r15/r15.css"></style>
