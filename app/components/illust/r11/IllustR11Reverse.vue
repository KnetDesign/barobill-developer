<script setup lang="ts">
/** 1-1 02 카드3 · 공급자·공급받는자 정산(역발행) — 구성: REF-135(세금계산서 작성 · 역발행 서식 + 단계) + REF-140(공급받는자 작성 중 → 역발행 요청 → 공급자 승인).
    주인공: 공급자 승인. 강조색은 승인 아이콘 한 곳, 요청은 가는 선 위 흰 칩. */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 30 })
</script>

<template>
  <IllustStage :ratio="ratio" :units="units" label="공급받는자가 작성한 세금계산서를 역발행 요청하고 공급자가 승인하는 흐름">
    <IllustR11Guides :x="[73]" :y="[50]" />
    <!-- 왼쪽: 공급받는자가 작성 중인 역발행 서식 (물러남) -->
    <div class="r11-plate absolute top-1/2 left-[4%] w-[52%] -translate-y-1/2 rounded-[1.15em] p-[0.32em]">
      <div class="r11-in rounded-[0.9em] px-[0.85em] pt-[0.75em] pb-[0.7em]">
        <div class="flex items-center gap-[0.4em]">
          <p class="text-[0.625em] font-bold text-[#1b2130]">세금계산서 작성</p>
          <span class="rounded-full bg-[#f1f3f7] px-[0.5em] py-[0.1em] text-[0.4375em] font-semibold text-[#5b6473]">역발행</span>
        </div>
        <div class="mt-[0.6em] grid grid-cols-2 gap-[0.4em]">
          <div class="rounded-[0.5em] border border-[#eef0f4] px-[0.5em] py-[0.4em]"><p class="text-[0.4375em] text-[#a3abb9]">공급자</p><p class="mt-[0.15em] font-mono text-[0.5em] text-[#8f98a8]">123-45-67890</p></div>
          <div class="rounded-[0.5em] border border-[#d6e2ff] bg-[#f7f9ff] px-[0.5em] py-[0.4em]"><p class="text-[0.4375em] text-[#5b7fd6]">공급받는자 · 작성 중</p><p class="mt-[0.15em] text-[0.5625em] font-semibold text-[#1b2130]">새봄유통</p></div>
        </div>
        <div class="mt-[0.5em] grid grid-cols-[1.6fr_0.6fr_1fr_1fr] border-b border-[#eef0f4] pb-[0.3em] text-[0.4375em] text-[#b4bbc7]"><span>품목</span><span>수량</span><span class="text-right">공급가액</span><span class="text-right">세액</span></div>
        <div class="grid grid-cols-[1.6fr_0.6fr_1fr_1fr] py-[0.35em] text-[0.5em] text-[#8f98a8]"><span>수수료</span><span>1</span><span class="text-right tabular-nums">860,000</span><span class="text-right tabular-nums">86,000</span></div>
        <div class="mt-[0.2em] grid grid-cols-2 border-t border-[#f2f3f6] pt-[0.45em]">
          <div><p class="text-[0.4375em] text-[#a3abb9]">합계 공급가액</p><p class="text-[0.5625em] font-semibold tabular-nums text-[#1b2130]">860,000</p></div>
          <div><p class="text-[0.4375em] text-[#a3abb9]">합계 세액</p><p class="text-[0.5625em] font-semibold tabular-nums text-[#1b2130]">86,000</p></div>
        </div>
      </div>
    </div>
    <!-- 연결: 가는 선 + 역발행 요청 칩 -->
    <svg viewBox="0 0 341 213" class="absolute inset-0 size-full" aria-hidden="true">
      <path class="r11-line" d="M180 106.5 H 236" />
      <circle cx="236" cy="106.5" r="2.2" fill="#fff" stroke="#2962ff" stroke-width="1.2" />
    </svg>
    <div class="r11-float absolute top-1/2 left-[49%] z-10 flex -translate-y-1/2 items-center gap-[0.35em] rounded-full py-[0.38em] pr-[0.75em] pl-[0.55em]">
      <UIcon name="i-tabler-send" class="size-[0.8em] text-[#2962ff]" /><span class="text-[0.5625em] font-semibold text-[#1b2130]">역발행 요청</span>
    </div>
    <!-- 주인공: 공급자 승인 -->
    <div class="r11-float absolute top-1/2 right-[4%] w-[26%] -translate-y-1/2 rounded-[1.05em] px-[0.5em] pt-[0.95em] pb-[0.85em] text-center">
      <div class="relative mx-auto size-[2.5em]">
        <div class="r11-glow absolute -inset-[45%] top-[10%]" />
        <span class="r11-accent relative grid size-full place-items-center rounded-full text-white"><UIcon name="i-tabler-user-check" class="size-[1.25em]" /></span>
      </div>
      <p class="mt-[0.7em] text-[0.6875em] font-bold text-[#1b2130]">공급자</p>
      <p class="mt-[0.35em] inline-flex items-center gap-[0.3em] text-[0.5625em] font-medium text-[#5b6473]"><UIcon name="i-tabler-circle-check-filled" class="size-[1.15em] text-[#10b981]" />승인 완료</p>
    </div>
  </IllustStage>
</template>

<style src="./r11.css"></style>
