<script setup lang="ts">
/** 카드3 · 공급받는자가 작성하는 역발행 — 형태: REF-140. 보이는 글자: 공급받는자 · 작성 중 · 역발행 요청 · 공급자 · 승인. 서식 내용은 막대. 디자인·색: ref3. */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 26 })
</script>

<template>
  <div class="relative size-full overflow-hidden">
    <IllustStage :ratio="ratio" :units="units" label="공급받는자가 작성한 세금계산서를 역발행 요청하고 공급자가 승인하는 흐름">
      <div class="r3-dots absolute inset-0" />
      <div class="r3-chip absolute top-[8%] -left-[3%] w-[60%] rounded-[1em] bg-white pt-[0.8em] pr-[1em] pb-[2.4em] pl-[1.4em]">
        <div class="flex items-center gap-[0.5em]"><UIcon name="i-tabler-file-pencil" class="size-[1.15em] text-[#5b6578]" /><span class="text-[0.875em] font-semibold text-[#3a4252]">공급받는자</span><span class="ml-auto rounded-full bg-[#e8efff] px-[0.6em] py-[0.1em] text-[0.6875em] font-semibold text-primary">작성 중</span></div>
        <i class="sk-b mt-[0.6em] h-[0.45em] w-[46%] bg-primary" />
        <div class="mt-[0.5em] grid grid-cols-2 gap-[0.4em]">
          <div class="rounded-[0.6em] bg-[#f1f3f7] p-[0.5em]"><i class="sk h-[0.38em] w-[60%] bg-[#d5dbe5]" /><i class="sk mt-[0.32em] h-[0.38em] w-[85%]" /></div>
          <div class="rounded-[0.6em] bg-[#e8efff] p-[0.5em]"><i class="sk-b h-[0.38em] w-[60%] bg-[#9db8ff]" /><i class="sk-b mt-[0.32em] h-[0.38em] w-[85%]" /></div>
        </div>
        <div class="mt-[0.45em] flex items-center gap-[0.4em]">
          <div class="w-[46%] rounded-[0.55em] bg-white px-[0.5em] py-[0.42em] ring-[0.12em] ring-primary"><span class="flex items-center gap-[0.2em]"><i class="sk-b h-[0.38em] w-[60%] bg-primary" /><i class="h-[0.85em] w-px bg-primary" /></span></div>
          <i class="sk h-[0.38em] flex-1" />
        </div>
        <span class="r3-chip absolute -top-[0.6em] -right-[0.6em] grid size-[2em] place-items-center rounded-full bg-white"><UIcon name="i-tabler-pencil" class="size-[1em] text-[#5b6578]" /></span>
      </div>
      <svg viewBox="0 0 341 213" class="absolute inset-0 size-full" fill="none" aria-hidden="true">
        <path d="M200 158 H 262 V 122" stroke="#b9cdf8" stroke-width="1.5" stroke-dasharray="3 3" />
      </svg>
      <span class="r3-tag absolute top-[66%] left-[24%] z-10 inline-flex items-center gap-[0.55em] rounded-[0.8em] px-[1.15em] py-[0.7em] text-white">
        <UIcon name="i-tabler-send" class="size-[1.3em]" /><span class="text-[1em] font-semibold whitespace-nowrap">역발행 요청</span>
      </span>
      <div class="r3-chip absolute top-[20%] right-[4%] w-[25%] rounded-[1em] bg-white px-[0.6em] pt-[0.9em] pb-[0.85em] text-center">
        <span class="mx-auto grid size-[2.3em] place-items-center rounded-full bg-[#f1f3f7] text-[#5b6578]"><UIcon name="i-tabler-user" class="size-[1.3em]" /></span>
        <p class="mt-[0.45em] text-[0.875em] font-semibold text-[#3a4252]">공급자</p>
        <span class="mt-[0.45em] inline-flex items-center gap-[0.3em] rounded-full bg-primary px-[0.8em] py-[0.3em] text-[0.75em] font-semibold text-white"><UIcon name="i-tabler-check" class="size-[1.05em]" />승인</span>
      </div>
    </IllustStage>
  </div>
</template>

<style src="../r15/r15.css"></style>
<style src="./r18.css"></style>
