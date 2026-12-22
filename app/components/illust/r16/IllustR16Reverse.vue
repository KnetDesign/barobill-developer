<script setup lang="ts">
/** 카드3 · 공급받는자가 작성하는 역발행 — 형태: 설계서 REF-140(공급받는자 작성 중 창 · 연필 → 역발행 요청 → 공급자 승인 카드). 디자인: ref3. */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 30 })
</script>

<template>
  <div class="relative size-full overflow-hidden">
    <IllustStage :ratio="ratio" :units="units" label="공급받는자가 작성한 세금계산서를 역발행 요청하고 공급자가 승인하는 흐름">
      <div class="r3-dots absolute inset-0" />
      <!-- 공급받는자 · 작성 중 -->
      <div class="r3-chip absolute top-[14%] left-[5%] w-[56%] rounded-[1em] bg-white px-[0.9em] pt-[0.7em] pb-[2.6em]">
        <div class="flex items-center gap-[0.45em]"><UIcon name="i-tabler-file-pencil" class="size-[1.1em] text-primary" /><span class="text-[0.8125em] font-semibold text-[#3a4252]">공급받는자</span><span class="ml-auto rounded-full bg-[#e8efff] px-[0.6em] py-[0.1em] text-[0.625em] font-semibold text-primary">작성 중</span></div>
        <div class="mt-[0.5em] space-y-[0.3em]">
          <span class="r3-tag block h-[0.45em] w-[40%] rounded-full" />
          <div class="grid grid-cols-2 gap-[0.35em]">
            <div class="rounded-[0.45em] bg-[#f1efff] px-[0.45em] py-[0.25em] ring-1 ring-[#dcd6ff]"><p class="text-[0.5625em] text-[#7a6ff0]">공급자</p><p class="text-[0.625em] font-semibold text-[#3a4252]">우리 회사</p></div>
            <div class="rounded-[0.45em] bg-[#e8efff] px-[0.45em] py-[0.25em] ring-1 ring-[#c9d8ff]"><p class="text-[0.5625em] text-primary">공급받는자</p><p class="text-[0.625em] font-semibold text-[#3a4252]">새봄유통</p></div>
          </div>
          <div class="w-[48%] rounded-[0.45em] bg-white px-[0.45em] py-[0.25em] ring-[0.12em] ring-primary"><p class="text-[0.625em] font-semibold tabular-nums text-[#3a4252]">860,000<span class="ml-[0.1em] inline-block h-[0.9em] w-px translate-y-[0.15em] bg-primary" /></p></div>
        </div>
        <span class="absolute -top-[0.6em] -right-[0.6em] grid size-[1.8em] place-items-center rounded-full bg-primary text-white ring-[0.18em] ring-white"><UIcon name="i-tabler-pencil" class="size-[0.95em]" /></span>
      </div>
      <!-- 역발행 요청 (주인공) -->
      <span class="r3-tag absolute top-[63%] left-[30%] z-10 inline-flex items-center gap-[0.55em] rounded-[0.8em] px-[1.1em] py-[0.62em] text-white">
        <UIcon name="i-tabler-send" class="size-[1.2em]" />
        <span class="text-[0.9375em] font-semibold whitespace-nowrap">역발행 요청</span>
      </span>
      <!-- 연결 -->
      <svg viewBox="0 0 341 213" class="absolute inset-0 size-full" fill="none" aria-hidden="true">
        <path d="M200 148 C 222 147, 232 133, 240 119" stroke="#5b7cff" stroke-width="1.8" stroke-linecap="round" />
        <path d="M234 123 L241 115 L245 125" stroke="#5b7cff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      <!-- 공급자 승인 -->
      <div class="r3-chip absolute top-[31%] right-[5%] w-[24%] rounded-[1em] bg-white px-[0.6em] pt-[0.8em] pb-[0.75em] text-center">
        <span class="mx-auto grid size-[2.1em] place-items-center rounded-full bg-[#e8efff] text-primary"><UIcon name="i-tabler-user" class="size-[1.2em]" /></span>
        <p class="mt-[0.4em] text-[0.8125em] font-semibold text-[#3a4252]">공급자</p>
        <span class="mt-[0.4em] inline-flex items-center gap-[0.25em] rounded-full bg-primary px-[0.75em] py-[0.25em] text-[0.6875em] font-semibold text-white"><UIcon name="i-tabler-check" class="size-[1em]" />승인</span>
      </div>
    </IllustStage>
  </div>
</template>

<style src="../r15/r15.css"></style>
