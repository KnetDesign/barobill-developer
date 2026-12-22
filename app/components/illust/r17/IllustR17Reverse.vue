<script setup lang="ts">
/** 카드3 · 공급받는자가 작성하는 역발행 — 형태: REF-140(공급받는자 작성 중 창·연필 → 역발행 요청 → 공급자 승인). 디자인·색: ref3만. */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 26 })
</script>

<template>
  <div class="relative size-full overflow-hidden">
    <IllustStage :ratio="ratio" :units="units" label="공급받는자가 작성한 세금계산서를 역발행 요청하고 공급자가 승인하는 흐름">
      <div class="r3-dots absolute inset-0" />
      <!-- 공급받는자 · 작성 중 (가장자리에서 잘림) -->
      <div class="r3-chip absolute top-[8%] -left-[3%] w-[60%] rounded-[1em] bg-white pt-[0.8em] pr-[1em] pb-[2.4em] pl-[1.4em]">
        <div class="flex items-center gap-[0.5em]"><UIcon name="i-tabler-file-pencil" class="size-[1.15em] text-[#5b6578]" /><span class="text-[0.875em] font-semibold text-[#3a4252]">공급받는자</span><span class="ml-auto rounded-full bg-[#e8efff] px-[0.6em] py-[0.1em] text-[0.6875em] font-semibold text-primary">작성 중</span></div>
        <div class="mt-[0.55em] grid grid-cols-2 gap-[0.4em]">
          <div class="rounded-[0.6em] bg-[#f1f3f7] px-[0.55em] py-[0.3em]"><p class="text-[0.6875em] text-[#8a95aa]">공급자</p><p class="text-[0.75em] font-semibold text-[#3a4252]">우리 회사</p></div>
          <div class="rounded-[0.6em] bg-[#f1f3f7] px-[0.55em] py-[0.3em]"><p class="text-[0.6875em] text-[#8a95aa]">공급받는자</p><p class="text-[0.75em] font-semibold text-[#3a4252]">새봄유통</p></div>
        </div>
        <div class="mt-[0.4em] w-[50%] rounded-[0.6em] bg-white px-[0.55em] py-[0.3em] ring-[0.12em] ring-primary"><p class="text-[0.75em] font-semibold tabular-nums text-[#3a4252]">860,000<i class="ml-[0.1em] inline-block h-[0.9em] w-px translate-y-[0.15em] bg-primary" /></p></div>
        <span class="r3-chip absolute -top-[0.6em] -right-[0.6em] grid size-[2em] place-items-center rounded-full bg-white"><UIcon name="i-tabler-pencil" class="size-[1em] text-[#5b6578]" /></span>
      </div>
      <!-- 연결 -->
      <svg viewBox="0 0 341 213" class="absolute inset-0 size-full" fill="none" aria-hidden="true">
        <path d="M200 158 H 262 V 122" stroke="#b9cdf8" stroke-width="1.5" stroke-dasharray="3 3" />
      </svg>
      <!-- 주인공: 역발행 요청 -->
      <span class="r3-tag absolute top-[66%] left-[24%] z-10 inline-flex items-center gap-[0.55em] rounded-[0.8em] px-[1.15em] py-[0.7em] text-white">
        <UIcon name="i-tabler-send" class="size-[1.3em]" />
        <span class="text-[1em] font-semibold whitespace-nowrap">역발행 요청</span>
      </span>
      <!-- 공급자 승인 -->
      <div class="r3-chip absolute top-[20%] right-[4%] w-[25%] rounded-[1em] bg-white px-[0.6em] pt-[0.9em] pb-[0.85em] text-center">
        <span class="mx-auto grid size-[2.3em] place-items-center rounded-full bg-[#f1f3f7] text-[#5b6578]"><UIcon name="i-tabler-user" class="size-[1.3em]" /></span>
        <p class="mt-[0.45em] text-[0.875em] font-semibold text-[#3a4252]">공급자</p>
        <span class="mt-[0.45em] inline-flex items-center gap-[0.3em] rounded-full bg-primary px-[0.8em] py-[0.3em] text-[0.75em] font-semibold text-white"><UIcon name="i-tabler-check" class="size-[1.05em]" />승인</span>
      </div>
    </IllustStage>
  </div>
</template>

<style src="../r15/r15.css"></style>
