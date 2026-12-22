<script setup lang="ts">
/** 1-1 Hero 시안 D' · 서식 오브젝트형 — 실제 전자세금계산서 서식 한 장이 주인공. 뒤로 같은 서식이 비켜 쌓여 '발행 건'을 암시, 왼쪽 주문 한 건 → 오른쪽 국세청 전송이 가는 선으로 이어짐. */
withDefaults(defineProps<{ ratio?: number }>(), { ratio: 592 / 375 })
</script>

<template>
  <IllustStage :ratio="ratio" label="주문 한 건으로 발행한 전자세금계산서가 국세청에 전송 완료된 모습">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute inset-0 size-full" fill="none" aria-hidden="true">
      <path d="M 21 68 H 24" stroke="#b8c2d3" stroke-width="1" vector-effect="non-scaling-stroke" />
      <path d="M 76 44 H 85 V 72" stroke="#2962ff" stroke-width="1" vector-effect="non-scaling-stroke" />
      <circle cx="24" cy="68" r="0.6" fill="#b8c2d3" /><circle cx="85" cy="72" r="0.6" fill="#2962ff" />
    </svg>

    <!-- 뒤 서식 2장(비켜 쌓음, 기울이지 않음) -->
    <div class="r6-sheet absolute top-[10%] left-[30%] h-[60%] w-[50%] rounded-[0.6em]" />
    <div class="r6-sheet absolute top-[14%] left-[27%] h-[60%] w-[51%] rounded-[0.6em]" />
    <!-- 주인공 서식 -->
    <div class="r6-card absolute top-[18%] left-[24%] w-[52%] rounded-[0.7em] p-[1.1em]"><IllustR6TaxForm /></div>

    <!-- 왼쪽: 주문 한 건 -->
    <div class="r6-chip absolute top-[60%] left-[0%] w-[21%] rounded-[0.6em] px-[0.8em] py-[0.6em]">
      <p class="flex items-center gap-[0.4em] text-[0.5625em] text-[#8a95aa]"><UIcon name="i-tabler-shopping-cart" class="size-[1.2em]" />주문 · 청구 시스템</p>
      <p class="r6-num mt-[0.3em] text-[0.6875em] font-semibold text-[#2a3140]">ORD-24120</p>
    </div>
    <!-- 오른쪽: 국세청 전송 -->
    <div class="r6-chip absolute top-[72%] right-[1%] w-[25%] rounded-[0.6em] px-[0.8em] py-[0.6em]">
      <p class="flex items-center gap-[0.4em] text-[0.5625em] text-[#8a95aa]"><UIcon name="i-tabler-building-bank" class="size-[1.2em]" />국세청</p>
      <p class="mt-[0.3em] flex items-center gap-[0.35em] text-[0.6875em] font-semibold text-[#2962ff]"><UIcon name="i-tabler-circle-check-filled" class="size-[1.15em]" />전송 완료 <span class="r6-num font-normal text-[#8a95aa]">10:02:12</span></p>
    </div>
  </IllustStage>
</template>

<style src="./r6.css"></style>
