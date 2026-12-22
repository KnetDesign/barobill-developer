<script setup lang="ts">
/** 카드1 · 주문·거래 내역으로 바로 발행 — 스타일: r12 그대로(업무 화면 + 팝업 하나). 구성: 설계서 REF-138(매출 목록 창 위 세금계산서 서식 카드 · 체크). */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 25 })
const rows = [
  ['ORD-24118', '가나상사', '1,320,000'],
  ['ORD-24119', '다온물산', '2,480,000'],
  ['ORD-24120', '새봄유통', '615,000'],
  ['ORD-24121', '한결테크', '3,900,000'],
  ['ORD-24122', '누리푸드', '890,000'],
  ['ORD-24123', '가람인쇄', '475,000'],
]
</script>

<template>
  <IllustStage :ratio="ratio" :units="units" label="매출 목록의 주문 한 건이 그대로 전자세금계산서 서식이 되어 발행된 모습">
    <IllustR12App system="주문 시스템" :menu="['대시보드', '매출 목록', '청구서', '상품', '고객', '설정']" title="매출 목록" sub="11월 28일 기준 · 132건">
      <div class="mt-[0.55em] grid grid-cols-[1.2fr_1fr_1fr] border-b border-[#eef0f4] pb-[0.3em] text-[0.4375em] text-[#b4bbc7]">
        <span>주문번호</span><span>거래처</span><span class="text-right">공급가액</span>
      </div>
      <div v-for="(r, i) in rows" :key="i" class="grid h-[1.55em] grid-cols-[1.2fr_1fr_1fr] items-center border-b border-[#f2f3f6]" :class="i === 2 ? 'rounded-[0.4em] bg-[#f7f9ff] text-[#1b2130] ring-1 ring-[#d6e2ff]' : 'text-[#8f98a8]'">
        <span class="font-mono text-[0.4375em]" :class="i === 2 ? 'pl-[0.6em] font-semibold' : ''">{{ r[0] }}</span><span class="text-[0.4375em]" :class="i === 2 ? 'font-semibold' : ''">{{ r[1] }}</span><span class="text-right text-[0.4375em] tabular-nums" :class="i === 2 ? 'pr-[0.6em] font-semibold' : ''">{{ r[2] }}</span>
      </div>
    </IllustR12App>
    <!-- 팝업: 세금계산서 서식 (강조색은 체크 한 곳) -->
    <div class="r11-float absolute right-[4%] bottom-[7%] w-[46%] rounded-[0.95em] px-[0.8em] py-[0.7em]">
      <div class="flex items-baseline justify-between"><span class="text-[0.625em] font-bold text-[#1b2130]">전자세금계산서</span><span class="font-mono text-[0.4375em] text-[#a3abb9]">ORD-24120</span></div>
      <div class="mt-[0.45em] grid grid-cols-2 gap-[0.35em]">
        <div class="rounded-[0.45em] border border-[#eef0f4] px-[0.45em] py-[0.3em]"><p class="text-[0.375em] text-[#a3abb9]">공급자</p><p class="text-[0.4375em] font-semibold text-[#3a4152]">우리 회사</p></div>
        <div class="rounded-[0.45em] border border-[#d6e2ff] bg-[#f7f9ff] px-[0.45em] py-[0.3em]"><p class="text-[0.375em] text-[#5b7fd6]">공급받는자</p><p class="text-[0.4375em] font-semibold text-[#3a4152]">새봄유통</p></div>
      </div>
      <div class="mt-[0.45em] flex items-center gap-[0.4em] border-t border-[#f2f3f6] pt-[0.4em]">
        <span class="text-[0.4375em] text-[#8f98a8]">합계</span>
        <span class="text-[0.625em] font-bold tabular-nums text-[#1b2130]">615,000<span class="text-[0.75em]">원</span></span>
        <span class="r11-accent ml-auto grid size-[1.5em] place-items-center rounded-full text-white"><UIcon name="i-tabler-check" class="size-[0.9em]" /></span>
      </div>
    </div>
  </IllustStage>
</template>

<style src="../r11/r11.css"></style>
