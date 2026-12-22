<script setup lang="ts">
/** 1-1 02 카드3 · 공급받는자가 작성하는 역발행 — REF-140(공급받는자 작성 → 역발행 요청 → 공급자 승인) + REF-135(단계). 커서 없음. */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 30 })
</script>

<template>
  <IllustStage :ratio="ratio" :units="units" label="공급받는자가 세금계산서를 작성해 역발행을 요청하고 공급자가 승인하는 모습">
    <IllustR10Ambient glow="45% 50%" grid="dots" />
    <!-- 왼쪽: 공급받는자 작성 창 -->
    <div class="r10-rim absolute top-[8%] left-[4%] w-[58%] rounded-[1.1em] p-[0.3em]">
      <div class="r10-in rounded-[0.85em] px-[0.85em] pt-[0.75em] pb-[1.5em]">
        <div class="flex items-center gap-[0.5em]">
          <span class="r10-blue grid size-[1.5em] place-items-center rounded-[0.45em] text-white"><UIcon name="i-tabler-file-pencil" class="size-[0.9em]" /></span>
          <span class="text-[0.75em] font-bold text-[#1c2230]">공급받는자</span>
          <span class="ml-auto rounded-full bg-[#eef3ff] px-[0.55em] py-[0.12em] text-[0.5em] font-semibold text-[#2962ff]">작성 중</span>
        </div>
        <i class="mt-[0.7em] block h-[0.45em] w-[46%] rounded-full bg-[linear-gradient(90deg,#2962ff,#5b9bff)]" />
        <div class="mt-[0.5em] grid grid-cols-2 gap-[0.4em]">
          <div class="rounded-[0.4em] bg-[#fff1f2] p-[0.45em] ring-1 ring-[#fecdd3]"><i class="block h-[0.3em] w-[55%] rounded-full bg-[#fb7185]/70" /><i class="mt-[0.3em] block h-[0.3em] w-[80%] rounded-full bg-[#fecdd3]" /></div>
          <div class="rounded-[0.4em] bg-[#eef3ff] p-[0.45em] ring-1 ring-[#c9d8ff]"><i class="block h-[0.3em] w-[55%] rounded-full bg-[#2962ff]/60" /><i class="mt-[0.3em] block h-[0.3em] w-[80%] rounded-full bg-[#c9d8ff]" /></div>
        </div>
        <div class="mt-[0.45em] flex gap-[0.4em]">
          <div class="flex-1 rounded-[0.4em] bg-white p-[0.4em] ring-[0.12em] ring-[#2962ff]"><i class="block h-[0.32em] w-[70%] rounded-full bg-[#2962ff]" /></div>
          <i class="r10-sk mt-[0.45em] h-[0.3em] flex-1 bg-[#e8ebf1]" />
        </div>
      </div>
      <span class="r10-blue absolute top-[30%] -right-[0.6em] grid size-[1.7em] place-items-center rounded-full text-white shadow-[0_0_0_0.18em_#fff]"><UIcon name="i-tabler-pencil" class="size-[0.95em]" /></span>
    </div>
    <!-- 역발행 요청(아래 칩) -->
    <div class="r10-blue absolute top-[70%] left-[26%] flex items-center gap-[0.45em] rounded-full px-[1em] py-[0.48em] text-white">
      <UIcon name="i-tabler-send" class="size-[0.95em]" /><span class="text-[0.6875em] font-bold whitespace-nowrap">역발행 요청</span>
    </div>
    <!-- 화살표 -->
    <svg viewBox="0 0 341 213" class="absolute inset-0 size-full" fill="none" aria-hidden="true">
      <defs><linearGradient id="r10r-a" x1="180" x2="250" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#9cc0ff" /><stop offset="1" stop-color="#2962ff" /></linearGradient></defs>
      <path d="M176 158 C 206 158, 222 146, 230 120" stroke="url(#r10r-a)" stroke-width="3" stroke-linecap="round" />
      <path d="M222 124 L231 116 L236 127" stroke="#2962ff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    <!-- 오른쪽: 공급자 승인 -->
    <div class="r10-rim absolute top-[20%] right-[4%] w-[26%] rounded-[1em] p-[0.28em]">
      <div class="r10-in rounded-[0.78em] px-[0.6em] pt-[0.8em] pb-[0.75em] text-center">
        <span class="mx-auto grid size-[2.2em] place-items-center rounded-full bg-[#eef3ff] text-[#2962ff] ring-1 ring-[#dbe5ff]"><UIcon name="i-tabler-user-filled" class="size-[1.2em]" /></span>
        <p class="mt-[0.4em] text-[0.75em] font-bold text-[#1c2230]">공급자</p>
        <span class="r10-ok mt-[0.5em] inline-flex items-center gap-[0.25em] rounded-[0.5em] px-[0.7em] py-[0.28em] text-[0.625em] font-bold text-white !shadow-[inset_0_1px_0_rgb(255_255_255/.45),0_6px_12px_-5px_rgb(16_185_129/.6)]"><UIcon name="i-tabler-check" class="size-[1.1em]" />승인</span>
      </div>
    </div>
  </IllustStage>
</template>

<style src="./r10.css"></style>
