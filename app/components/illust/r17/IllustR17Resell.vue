<script setup lang="ts">
/** 카드5 · API 재판매로 수익 창출 — 형태: REF-142(API 블록 · 상승 막대·화살표 · + 수익화 · 동전). 디자인·색: ref3만(흰 막대 + 그라데이션 막대 하나 · 이름표 · 점선). */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 264 / 176, units: 19 })
const bars = [32, 46, 62, 86]
const ticks = ['8월', '9월', '10월', '11월']
</script>

<template>
  <div class="relative size-full overflow-hidden">
    <IllustStage :ratio="ratio" :units="units" label="API 재판매로 수익이 계단처럼 오르는 모습">
      <!-- 상승 막대 -->
      <div class="absolute top-[22%] right-[24%] bottom-[18%] left-[30%] flex items-end gap-[8%]">
        <div v-for="(v, i) in bars" :key="i" class="relative flex h-full flex-1 flex-col justify-end">
          <div class="rounded-[0.45em]" :class="i === bars.length - 1 ? 'r3-bar-hl' : 'r3-bar'" :style="{ height: `${v}%` }" />
          <span class="absolute -bottom-[1.6em] left-1/2 -translate-x-1/2 text-[0.6875em] font-medium" :class="i === bars.length - 1 ? 'font-semibold text-primary' : 'text-[#8a95aa]'">{{ ticks[i] }}</span>
        </div>
      </div>
      <!-- 상승 화살표 -->
      <svg viewBox="0 0 264 176" class="absolute inset-0 size-full" fill="none" aria-hidden="true">
        <path d="M62 104 L 206 34" stroke="#b9cdf8" stroke-width="1.5" stroke-dasharray="3 3" />
      </svg>
      <!-- API 블록 -->
      <span class="r3-chip absolute bottom-[16%] left-[5%] grid size-[3.4em] place-items-center rounded-[0.9em] bg-white">
        <span class="text-center"><UIcon name="i-tabler-code" class="mx-auto size-[1.3em] text-[#5b6578]" /><span class="block text-[0.75em] font-semibold text-[#3a4252]">API</span></span>
      </span>
      <!-- 동전 -->
      <div class="absolute right-[4%] bottom-[18%] flex flex-col-reverse items-center">
        <i v-for="j in 3" :key="j" class="r3-chip -mt-[0.3em] block h-[0.75em] w-[2.3em] rounded-[50%] bg-white ring-1 ring-[#b9cdf8]" />
        <span class="r3-chip relative -mb-[0.1em] grid size-[2.3em] place-items-center rounded-full bg-white text-[0.875em] font-bold text-primary ring-1 ring-[#b9cdf8]">₩</span>
      </div>
      <!-- + 수익화 -->
      <span class="r3-tip absolute top-[8%] right-[5%] inline-flex items-center gap-[0.45em] rounded-[0.4em] px-[0.75em] py-[0.32em] text-[0.75em] font-semibold whitespace-nowrap text-white"><i class="block size-[0.45em] rounded-full bg-white" />+ 수익화</span>
    </IllustStage>
  </div>
</template>

<style src="../r15/r15.css"></style>
