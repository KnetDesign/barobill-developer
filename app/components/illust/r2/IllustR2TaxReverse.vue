<script setup lang="ts">
/** 1-1 02 카드3 · 공급받는자가 작성하는 역발행 — REF-140: 공급받는자가 양식 작성 → 역발행 요청 → 공급자 승인. */
</script>

<template>
  <IllustR2Stage label="공급받는자가 세금계산서를 작성해 역발행을 요청하고 공급자가 승인하는 모습">
    <IllustR2Window title="공급받는자" icon="i-tabler-file-pencil" tag="작성 중" tag-tone="accent" class="absolute top-[12%] left-[5%] w-[58%]">
      <div class="relative px-[1em] pt-[0.9em] pb-[2.6em]">
        <IllustR2Invoice :shadow="false" active="buyer" />
        <span class="r2-blue r2-shadow-sm absolute top-[0.3em] right-[0.5em] grid size-[1.9em] place-items-center rounded-full text-white ring-[0.15em] ring-white"><UIcon name="i-tabler-pencil" class="size-[1em]" /></span>
      </div>
    </IllustR2Window>
    <span class="absolute top-[77%] left-[46%] -translate-x-1/2 -translate-y-1/2"><IllustR2Button label="역발행 요청" icon="i-tabler-send" cursor /></span>
    <div class="r2-shadow absolute top-[24%] right-[5%] flex w-[24%] flex-col items-center rounded-[1.1em] bg-white px-[0.9em] pt-[1.1em] pb-[1em]">
      <span class="r2-blue grid size-[2.4em] place-items-center rounded-full text-white"><UIcon name="i-tabler-user-filled" class="size-[1.3em]" /></span>
      <span class="mt-[0.45em] text-[0.8125em] font-bold text-[#1b2333]">공급자</span>
      <IllustR2Button label="승인" icon="i-tabler-check" tone="green" class="mt-[0.6em] w-full" />
    </div>
    <svg viewBox="0 0 160 100" class="absolute inset-0 size-full" fill="none" aria-hidden="true">
      <path d="M 110 79 C 124 80 131 79 132.6 76" stroke="#2962ff" stroke-width="1.6" stroke-linecap="round" />
      <path d="M 129.2 76.8 L 133.4 71.2 L 136 77.8 Z" fill="#2962ff" stroke="#2962ff" stroke-width="0.6" stroke-linejoin="round" />
    </svg>
  </IllustR2Stage>
</template>
