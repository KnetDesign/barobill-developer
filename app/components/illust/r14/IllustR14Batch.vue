<script setup lang="ts">
/** 카드2 · 여러 거래처 세금계산서 일괄 발행 — 스타일: r12 그대로. 구성: 설계서 REF-139(월말 정산 칩 → 서식 묶음 → 일괄 발행 버튼). */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 25 })
const list = [['가나상사', true], ['다온물산', true], ['새봄유통', true], ['한결테크', false], ['누리푸드', false]] as const
</script>

<template>
  <IllustStage :ratio="ratio" :units="units" label="월말 정산에서 거래처 세 곳의 세금계산서를 묶어 한 번에 발행하는 흐름">
    <IllustR12App system="정산 시스템" :menu="['대시보드', '정산', '매출', '거래처', '리포트', '설정']" title="11월 거래처별 정산" sub="마감 기준 · 11월 30일">
      <div class="mt-[0.5em] w-[38%] rounded-[0.5em] border border-[#eef0f4] px-[0.5em] py-[0.35em]">
        <p class="text-[0.375em] text-[#a3abb9]">정산 거래처</p><p class="text-[0.625em] font-bold text-[#5b6473]">24곳</p>
      </div>
      <div class="mt-[0.45em]">
        <div v-for="l in list" :key="l[0]" class="flex h-[1.45em] items-center gap-[0.45em] border-b border-[#f2f3f6]">
          <span class="grid size-[0.7em] place-items-center rounded-[0.18em]" :class="l[1] ? 'bg-[#8fa9ef] text-white' : 'ring-1 ring-[#dfe3ea]'"><UIcon v-if="l[1]" name="i-tabler-check" class="size-[0.6em]" /></span>
          <span class="text-[0.4375em] text-[#8f98a8]">{{ l[0] }}</span>
        </div>
      </div>
    </IllustR12App>
    <!-- 팝업: 월말 정산 → 서식 묶음 → 일괄 발행 -->
    <div class="r11-float absolute top-[20%] right-[4%] w-[50%] rounded-[1em] px-[0.85em] pt-[0.7em] pb-[0.75em]">
      <div class="flex items-center gap-[0.35em]">
        <span class="grid size-[1.25em] place-items-center rounded-full bg-[#f1f3f7] text-[#5b6473]"><UIcon name="i-tabler-calendar-event" class="size-[0.75em]" /></span>
        <span class="text-[0.625em] font-bold text-[#1b2130]">월말 정산</span>
        <span class="ml-auto text-[0.4375em] text-[#a3abb9]">11월 마감분</span>
      </div>
      <!-- 서식 묶음 -->
      <div class="relative mt-[0.75em]">
        <div class="absolute -top-[0.5em] right-[8%] left-[8%] h-[2em] rounded-[0.6em] bg-[#f4f5f8] shadow-[0_0_0_1px_rgb(15_23_42/.06)]" />
        <div class="absolute -top-[0.25em] right-[4%] left-[4%] h-[2em] rounded-[0.6em] bg-[#f9fafb] shadow-[0_0_0_1px_rgb(15_23_42/.06)]" />
        <div class="relative rounded-[0.6em] bg-white px-[0.6em] py-[0.45em] shadow-[0_0_0_1px_rgb(15_23_42/.07),0_4px_10px_-6px_rgb(15_23_42/.2)]">
          <div class="flex items-baseline justify-between"><span class="text-[0.5em] font-semibold text-[#1b2130]">세금계산서</span><span class="text-[0.4375em] font-bold text-[#2962ff]">3건</span></div>
          <p class="mt-[0.15em] text-[0.4375em] text-[#8f98a8]">가나상사 · 다온물산 · 새봄유통</p>
        </div>
      </div>
      <div class="r11-accent mt-[0.65em] flex items-center justify-center gap-[0.35em] rounded-[0.55em] py-[0.45em] text-white">
        <UIcon name="i-tabler-send" class="size-[0.8em]" /><span class="text-[0.5625em] font-bold">3건 일괄 발행</span>
      </div>
    </div>
  </IllustStage>
</template>

<style src="../r11/r11.css"></style>
