<script setup lang="ts">
/** 카드5 · API 재판매로 수익 창출 — 스타일: ref3(막대 + 툴팁 + 태그). 구성: 설계서 REF-137(API 판매 정산 · 월별 마진) + REF-142(상승 막대 · + 수익화). */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 264 / 176, units: 21 })
const bars = [34, 42, 40, 58, 80]
const ticks = ['7월', '8월', '9월', '10월', '11월']
</script>

<template>
  <div class="relative size-full overflow-hidden">
    <IllustStage :ratio="ratio" :units="units" label="API 재판매로 월별 마진이 오르는 막대 그래프">
      <div class="absolute inset-x-[4%] top-[30%] border-t border-dashed border-[#b9cdf8]" />
      <div class="absolute inset-x-[5%] top-[30%] bottom-[16%] flex items-end gap-[5%]">
        <div v-for="(v, i) in bars" :key="i" class="relative flex h-full flex-1 flex-col justify-end">
          <div class="rounded-[0.45em]" :class="i === bars.length - 1 ? 'r3-bar-hl' : 'r3-bar'" :style="{ height: `${v}%` }" />
          <span class="absolute -bottom-[1.6em] left-1/2 -translate-x-1/2 text-[0.6875em] font-medium" :class="i === bars.length - 1 ? 'font-semibold text-primary' : 'text-[#8a95aa]'">{{ ticks[i] }}</span>
        </div>
      </div>
      <span class="r3-tip absolute top-[20%] right-[4%] inline-flex items-center gap-[0.45em] rounded-[0.4em] px-[0.75em] py-[0.32em] text-[0.75em] font-semibold whitespace-nowrap text-white"><i class="block size-[0.45em] rounded-full bg-white" />월별 마진 + 12.4%</span>
      <span class="r3-tag absolute top-[6%] left-[5%] inline-flex items-center gap-[0.55em] rounded-[0.8em] px-[1em] py-[0.6em] text-white">
        <UIcon name="i-tabler-code" class="size-[1.2em]" />
        <span class="text-[0.9375em] font-semibold whitespace-nowrap">API 재판매</span>
      </span>
    </IllustStage>
  </div>
</template>

<style src="./r15.css"></style>
