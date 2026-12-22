<script setup lang="ts">
/** 카드5 · API 재판매로 수익 창출 — 형태: 설계서 REF-142(API 블록 · 상승 막대 · 화살표 · + 수익화). 동전은 뺌. 디자인: ref3(흰 막대 + 그라데이션 막대 · 이름표). */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 264 / 176, units: 21 })
const bars = [30, 44, 60, 82]
</script>

<template>
  <div class="relative size-full overflow-hidden">
    <IllustStage :ratio="ratio" :units="units" label="API 재판매로 수익이 계단처럼 오르는 모습">
      <div class="r3-dots absolute inset-0" />
      <!-- 상승 막대 -->
      <div class="absolute top-[18%] right-[22%] bottom-[14%] left-[30%] flex items-end gap-[7%]">
        <div v-for="(v, i) in bars" :key="i" class="flex-1 rounded-[0.45em]" :class="'r3-bar-hl'" :style="{ height: `${v}%`, opacity: [0.55, 0.7, 0.85, 1][i] }" />
      </div>
      <!-- 상승 화살표 -->
      <svg viewBox="0 0 264 176" class="absolute inset-0 size-full" fill="none" aria-hidden="true">
        <path d="M70 118 C 120 112, 170 82, 222 28" stroke="#5b7cff" stroke-width="2.2" stroke-linecap="round" />
        <path d="M211 29 L223 26 L220 38" stroke="#5b7cff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      <!-- API 블록 -->
      <span class="r3-tag absolute bottom-[12%] left-[6%] grid size-[3.4em] place-items-center rounded-[0.9em] text-white">
        <span class="text-center"><UIcon name="i-tabler-code" class="mx-auto size-[1.3em]" /><span class="block text-[0.6875em] font-bold">API</span></span>
      </span>
      <!-- 동전 -->
      <div class="absolute right-[3%] bottom-[8%] flex items-end gap-[0.2em]">
        <div v-for="(n, k) in [4, 3]" :key="k" class="flex flex-col-reverse">
          <i v-for="j in n" :key="j" class="r3-chip -mt-[0.35em] block h-[0.7em] w-[1.9em] rounded-[50%] bg-white ring-1 ring-[#c9d8ff]" />
        </div>
      </div>
      <!-- + 수익화 -->
      <span class="r3-tip absolute top-[6%] right-[4%] inline-flex items-center gap-[0.45em] rounded-[0.4em] px-[0.75em] py-[0.32em] text-[0.75em] font-semibold whitespace-nowrap text-white"><i class="block size-[0.45em] rounded-full bg-white" />+ 수익화</span>
    </IllustStage>
  </div>
</template>

<style src="../r15/r15.css"></style>
