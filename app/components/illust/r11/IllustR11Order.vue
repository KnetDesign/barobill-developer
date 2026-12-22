<script setup lang="ts">
/** 1-1 02 카드1 · 주문·청구 시 바로 발행 — 구성: REF-133(주문 표의 ORD-24120 행이 떠오르고 '세금계산서 발행 → 국세청 전송 완료') + REF-138(목록 → 서식 · 체크).
    주인공: 떠오른 주문 한 건 → 발행 결과. 강조색은 발행 아이콘 한 곳. */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 30 })
const rows = [
  ['ORD-24117', '한결상사', '1,320,000'],
  ['ORD-24118', '다온물산', '2,480,000'],
  ['ORD-24119', '누리푸드', '890,000'],
  ['', '', ''],
  ['ORD-24121', '한빛테크', '3,900,000'],
  ['ORD-24122', '가람인쇄', '475,000'],
  ['ORD-24123', '미소식품', '1,150,000'],
]
const fade = [0.55, 0.75, 1, 0, 1, 0.75, 0.5]
</script>

<template>
  <IllustStage :ratio="ratio" :units="units" label="주문 목록의 한 건이 떠올라 전자세금계산서로 발행되고 국세청 전송까지 끝난 모습">
    <IllustR11Guides :x="[8, 92]" :y="[52]" />
    <!-- 뒤: 주문 관리 표 (옅게 물러남, 초점 행에서 멀수록 흐려짐) -->
    <div class="r11-plate absolute top-[7%] bottom-[7%] left-[5%] w-[58%] rounded-[1.15em] p-[0.32em]">
      <div class="r11-in flex h-full flex-col rounded-[0.9em] px-[0.95em] pt-[0.8em] pb-[0.5em]">
        <div class="flex items-center justify-between">
          <p class="text-[0.6875em] font-bold text-[#1b2130]">주문 관리</p>
          <span class="rounded-full bg-[#f3f4f7] px-[0.6em] py-[0.15em] text-[0.5em] text-[#a3abb9]">11월 · 132건</span>
        </div>
        <div class="mt-[0.5em] grid grid-cols-[1.25fr_1fr_1fr] border-b border-[#eef0f4] pb-[0.35em] text-[0.5em] font-medium text-[#b4bbc7]">
          <span>주문번호</span><span>거래처</span><span class="text-right">공급가액</span>
        </div>
        <div v-for="(r, i) in rows" :key="i" class="relative grid flex-1 grid-cols-[1.25fr_1fr_1fr] items-center border-b border-[#f2f3f6] text-[#8f98a8] last:border-0">
          <template v-if="r[0]">
            <span class="font-mono text-[0.5625em]" :style="{ opacity: fade[i] }">{{ r[0] }}</span><span class="text-[0.5625em]" :style="{ opacity: fade[i] }">{{ r[1] }}</span><span class="text-right text-[0.5625em] tabular-nums" :style="{ opacity: fade[i] }">{{ r[2] }}</span>
          </template>
          <!-- 주인공 1: 떠오른 주문 한 건 -->
          <div v-else class="r11-float absolute top-1/2 -right-[1.7em] -left-[2.3em] z-10 flex -translate-y-1/2 items-center gap-[0.6em] rounded-[0.8em] px-[0.85em] py-[0.62em]">
            <span class="font-mono text-[0.625em] font-semibold text-[#1b2130]">ORD-24120</span>
            <span class="text-[0.625em] text-[#5b6473]">새봄유통</span>
            <span class="ml-auto text-[0.75em] font-bold tabular-nums text-[#1b2130]">615,000<span class="text-[0.8em] font-semibold">원</span></span>
          </div>
        </div>
      </div>
    </div>

    <!-- 주인공 2: 발행 결과 (강조색은 이 아이콘 한 곳) -->
    <div class="r11-float absolute top-1/2 right-[3%] w-[31%] -translate-y-[46%] rounded-[1.05em] px-[0.6em] pt-[1em] pb-[0.9em] text-center">
      <div class="relative mx-auto size-[2.6em]">
        <div class="r11-glow absolute -inset-[45%] top-[10%]" />
        <span class="r11-accent relative grid size-full place-items-center rounded-[0.75em] text-white"><UIcon name="i-tabler-file-invoice" class="size-[1.35em]" /></span>
      </div>
      <p class="mt-[0.75em] text-[0.6875em] font-bold text-[#1b2130]">세금계산서 발행</p>
      <div class="mx-auto mt-[0.5em] h-px w-[70%] bg-[#eef0f4]" />
      <p class="mt-[0.5em] inline-flex items-center gap-[0.3em] text-[0.5625em] font-medium text-[#5b6473]">
        <UIcon name="i-tabler-circle-check-filled" class="size-[1.15em] text-[#10b981]" />국세청 전송 완료
      </p>
    </div>
  </IllustStage>
</template>

<style src="./r11.css"></style>
