<script setup lang="ts">
/** 카드3 · 공급받는자가 작성하는 역발행 — 구성: 설계서 REF-140(공급받는자 작성 중 → 역발행 요청 → 공급자 승인). 스타일: r12. */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 25 })
</script>

<template>
  <IllustStage :ratio="ratio" :units="units" label="공급받는자가 작성한 세금계산서를 역발행 요청하고 공급자가 승인하는 흐름">
    <IllustR11Guides :x="[78]" :y="[50]" />
    <!-- 공급받는자 · 작성 중 -->
    <div class="r11-plate absolute top-[10%] left-[4%] w-[56%] rounded-[1.1em] p-[0.3em]">
      <div class="r11-in rounded-[0.85em] px-[0.8em] pt-[0.65em] pb-[1.4em]">
        <div class="flex items-center gap-[0.4em]">
          <span class="grid size-[1.3em] place-items-center rounded-[0.4em] bg-[#f1f3f7] text-[#5b6473]"><UIcon name="i-tabler-file-pencil" class="size-[0.8em]" /></span>
          <span class="text-[0.5625em] font-bold text-[#1b2130]">공급받는자</span>
          <span class="ml-auto rounded-full bg-[#f1f3f7] px-[0.5em] py-[0.08em] text-[0.375em] font-semibold text-[#5b6473]">작성 중</span>
        </div>
        <div class="mt-[0.45em] grid grid-cols-2 gap-[0.3em]">
          <div class="rounded-[0.4em] border border-[#eef0f4] px-[0.4em] py-[0.28em]"><p class="text-[0.375em] text-[#a3abb9]">공급자</p><p class="font-mono text-[0.4375em] text-[#8f98a8]">123-45-67890</p></div>
          <div class="rounded-[0.4em] border border-[#d6e2ff] bg-[#f7f9ff] px-[0.4em] py-[0.28em]"><p class="text-[0.375em] text-[#5b7fd6]">공급받는자</p><p class="text-[0.4375em] font-semibold text-[#3a4152]">새봄유통</p></div>
        </div>
        <div class="mt-[0.3em] flex items-baseline justify-between rounded-[0.4em] border border-[#eef0f4] px-[0.4em] py-[0.28em]"><span class="text-[0.375em] text-[#a3abb9]">공급가액</span><span class="text-[0.4375em] font-semibold tabular-nums text-[#3a4152]">860,000</span></div>
      </div>
      <span class="absolute -top-[0.4em] -right-[0.4em] grid size-[1.4em] place-items-center rounded-full bg-white text-[#5b6473] shadow-[0_0_0_1px_rgb(15_23_42/.08),0_3px_6px_rgb(15_23_42/.12)]"><UIcon name="i-tabler-pencil" class="size-[0.75em]" /></span>
    </div>
    <!-- 역발행 요청 → 공급자 -->
    <svg viewBox="0 0 341 213" class="absolute inset-0 size-full" aria-hidden="true">
      <path class="r11-line" d="M190 146 H 270 Q 280 146 280 136 V 126" />
      <path d="M276 130 L280 124 L284 130" fill="none" stroke="#c3cad6" stroke-width="1" />
    </svg>
    <div class="r11-float absolute top-[63%] left-[37%] z-10 flex items-center gap-[0.35em] rounded-full py-[0.35em] pr-[0.75em] pl-[0.55em]">
      <UIcon name="i-tabler-send" class="size-[0.8em] text-[#2962ff]" /><span class="text-[0.5em] font-bold text-[#1b2130]">역발행 요청</span>
    </div>
    <div class="r11-float absolute top-[14%] right-[4%] w-[28%] rounded-[1em] px-[0.5em] pt-[0.8em] pb-[0.75em] text-center">
      <span class="mx-auto grid size-[2em] place-items-center rounded-full bg-[#f1f3f7] text-[#5b6473]"><UIcon name="i-tabler-user" class="size-[1.1em]" /></span>
      <p class="mt-[0.45em] text-[0.625em] font-bold text-[#1b2130]">공급자</p>
      <div class="relative mt-[0.45em] inline-block">
        <div class="r11-glow absolute -inset-[60%]" />
        <span class="r11-accent relative inline-flex items-center gap-[0.2em] rounded-full px-[0.75em] py-[0.25em] text-white"><UIcon name="i-tabler-check" class="size-[0.75em]" /><span class="text-[0.5em] font-bold">승인</span></span>
      </div>
    </div>
  </IllustStage>
</template>

<style src="../r11/r11.css"></style>
