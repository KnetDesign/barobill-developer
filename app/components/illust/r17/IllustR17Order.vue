<script setup lang="ts">
/** 카드1 · 주문·거래 내역으로 바로 발행 — 형태: REF-138(매출 목록 창 + 앞 서식 카드 + 체크). 디자인·색: ref3만(흰 칩 · 회색 글자 · 연파랑 · 그라데이션 하나 · 점 바탕 · 확대 컷). */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 26 })
const rows = [['ORD-24118', '가나상사'], ['ORD-24119', '다온물산'], ['ORD-24120', '새봄유통'], ['ORD-24121', '한결테크'], ['ORD-24122', '누리푸드']]
</script>

<template>
  <div class="relative size-full overflow-hidden">
    <IllustStage :ratio="ratio" :units="units" label="매출 목록의 주문 한 건이 세금계산서 서식으로 발행된 모습">
      <div class="r3-dots absolute inset-0" />
      <!-- 뒤: 매출 목록 (가장자리에서 잘림) -->
      <div class="r3-chip absolute -top-[6%] -left-[3%] w-[62%] rounded-[1em] bg-white px-[1em] pt-[1.4em] pb-[0.6em]">
        <div class="flex items-center gap-[0.5em]"><UIcon name="i-tabler-list-details" class="size-[1.2em] text-[#5b6578]" /><span class="text-[0.9375em] font-semibold text-[#3a4252]">매출 목록</span></div>
        <div class="mt-[0.5em]">
          <div v-for="(r, i) in rows" :key="r[0]" class="-mx-[0.4em] flex items-center gap-[0.6em] rounded-[0.6em] px-[0.4em] py-[0.42em]" :class="i === 2 ? 'bg-[#e8efff]' : ''">
            <UIcon name="i-tabler-shopping-cart" class="size-[1.05em]" :class="i === 2 ? 'text-primary' : 'text-[#b6bfcf]'" />
            <span class="font-mono text-[0.75em]" :class="i === 2 ? 'font-semibold text-primary' : 'text-[#8a95aa]'">{{ r[0] }}</span>
            <span class="ml-auto text-[0.8125em]" :class="i === 2 ? 'font-semibold text-primary' : 'text-[#8a95aa]'">{{ r[1] }}</span>
          </div>
        </div>
      </div>
      <!-- 앞: 세금계산서 서식 -->
      <div class="r3-chip absolute right-[5%] bottom-[9%] w-[47%] rounded-[1em] bg-white px-[1em] py-[0.8em]">
        <div class="flex items-center gap-[0.5em]"><UIcon name="i-tabler-file-invoice" class="size-[1.2em] text-[#5b6578]" /><span class="text-[0.9375em] font-semibold text-[#3a4252]">세금계산서</span></div>
        <div class="mt-[0.55em] grid grid-cols-2 gap-[0.4em]">
          <div class="rounded-[0.6em] bg-[#f1f3f7] px-[0.55em] py-[0.35em]"><p class="text-[0.6875em] text-[#8a95aa]">공급자</p><p class="text-[0.8125em] font-semibold text-[#3a4252]">우리 회사</p></div>
          <div class="rounded-[0.6em] bg-[#e8efff] px-[0.55em] py-[0.35em]"><p class="text-[0.6875em] text-primary">공급받는자</p><p class="text-[0.8125em] font-semibold text-[#3a4252]">새봄유통</p></div>
        </div>
        <p class="mt-[0.5em] pr-[1.2em] text-right text-[1em] font-bold tabular-nums text-[#3a4252]">615,000원</p>
        <span class="r3-tag absolute -right-[0.8em] -bottom-[0.8em] grid size-[2.4em] place-items-center rounded-full text-white ring-[0.22em] ring-white"><UIcon name="i-tabler-check" class="size-[1.3em] [&_path]:stroke-[3]" /></span>
      </div>
    </IllustStage>
  </div>
</template>

<style src="../r15/r15.css"></style>
