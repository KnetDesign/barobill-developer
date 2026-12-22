<script setup lang="ts">
/** 카드5 · API 재판매로 수익 창출 — 스타일: r12 그대로. 구성: 설계서 REF-142(API · 상승 막대·화살표 · + 수익화). 동전은 뺌. */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 264 / 176, units: 20 })
const bars = [32, 46, 62, 88]
</script>

<template>
  <IllustStage :ratio="ratio" :units="units" label="API 재판매로 월별 수익이 계단처럼 오르는 모습">
    <IllustR12App system="판매 관리" :menu="['대시보드', '상품', '정산', '고객', '설정']" :active="2" title="API 판매 정산" sub="2026.11 · 판매단가 직접 설정">
      <div class="mt-[0.45em] grid grid-cols-3 gap-[0.3em]">
        <div v-for="k in ['판매 매출', '원가', '마진']" :key="k" class="rounded-[0.45em] border border-[#eef0f4] px-[0.4em] py-[0.3em]"><p class="text-[0.375em] text-[#a3abb9]">{{ k }}</p><i class="mt-[0.25em] block h-[0.3em] w-[70%] rounded-full bg-[#eceff4]" /></div>
      </div>
    </IllustR12App>
    <!-- 팝업: API → 상승 막대 → + 수익화 -->
    <div class="r11-float absolute bottom-[6%] left-[14%] w-[66%] rounded-[0.95em] px-[0.8em] pt-[0.6em] pb-[0.55em]">
      <div class="flex items-center justify-between">
        <span class="inline-flex items-center gap-[0.3em]"><span class="grid size-[1.2em] place-items-center rounded-[0.35em] bg-[#f1f3f7] text-[#2962ff]"><UIcon name="i-tabler-code" class="size-[0.75em]" /></span><span class="text-[0.5em] font-bold text-[#1b2130]">API 재판매</span></span>
        <span class="inline-flex items-center gap-[0.15em] rounded-full bg-[#eef3ff] px-[0.5em] py-[0.12em] text-[0.4375em] font-bold text-[#2962ff]"><UIcon name="i-tabler-trending-up" class="size-[1.1em]" />+ 수익화</span>
      </div>
      <div class="relative mt-[0.5em] flex h-[3em] items-end gap-[10%] px-[4%]">
        <div v-for="(b, i) in bars" :key="i" class="flex-1 rounded-t-[0.35em]" :class="i === bars.length - 1 ? 'r11-accent' : 'bg-[linear-gradient(180deg,#e9effd,#dde6fb)] shadow-[0_0_0_1px_rgb(41_98_255/.12)]'" :style="{ height: b + '%' }" />
        <svg viewBox="0 0 100 40" preserveAspectRatio="none" class="pointer-events-none absolute inset-0 size-full overflow-visible" fill="none" aria-hidden="true">
          <path d="M6 30 C 30 28, 60 18, 94 2" stroke="#7fa0f5" stroke-width="1.3" stroke-linecap="round" vector-effect="non-scaling-stroke" />
        </svg>
      </div>
      <div class="mt-[0.2em] flex justify-around border-t border-[#f2f3f6] pt-[0.2em] text-[0.375em] text-[#b4bbc7]"><span>8월</span><span>9월</span><span>10월</span><span>11월</span></div>
    </div>
  </IllustStage>
</template>

<style src="../r11/r11.css"></style>
