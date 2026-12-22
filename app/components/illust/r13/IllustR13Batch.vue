<script setup lang="ts">
/** 카드2 · 여러 거래처 세금계산서 일괄 발행 — 구성: 설계서 REF-139(월말 정산 칩 → 서식 묶음 → 일괄 발행 버튼). 스타일: r12. */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 25 })
</script>

<template>
  <IllustStage :ratio="ratio" :units="units" label="월말 정산에서 거래처 세 곳의 세금계산서 서식을 묶어 한 번에 발행하는 흐름">
    <IllustR11Guides :x="[50]" :y="[52]" />
    <!-- 월말 정산 칩 -->
    <div class="r11-float absolute top-[5%] left-1/2 flex -translate-x-1/2 items-center gap-[0.4em] rounded-full py-[0.3em] pr-[0.8em] pl-[0.3em]">
      <span class="grid size-[1.4em] place-items-center rounded-full bg-[#f1f3f7] text-[#5b6473]"><UIcon name="i-tabler-calendar-event" class="size-[0.85em]" /></span>
      <span class="text-[0.5625em] font-bold text-[#1b2130]">11월 월말 정산</span>
    </div>
    <!-- 서식 묶음 -->
    <div class="absolute top-[27%] left-1/2 w-[56%] -translate-x-1/2">
      <div class="r11-plate absolute -top-[0.7em] right-[8%] left-[8%] h-[3em] rounded-[0.9em]" />
      <div class="r11-plate absolute -top-[0.35em] right-[4%] left-[4%] h-[3em] rounded-[0.9em]" />
      <div class="r11-float relative rounded-[0.9em] px-[0.75em] pt-[0.6em] pb-[0.6em]">
        <div class="flex items-baseline justify-between"><p class="text-[0.5625em] font-bold text-[#1b2130]">세금계산서 3건</p><p class="text-[0.4375em] text-[#a3abb9]">11월 마감분</p></div>
        <div class="mt-[0.35em] space-y-[0.2em]">
          <div v-for="r in [['가나상사', '3,240,000'], ['다온물산', '2,960,000'], ['새봄유통', '1,220,000']]" :key="r[0]" class="flex items-center gap-[0.4em]">
            <UIcon name="i-tabler-circle-check-filled" class="size-[0.75em] text-[#8fa9ef]" />
            <span class="text-[0.4375em] text-[#5b6473]">{{ r[0] }}</span><span class="ml-auto text-[0.4375em] font-semibold tabular-nums text-[#1b2130]">{{ r[1] }}원</span>
          </div>
        </div>
      </div>
    </div>
    <!-- 일괄 발행 버튼 -->
    <div class="absolute bottom-[9%] left-1/2 -translate-x-1/2">
      <div class="r11-glow absolute -inset-x-[20%] -inset-y-[40%]" />
      <div class="r11-accent relative flex items-center gap-[0.4em] rounded-full px-[1.2em] py-[0.5em] text-white"><UIcon name="i-tabler-send" class="size-[0.85em]" /><span class="text-[0.625em] font-bold">일괄 발행</span></div>
    </div>
  </IllustStage>
</template>

<style src="../r11/r11.css"></style>
