<script setup lang="ts">
/** 카드1 · 주문·거래 내역으로 바로 발행 — 형태: 설계서 REF-138(매출 목록 창 + 앞쪽 세금계산서 서식 카드 + 체크). 디자인: ref3(흰 칩 · 그라데이션 태그 · 점 바탕). */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 30 })
const rows = [['ORD-24118', '가나상사'], ['ORD-24119', '다온물산'], ['ORD-24120', '새봄유통'], ['ORD-24121', '한결테크'], ['ORD-24122', '누리푸드']]
</script>

<template>
  <div class="relative size-full overflow-hidden">
    <IllustStage :ratio="ratio" :units="units" label="매출 목록의 주문 한 건이 세금계산서 서식으로 발행된 모습">
      <div class="r3-dots absolute inset-0" />
      <!-- 뒤: 매출 목록 -->
      <div class="r3-chip absolute top-[8%] left-[7%] w-[56%] rounded-[1em] bg-white px-[0.9em] pt-[0.75em] pb-[0.6em]">
        <div class="flex items-center gap-[0.45em]"><UIcon name="i-tabler-list-details" class="size-[1.15em] text-primary" /><span class="text-[0.875em] font-semibold text-[#3a4252]">매출 목록</span></div>
        <div class="mt-[0.4em]">
          <div v-for="(r, i) in rows" :key="r[0]" class="flex items-center gap-[0.55em] border-t border-[#f1f3f7] py-[0.32em]">
            <UIcon name="i-tabler-shopping-cart" class="size-[0.95em]" :class="i === 2 ? 'text-primary' : 'text-[#b6bfcf]'" />
            <span class="font-mono text-[0.6875em]" :class="i === 2 ? 'font-semibold text-[#3a4252]' : 'text-[#8a95aa]'">{{ r[0] }}</span>
            <span class="ml-auto text-[0.6875em]" :class="i === 2 ? 'font-semibold text-[#3a4252]' : 'text-[#8a95aa]'">{{ r[1] }}</span>
          </div>
        </div>
      </div>
      <!-- 앞: 세금계산서 서식 (주인공) -->
      <div class="r3-chip absolute right-[6%] bottom-[9%] w-[46%] rounded-[0.9em] bg-white px-[0.9em] py-[0.7em]">
        <div class="flex items-center gap-[0.45em]"><span class="r3-tag h-[0.5em] w-[42%] rounded-full" /><span class="ml-auto text-[0.625em] font-semibold text-[#8a95aa]">세금계산서</span></div>
        <div class="mt-[0.5em] grid grid-cols-2 gap-[0.35em]">
          <div class="rounded-[0.5em] bg-[#f1efff] px-[0.5em] py-[0.3em] ring-1 ring-[#dcd6ff]"><p class="text-[0.5625em] text-[#7a6ff0]">공급자</p><p class="text-[0.6875em] font-semibold text-[#3a4252]">우리 회사</p></div>
          <div class="rounded-[0.5em] bg-[#e8efff] px-[0.5em] py-[0.3em] ring-1 ring-[#c9d8ff]"><p class="text-[0.5625em] text-primary">공급받는자</p><p class="text-[0.6875em] font-semibold text-[#3a4252]">새봄유통</p></div>
        </div>
        <div class="mt-[0.45em] flex items-baseline justify-between border-t border-[#f1f3f7] pt-[0.35em] pr-[1em]"><span class="text-[0.6875em] text-[#8a95aa]">합계</span><span class="text-[0.875em] font-bold tabular-nums text-[#3a4252]">615,000원</span></div>
        <span class="absolute -right-[0.7em] -bottom-[0.7em] grid size-[2em] place-items-center rounded-full bg-primary text-white ring-[0.2em] ring-white"><UIcon name="i-tabler-check" class="size-[1.15em] [&_path]:stroke-[3]" /></span>
      </div>
    </IllustStage>
  </div>
</template>

<style src="../r15/r15.css"></style>
