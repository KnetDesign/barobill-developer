<script setup lang="ts">
/** 카드5 · 세금계산서 API 재판매로 수익 창출 — 설계서 REF-137(API 판매 정산 · 월별 마진 카드 + 선그래프) 구성.
    한 문장: "판매단가를 정해 팔고, 이용량만큼 마진이 쌓인다." 주인공: 월별 마진 카드. */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 264 / 176, units: 20 })
const pts = [[0, 40], [25, 34], [50, 37], [75, 24], [100, 8]]
const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ')
</script>

<template>
  <IllustStage :ratio="ratio" :units="units" label="API 판매 정산 화면에서 월별 마진이 오르는 모습">
    <IllustR12App system="판매 관리" :menu="['대시보드', '상품', '정산', '고객', '설정']" :active="2" title="API 판매 정산" sub="2026.11 · 판매단가 직접 설정">
      <div class="mt-[0.45em] grid grid-cols-3 gap-[0.3em]">
        <div v-for="k in ['판매 매출', '원가', '마진']" :key="k" class="rounded-[0.45em] border border-[#eef0f4] px-[0.4em] py-[0.3em]"><p class="text-[0.375em] text-[#a3abb9]">{{ k }}</p><i class="mt-[0.25em] block h-[0.3em] w-[70%] rounded-full bg-[#eceff4]" /></div>
      </div>
    </IllustR12App>
    <!-- 주인공: 월별 마진 (강조색은 그래프 선 한 곳) -->
    <div class="r11-float absolute bottom-[6%] left-[14%] w-[66%] rounded-[0.95em] px-[0.8em] pt-[0.65em] pb-[0.5em]">
      <p class="text-[0.4375em] text-[#8f98a8]">월별 마진</p>
      <div class="flex items-baseline gap-[0.4em]">
        <p class="text-[0.875em] font-extrabold tabular-nums tracking-[-0.01em] text-[#1b2130]">1,730,000<span class="text-[0.7em] font-bold">원</span></p>
        <span class="inline-flex items-center gap-[0.15em] text-[0.5em] font-bold text-[#2962ff]"><UIcon name="i-tabler-trending-up" class="size-[1.1em]" />12.4%</span>
      </div>
      <div class="relative mt-[0.25em] h-[2.6em]">
        <svg viewBox="0 0 100 44" class="absolute inset-0 size-full overflow-visible" fill="none" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="r12rs-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2962ff" stop-opacity=".2" /><stop offset="1" stop-color="#2962ff" stop-opacity="0" /></linearGradient></defs>
          <path :d="`${d} L100 44 L0 44 Z`" fill="url(#r12rs-a)" />
          <path :d="d" stroke="#2962ff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" />
        </svg>
        <span class="absolute right-0 size-[0.45em] translate-x-1/2 -translate-y-1/2 rounded-full bg-white ring-[0.12em] ring-[#2962ff]" style="top: calc(100% * 8 / 44)" />
      </div>
      <div class="mt-[0.2em] flex justify-between text-[0.375em] text-[#b4bbc7]"><span>7월</span><span>8월</span><span>9월</span><span>10월</span><span>11월</span></div>
    </div>
  </IllustStage>
</template>

<style src="../r11/r11.css"></style>
