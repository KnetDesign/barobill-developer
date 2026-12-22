<script setup lang="ts">
/** 카드5 · 세금계산서 API 재판매로 수익 창출 — 구성: 설계서 REF-142(API 블록 · 상승 막대·화살표 · + 수익화). 동전은 클립아트처럼 보여 뺌. 스타일: r12. */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 264 / 176, units: 20 })
const bars = [28, 40, 54, 72]
</script>

<template>
  <IllustStage :ratio="ratio" :units="units" label="API를 다시 판매해 수익이 계단처럼 오르는 모습">
    <IllustR11Guides :x="[50]" :y="[86]" />
    <!-- 상승 막대 -->
    <div class="absolute right-[14%] bottom-[14%] left-[30%] flex h-[66%] items-end gap-[6%]">
      <div v-for="(b, i) in bars" :key="i" class="flex-1 rounded-t-[0.45em]" :class="i === bars.length - 1 ? 'r11-accent' : 'bg-[linear-gradient(180deg,#e9effd,#dde6fb)] shadow-[0_0_0_1px_rgb(41_98_255/.12),inset_0_1px_0_#fff]'" :style="{ height: b + '%' }" />
    </div>
    <!-- 가는 상승선 -->
    <svg viewBox="0 0 264 176" class="absolute inset-0 size-full" aria-hidden="true">
      <path d="M78 118 C 120 112, 160 86, 214 34" fill="none" stroke="#7fa0f5" stroke-width="1.3" stroke-linecap="round" />
      <path d="M206 34 L215 33 L213 42" fill="none" stroke="#7fa0f5" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    <!-- API 블록 -->
    <div class="r11-float absolute bottom-[12%] left-[6%] grid size-[3.3em] place-items-center rounded-[0.85em]">
      <div class="text-center"><UIcon name="i-tabler-code" class="mx-auto size-[1.1em] text-[#2962ff]" /><p class="text-[0.5em] font-extrabold text-[#1b2130]">API</p></div>
    </div>
    <!-- + 수익화 -->
    <div class="r11-float absolute top-[8%] right-[4%] flex items-center gap-[0.3em] rounded-full py-[0.3em] pr-[0.7em] pl-[0.35em]">
      <span class="grid size-[1.2em] place-items-center rounded-full bg-[#eef3ff] text-[#2962ff]"><UIcon name="i-tabler-trending-up" class="size-[0.75em]" /></span>
      <span class="text-[0.5625em] font-bold text-[#1b2130]">+ 수익화</span>
    </div>
  </IllustStage>
</template>

<style src="../r11/r11.css"></style>
