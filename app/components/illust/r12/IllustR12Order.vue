<script setup lang="ts">
/** 카드1 · 주문·거래 내역으로 바로 발행 — 설계서 REF-133(주문 관리 표의 ORD-24120 행이 떠오르고 '세금계산서 발행 → 국세청 전송 완료') 구성.
    한 문장: "주문 한 건이 입력 없이 바로 세금계산서가 되어 국세청까지 간다." 주인공: 떠오른 행 + 발행 알림. */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 25 })
const rows = [
  ['ORD-24118', '가나상사', '1,320,000', '발행 완료'],
  ['ORD-24119', '다온물산', '2,480,000', '발행 완료'],
  null,
  ['ORD-24121', '한결테크', '3,900,000', '대기'],
  ['ORD-24122', '누리푸드', '890,000', '대기'],
  ['ORD-24123', '가람인쇄', '475,000', '대기'],
]
</script>

<template>
  <IllustStage :ratio="ratio" :units="units" label="주문 관리 화면에서 주문 한 건이 떠올라 세금계산서로 발행되고 국세청 전송까지 끝난 모습">
    <IllustR12App system="주문 시스템" :menu="['대시보드', '주문 관리', '청구서', '상품', '고객', '설정']" title="주문 관리" sub="11월 28일 기준 · 132건">
      <div class="mt-[0.55em] grid grid-cols-[1.2fr_1fr_1fr_0.9fr] border-b border-[#eef0f4] pb-[0.3em] text-[0.4375em] text-[#b4bbc7]">
        <span>주문번호</span><span>거래처</span><span class="text-right">공급가액</span><span class="text-right">세금계산서</span>
      </div>
      <div v-for="(r, i) in rows" :key="i" class="relative grid h-[1.55em] grid-cols-[1.2fr_1fr_1fr_0.9fr] items-center border-b border-[#f2f3f6] text-[#8f98a8]">
        <template v-if="r">
          <span class="font-mono text-[0.4375em]">{{ r[0] }}</span><span class="text-[0.4375em]">{{ r[1] }}</span><span class="text-right text-[0.4375em] tabular-nums">{{ r[2] }}</span>
          <span class="text-right"><span class="rounded-full px-[0.5em] py-[0.05em] text-[0.375em] font-semibold" :class="r[3] === '대기' ? 'bg-[#f3f4f7] text-[#a3abb9]' : 'bg-[#ecfdf5] text-[#059669]/80'">{{ r[3] }}</span></span>
        </template>
        <!-- 주인공 1: 떠오른 주문 한 건 -->
        <div v-else class="r11-float absolute top-1/2 -right-[0.6em] -left-[1.4em] z-10 grid -translate-y-1/2 grid-cols-[1.2fr_1fr_1fr_0.9fr] items-center rounded-[0.65em] px-[1.4em] py-[0.5em] ring-1 ring-[#d6e2ff]">
          <span class="font-mono text-[0.5em] font-semibold text-[#1b2130]">ORD-24120</span>
          <span class="text-[0.5em] font-medium text-[#1b2130]">새봄유통</span>
          <span class="text-right text-[0.5625em] font-bold tabular-nums text-[#1b2130]">615,000</span>
          <span class="text-right"><span class="rounded-full bg-[#ecfdf5] px-[0.5em] py-[0.08em] text-[0.4375em] font-bold text-[#059669]">발행 완료</span></span>
        </div>
      </div>
    </IllustR12App>
    <!-- 주인공 2: 발행 알림 (강조색은 이 아이콘 한 곳) -->
    <div class="r11-float absolute right-[4%] bottom-[7%] w-[46%] rounded-[0.95em] px-[0.8em] py-[0.7em]">
      <div class="flex items-center gap-[0.55em]">
        <span class="r11-accent grid size-[1.7em] shrink-0 place-items-center rounded-[0.5em] text-white"><UIcon name="i-tabler-file-invoice" class="size-[1em]" /></span>
        <span class="text-[0.625em] font-bold text-[#1b2130]">세금계산서 발행</span>
      </div>
      <div class="ml-[0.83em] h-[0.5em] w-px bg-[#dfe3ea]" />
      <div class="flex items-center gap-[0.55em]">
        <span class="grid size-[1.7em] shrink-0 place-items-center rounded-[0.5em] bg-[#f1f3f7] text-[#5b6473]"><UIcon name="i-tabler-building-bank" class="size-[0.95em]" /></span>
        <span class="text-[0.625em] font-semibold text-[#1b2130]">국세청 전송 완료</span>
        <UIcon name="i-tabler-circle-check-filled" class="ml-auto size-[1.05em] text-[#10b981]" />
      </div>
    </div>
  </IllustStage>
</template>

<style src="../r11/r11.css"></style>
