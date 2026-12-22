<script setup lang="ts">
/** 카드3 · 공급받는자가 작성하는 역발행 — 스타일: r12 그대로. 구성: 설계서 REF-140(공급받는자 작성 중 → 역발행 요청 → 공급자 승인). */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 25 })
</script>

<template>
  <IllustStage :ratio="ratio" :units="units" label="공급받는자가 작성한 세금계산서를 역발행 요청하고 공급자가 승인하는 흐름">
    <IllustR12App system="공급받는자" :menu="['대시보드', '세금계산서', '거래처', '설정']" title="세금계산서 작성" sub="역발행 · 공급받는자 작성 중">
      <div class="mt-[0.5em] w-[62%]">
        <div class="grid grid-cols-2 gap-[0.35em]">
          <div class="rounded-[0.45em] border border-[#eef0f4] px-[0.45em] py-[0.3em]"><p class="text-[0.375em] text-[#a3abb9]">공급자</p><p class="font-mono text-[0.4375em] text-[#8f98a8]">123-45-67890</p></div>
          <div class="rounded-[0.45em] border border-[#d6e2ff] bg-[#f7f9ff] px-[0.45em] py-[0.3em]"><p class="text-[0.375em] text-[#5b7fd6]">공급받는자</p><p class="text-[0.4375em] font-semibold text-[#3a4152]">새봄유통</p></div>
        </div>
        <div class="mt-[0.35em] grid grid-cols-2 gap-[0.35em]">
          <div v-for="f in [['공급가액', '860,000'], ['세액', '86,000']]" :key="f[0]" class="rounded-[0.45em] border border-[#eef0f4] px-[0.45em] py-[0.3em]"><p class="text-[0.375em] text-[#a3abb9]">{{ f[0] }}</p><p class="text-[0.4375em] font-semibold tabular-nums text-[#5b6473]">{{ f[1] }}</p></div>
        </div>
        <div class="mt-[0.45em] inline-flex items-center gap-[0.3em] rounded-[0.5em] bg-white px-[0.7em] py-[0.35em] shadow-[0_0_0_1px_rgb(41_98_255/.3)]">
          <UIcon name="i-tabler-send" class="size-[0.75em] text-[#2962ff]" /><span class="text-[0.4375em] font-bold text-[#2962ff]">역발행 요청</span>
        </div>
      </div>
    </IllustR12App>
    <!-- 팝업: 공급자 승인 (강조색은 승인 버튼 한 곳) -->
    <div class="r11-float absolute right-[4%] bottom-[8%] w-[38%] rounded-[0.95em] px-[0.8em] py-[0.7em]">
      <div class="flex items-center gap-[0.5em]">
        <span class="grid size-[1.7em] shrink-0 place-items-center rounded-full bg-[#f1f3f7] text-[#5b6473]"><UIcon name="i-tabler-user" class="size-[1em]" /></span>
        <div>
          <p class="text-[0.625em] font-bold text-[#1b2130]">공급자</p>
          <p class="text-[0.4375em] text-[#8f98a8]">역발행 요청 1건</p>
        </div>
      </div>
      <div class="r11-accent mt-[0.55em] flex items-center justify-center gap-[0.3em] rounded-[0.55em] py-[0.42em] text-white">
        <UIcon name="i-tabler-check" class="size-[0.8em]" /><span class="text-[0.5625em] font-bold">승인</span>
      </div>
    </div>
  </IllustStage>
</template>

<style src="../r11/r11.css"></style>
