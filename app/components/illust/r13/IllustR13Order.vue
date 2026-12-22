<script setup lang="ts">
/** 카드1 · 주문·거래 내역으로 바로 발행 — 구성: 설계서 REF-138(매출 목록 창 위 세금계산서 서식 카드 · 체크). 스타일: r12(무채색 + 바로빌 블루 한 곳 · 실제 글자). */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 25 })
const rows = [['ORD-24118', '가나상사'], ['ORD-24119', '다온물산'], ['ORD-24120', '새봄유통'], ['ORD-24121', '한결테크'], ['ORD-24122', '누리푸드']]
</script>

<template>
  <IllustStage :ratio="ratio" :units="units" label="매출 목록의 주문 한 건이 그대로 전자세금계산서 서식이 되어 발행된 모습">
    <IllustR11Guides :x="[50]" :y="[60]" />
    <!-- 뒤: 매출 목록 -->
    <div class="r11-plate absolute top-[8%] left-[8%] w-[54%] rounded-[1.1em] p-[0.3em]">
      <div class="r11-in rounded-[0.85em] px-[0.85em] pt-[0.7em] pb-[0.6em]">
        <div class="flex items-center gap-[0.4em]">
          <span class="grid size-[1.3em] place-items-center rounded-[0.4em] bg-[#f1f3f7] text-[#5b6473]"><UIcon name="i-tabler-list-details" class="size-[0.8em]" /></span>
          <span class="text-[0.625em] font-bold text-[#1b2130]">매출 목록</span>
        </div>
        <div class="mt-[0.45em]">
          <div v-for="(r, i) in rows" :key="r[0]" class="flex items-center gap-[0.5em] border-b border-[#f2f3f6] py-[0.32em] last:border-0" :class="i === 2 ? '' : 'opacity-60'">
            <span class="size-[0.6em] rounded-[0.16em]" :class="i === 2 ? 'bg-[#2962ff]' : 'ring-1 ring-[#dfe3ea]'" />
            <span class="font-mono text-[0.4375em]" :class="i === 2 ? 'font-semibold text-[#1b2130]' : 'text-[#8f98a8]'">{{ r[0] }}</span>
            <span class="ml-auto text-[0.4375em]" :class="i === 2 ? 'font-semibold text-[#1b2130]' : 'text-[#8f98a8]'">{{ r[1] }}</span>
          </div>
        </div>
      </div>
    </div>
    <!-- 앞: 세금계산서 서식 -->
    <div class="r11-float absolute right-[7%] bottom-[9%] w-[48%] rounded-[1em] px-[0.8em] pt-[0.7em] pb-[0.75em] pr-[1.2em]">
      <div class="flex items-baseline justify-between"><p class="text-[0.625em] font-bold text-[#1b2130]">전자세금계산서</p><p class="font-mono text-[0.4375em] text-[#a3abb9]">ORD-24120</p></div>
      <div class="mt-[0.45em] grid grid-cols-2 gap-[0.35em]">
        <div class="rounded-[0.45em] border border-[#eef0f4] px-[0.45em] py-[0.3em]"><p class="text-[0.375em] text-[#a3abb9]">공급자</p><p class="text-[0.4375em] font-semibold text-[#3a4152]">우리 회사</p></div>
        <div class="rounded-[0.45em] border border-[#d6e2ff] bg-[#f7f9ff] px-[0.45em] py-[0.3em]"><p class="text-[0.375em] text-[#5b7fd6]">공급받는자</p><p class="text-[0.4375em] font-semibold text-[#3a4152]">새봄유통</p></div>
      </div>
      <div class="mt-[0.45em] flex items-baseline justify-between border-t border-[#f2f3f6] pt-[0.4em]"><span class="text-[0.4375em] text-[#8f98a8]">합계</span><span class="text-[0.6875em] font-bold tabular-nums text-[#1b2130]">615,000<span class="text-[0.75em]">원</span></span></div>
      <span class="r11-accent absolute -right-[0.8em] -bottom-[0.8em] grid size-[1.9em] place-items-center rounded-full text-white ring-[0.18em] ring-white"><UIcon name="i-tabler-check" class="size-[1.1em]" /></span>
    </div>
  </IllustStage>
</template>

<style src="../r11/r11.css"></style>
