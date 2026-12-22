<script setup lang="ts">
/** 1-1 02 카드5 · API 재판매로 추가 수익 — 구성: REF-137(API 판매 정산 · 월별 마진 카드 + 선그래프) + REF-142(상승 흐름 · + 수익화).
    주인공: 월별 마진 카드. 강조색은 그래프 선 한 곳. 동전·큐브 같은 장식은 뺌. */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 30 })
const pts = [[0, 46], [25, 40], [50, 42], [75, 26], [100, 10]]
const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ')
</script>

<template>
  <IllustStage :ratio="ratio" :units="units" label="API 재판매로 월별 마진이 오르는 정산 카드">
    <IllustR11Guides :x="[50]" :y="[30]" />
    <!-- 뒤: API 판매 정산 표 (물러남) -->
    <div class="r11-plate absolute top-[6%] left-[4%] h-[62%] w-[66%] rounded-[1.15em] p-[0.32em]">
      <div class="r11-in h-full rounded-[0.9em] px-[0.8em] pt-[0.7em]">
        <div class="flex items-center justify-between"><p class="text-[0.625em] font-bold text-[#1b2130]">API 판매 정산</p><span class="text-[0.4375em] text-[#a3abb9]">2026.11</span></div>
        <div class="mt-[0.5em] grid grid-cols-3 gap-[0.35em] opacity-70">
          <div v-for="k in ['판매 매출', '원가', '마진']" :key="k" class="rounded-[0.45em] border border-[#eef0f4] px-[0.45em] py-[0.35em]"><p class="text-[0.4375em] text-[#a3abb9]">{{ k }}</p><i class="mt-[0.3em] block h-[0.3em] w-[70%] rounded-full bg-[#eceff4]" /></div>
        </div>
      </div>
    </div>
    <!-- 주인공: 월별 마진 -->
    <div class="r11-float absolute right-[4%] bottom-[6%] w-[70%] rounded-[1.05em] px-[0.9em] pt-[0.75em] pb-[0.55em]">
      <div class="flex items-start justify-between">
        <div>
          <p class="text-[0.5em] text-[#8f98a8]">월별 마진</p>
          <p class="mt-[0.1em] text-[0.875em] font-extrabold tabular-nums tracking-[-0.01em] text-[#1b2130]">1,730,000<span class="text-[0.7em] font-bold">원</span></p>
        </div>
        <span class="mt-[0.2em] inline-flex items-center gap-[0.15em] rounded-full bg-[#ecfdf5] px-[0.45em] py-[0.12em] text-[0.5em] font-bold text-[#059669]"><UIcon name="i-tabler-trending-up" class="size-[1.1em]" />12.4%</span>
      </div>
      <svg viewBox="-4 0 108 52" class="mt-[0.3em] h-[3.2em] w-full overflow-visible" fill="none" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="r11rs-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2962ff" stop-opacity=".22" /><stop offset="1" stop-color="#2962ff" stop-opacity="0" /></linearGradient>
        </defs>
        <path :d="`${d} L100 52 L0 52 Z`" fill="url(#r11rs-a)" />
        <path :d="d" stroke="#2962ff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" />
        
      </svg>
      <span class="absolute right-[0.9em] size-[0.45em] translate-x-1/2 rounded-full bg-white ring-[0.12em] ring-[#2962ff]" style="top: calc(0.75em + 2.12em + 0.3em + 3.2em * 10 / 52 - 0.225em)" />
      <div class="flex justify-between text-[0.4375em] text-[#b4bbc7]"><span>7월</span><span>8월</span><span>9월</span><span>10월</span><span>11월</span></div>
    </div>
  </IllustStage>
</template>

<style src="./r11.css"></style>
