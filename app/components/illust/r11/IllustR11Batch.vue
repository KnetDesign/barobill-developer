<script setup lang="ts">
/** 1-1 02 카드2 · 월말 세금계산서 일괄 발행 — 구성: REF-134('세금계산서 일괄 발행' 창 · 거래처 3곳 · '3건 일괄 발행') + REF-139(월말 정산 → 서식 묶음 → 일괄 발행).
    주인공: 일괄 발행 창. 뒤의 서식 두 장이 '묶음'을, 강조색은 발행 버튼 한 곳. */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 30 })
const rows = [['가나상사', '3,240,000'], ['다온물산', '2,960,000'], ['새봄유통', '1,220,000']]
</script>

<template>
  <IllustStage :ratio="ratio" :units="units" label="월말에 거래처 세 곳의 세금계산서를 한 번에 일괄 발행하는 창">
    <IllustR11Guides :x="[50]" :y="[30, 90]" />
    <!-- 뒤: 묶인 서식 두 장 -->
    <div class="r11-plate absolute top-[12%] left-1/2 h-[70%] w-[50%] -translate-x-1/2 rounded-[1.1em]" />
    <div class="r11-plate absolute top-[16%] left-1/2 h-[70%] w-[56%] -translate-x-1/2 rounded-[1.1em]" />
    <!-- 월말 정산 칩 -->
    <div class="r11-float absolute top-[8%] left-[4%] z-10 flex items-center gap-[0.4em] rounded-full py-[0.35em] pr-[0.8em] pl-[0.4em]">
      <span class="grid size-[1.4em] place-items-center rounded-full bg-[#f1f3f7] text-[#5b6473]"><UIcon name="i-tabler-calendar-event" class="size-[0.85em]" /></span>
      <span class="text-[0.5625em] font-semibold text-[#1b2130]">11월 마감</span>
    </div>
    <!-- 주인공: 일괄 발행 창 -->
    <div class="r11-float absolute top-[21%] left-1/2 w-[62%] -translate-x-1/2 rounded-[1.1em] px-[1em] pt-[0.9em] pb-[0.85em]">
      <div class="flex items-baseline justify-between">
        <p class="text-[0.6875em] font-bold text-[#1b2130]">세금계산서 일괄 발행</p>
        <p class="text-[0.5em] text-[#a3abb9]">3곳 선택</p>
      </div>
      <div class="mt-[0.55em]">
        <div v-for="r in rows" :key="r[0]" class="flex items-center gap-[0.5em] border-b border-[#f2f3f6] py-[0.42em] last:border-0">
          <span class="grid size-[1em] place-items-center rounded-[0.28em] bg-[#eef3ff] text-[#2962ff] ring-1 ring-[#d6e2ff]"><UIcon name="i-tabler-check" class="size-[0.75em]" /></span>
          <span class="text-[0.5625em] text-[#5b6473]">{{ r[0] }}</span>
          <span class="ml-auto text-[0.5625em] font-semibold tabular-nums text-[#1b2130]">{{ r[1] }}원</span>
        </div>
      </div>
      <div class="relative mt-[0.55em]">
        <div class="r11-glow absolute inset-x-[10%] -bottom-[60%] h-[120%]" />
        <div class="r11-accent relative flex items-center justify-center gap-[0.35em] rounded-[0.6em] py-[0.5em] text-white">
          <UIcon name="i-tabler-send" class="size-[0.8em]" /><span class="text-[0.625em] font-bold">3건 일괄 발행</span>
        </div>
      </div>
    </div>
  </IllustStage>
</template>

<style src="./r11.css"></style>
