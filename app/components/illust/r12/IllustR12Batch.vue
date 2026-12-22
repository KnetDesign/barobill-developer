<script setup lang="ts">
/** 카드2 · 여러 거래처 세금계산서 일괄 발행 — 설계서 REF-134(11월 거래처별 정산 · '세금계산서 일괄 발행' 창 · '3건 일괄 발행') 구성.
    한 문장: "월말에 거래처 여러 곳을 골라 한 번에 발행한다." 주인공: 일괄 발행 창. */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 25 })
const list = [['가나상사', true], ['다온물산', true], ['새봄유통', true], ['한결테크', false], ['누리푸드', false]] as const
const pick = [['가나상사', '3,240,000'], ['다온물산', '2,960,000'], ['새봄유통', '1,220,000']]
</script>

<template>
  <IllustStage :ratio="ratio" :units="units" label="정산 화면에서 거래처 세 곳을 골라 세금계산서를 한 번에 일괄 발행하는 창">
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
    <!-- 주인공: 일괄 발행 창 (강조색은 발행 버튼 한 곳) -->
    <div class="r11-float absolute top-[27%] right-[4%] w-[50%] rounded-[1em] px-[0.85em] pt-[0.75em] pb-[0.75em]">
      <p class="text-[0.6875em] font-bold text-[#1b2130]">세금계산서 일괄 발행</p>
      <p class="mt-[0.1em] text-[0.4375em] text-[#a3abb9]">11월 마감분 · 3곳 선택</p>
      <div class="mt-[0.45em]">
        <div v-for="p in pick" :key="p[0]" class="flex items-center gap-[0.4em] border-b border-[#f2f3f6] py-[0.36em] last:border-0">
          <span class="text-[0.5em] font-medium text-[#3a4152]">{{ p[0] }}</span>
          <span class="ml-auto text-[0.5em] font-semibold tabular-nums text-[#1b2130]">{{ p[1] }}원</span>
          <span class="relative h-[0.8em] w-[1.4em] rounded-full bg-[#2962ff]/85"><i class="absolute top-[0.1em] right-[0.1em] size-[0.6em] rounded-full bg-white shadow-[0_1px_2px_rgb(15_23_42/.2)]" /></span>
        </div>
      </div>
      <div class="r11-accent mt-[0.5em] flex items-center justify-center gap-[0.35em] rounded-[0.55em] py-[0.45em] text-white">
        <UIcon name="i-tabler-send" class="size-[0.8em]" /><span class="text-[0.5625em] font-bold">3건 일괄 발행</span>
      </div>
    </div>
  </IllustStage>
</template>

<style src="../r11/r11.css"></style>
