<script setup lang="ts">
/** 카드1 · 주문·거래 내역으로 바로 발행 — 스타일: ref3. 구성: 설계서 REF-133(주문 표에서 ORD-24120 행이 떠오르고 '세금계산서 발행 → 국세청 전송 완료') + REF-138(체크). */
withDefaults(defineProps<{ ratio?: number, units?: number }>(), { ratio: 341 / 213, units: 30 })
const rows = [['ORD-24118', '가나상사', '1,320,000'], ['ORD-24119', '다온물산', '2,480,000'], null, ['ORD-24121', '한결테크', '3,900,000']]
</script>

<template>
  <div class="relative size-full overflow-hidden">
    <IllustStage :ratio="ratio" :units="units" label="주문 목록에서 한 건이 떠올라 세금계산서로 발행되고 국세청 전송까지 끝난 모습">
      <div class="absolute inset-x-[5%] top-[10%] flex flex-col gap-[0.6em]">
        <template v-for="(r, i) in rows" :key="i">
          <div v-if="r" class="r3-chip flex items-center gap-[0.8em] rounded-[0.75em] bg-white px-[0.95em] py-[0.55em]" :class="i === 0 || i === 3 ? 'opacity-70' : ''">
            <UIcon name="i-tabler-shopping-cart" class="size-[1.1em] text-[#5b6578]" />
            <span class="font-mono text-[0.75em] text-[#5b6578]">{{ r[0] }}</span>
            <span class="text-[0.8125em] font-medium text-[#3a4252]">{{ r[1] }}</span>
            <span class="ml-auto text-[0.8125em] tabular-nums text-[#8a95aa]">{{ r[2] }}</span>
          </div>
          <!-- 주인공: 떠오른 주문 행 -->
          <div v-else class="r3-tag relative -mx-[0.6em] flex items-center gap-[0.8em] rounded-[0.85em] px-[1.1em] py-[0.7em] text-white">
            <UIcon name="i-tabler-shopping-cart" class="size-[1.2em]" />
            <span class="font-mono text-[0.8125em] font-semibold">ORD-24120</span>
            <span class="text-[0.875em] font-semibold">새봄유통</span>
            <span class="ml-auto text-[0.9375em] font-bold tabular-nums">615,000원</span>
          </div>
        </template>
      </div>
      <!-- 알림: 세금계산서 발행 → 국세청 전송 완료 -->
      <div class="r3-chip absolute right-[5%] bottom-[7%] flex items-center gap-[0.55em] rounded-[0.8em] bg-white px-[0.85em] py-[0.55em]">
        <UIcon name="i-tabler-file-invoice" class="size-[1.15em] text-primary" />
        <span class="text-[0.8125em] font-semibold text-[#3a4252]">세금계산서 발행</span>
        <UIcon name="i-tabler-arrow-right" class="size-[0.9em] text-[#b6bfcf]" />
        <span class="text-[0.8125em] font-semibold text-primary">국세청 전송 완료</span>
        <span class="grid size-[1.3em] place-items-center rounded-full bg-primary text-white"><UIcon name="i-tabler-check" class="size-[0.85em] [&_path]:stroke-[3]" /></span>
      </div>
    </IllustStage>
  </div>
</template>

<style src="./r15.css"></style>
