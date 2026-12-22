<script setup lang="ts">
/** 1-1 02 카드5 · 세금계산서 API 재판매로 수익 창출 — REF-142(API 블록 → 오르는 막대 · 화살표 · '+ 수익화') + REF-137(월별 마진 상승). */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 30 })
const bars = [30, 42, 56, 72]
</script>

<template>
  <IllustStage :ratio="ratio" :units="units" label="세금계산서 API를 재판매해 수익이 달마다 늘어나는 모습">
    <IllustR10Ambient glow="60% 60%" grid="dots" />
    <div class="absolute bottom-[12%] left-[22%] h-[70%] w-[50%]">
      <div class="flex h-full items-end gap-[8%]">
        <div v-for="(h, i) in bars" :key="i" class="flex-1 rounded-t-[0.6em] rounded-b-[0.25em]" :class="i === bars.length - 1 ? 'r10-blue' : ''" :style="{ height: h + '%', background: i === bars.length - 1 ? undefined : `linear-gradient(180deg, rgb(41 98 255 / ${0.22 + i * 0.12}), rgb(41 98 255 / ${0.08 + i * 0.06}))`, boxShadow: i === bars.length - 1 ? undefined : 'inset 0 1px 0 rgb(255 255 255 / .6), inset 0 0 0 1px rgb(41 98 255 / .12)' }" />
      </div>
    </div>
    <svg viewBox="0 0 341 213" class="absolute inset-0 size-full" fill="none" aria-hidden="true">
      <defs><linearGradient id="r10s-a" x1="70" x2="270" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#9cc0ff" stop-opacity=".4" /><stop offset="1" stop-color="#2962ff" /></linearGradient></defs>
      <path d="M78 150 C 130 140, 170 118, 262 46" stroke="url(#r10s-a)" stroke-width="4" stroke-linecap="round" />
      <path d="M248 44 L264 44 L262 60" stroke="#2962ff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    <!-- API 블록 -->
    <div class="r10-blue absolute bottom-[8%] left-[6%] grid aspect-square w-[17%] place-items-center rounded-[0.9em] text-white">
      <span class="flex flex-col items-center leading-none"><UIcon name="i-tabler-code" class="size-[1.3em]" /><span class="mt-[0.15em] text-[0.75em] font-extrabold">API</span></span>
    </div>
    <!-- + 수익 -->
    <div class="r10-card absolute top-[8%] right-[4%] flex items-center gap-[0.35em] rounded-full py-[0.35em] pr-[0.8em] pl-[0.35em]">
      <span class="grid size-[1.4em] place-items-center rounded-full bg-[#e9f8f0] text-[#0f9f5a]"><UIcon name="i-tabler-trending-up" class="size-[0.9em]" /></span>
      <span class="text-[0.6875em] font-bold whitespace-nowrap text-[#0f9f5a]">+ 수익</span>
    </div>
    <!-- 동전(₩) 두 더미 -->
    <div v-for="(s, k) in [{ c: 'right-[13%] bottom-[10%]', n: 4 }, { c: 'right-[4%] bottom-[10%]', n: 2 }]" :key="k" class="absolute flex w-[9%] flex-col-reverse" :class="s.c">
      <i v-for="j in s.n" :key="j" class="-mt-[0.28em] block h-[0.6em] rounded-[50%] bg-[linear-gradient(180deg,#ffd166,#f2a516)] shadow-[inset_0_-0.12em_0_rgb(180_110_0/.35),0_0_0_1px_rgb(200_130_10/.25)]" />
    </div>
  </IllustStage>
</template>

<style src="./r10.css"></style>
