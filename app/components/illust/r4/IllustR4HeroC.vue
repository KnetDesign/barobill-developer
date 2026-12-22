<script setup lang="ts">
/** 1-1 Hero 시안 C · 허브 흐름형 — REF-076·094: 왼쪽 우리 회사 시스템 → 가운데 BAROBILL API → 오른쪽 국세청. 아래 발행 방식 3종(정·역·위수탁). 투명 바탕. */
withDefaults(defineProps<{ ratio?: number }>(), { ratio: 592 / 375 })
const srcs = [
  { icon: 'i-tabler-shopping-cart', label: '주문 시스템', y: 'top-[16%]' },
  { icon: 'i-tabler-receipt', label: '청구·정산', y: 'top-[41%]' },
  { icon: 'i-tabler-building-warehouse', label: 'ERP', y: 'top-[66%]' }
]
const kinds = ['정발행', '역발행', '위수탁 발행']
</script>

<template>
  <IllustStage :ratio="ratio" label="우리 회사 주문·청구·ERP 시스템에서 바로빌 API로 전자세금계산서를 발행해 국세청 전송까지 잇는 흐름">
    <!-- 선 -->
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute inset-0 size-full" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="r4c-g" gradientUnits="userSpaceOnUse" x1="25" y1="0" x2="40" y2="0"><stop offset="0" stop-color="#9fb4ff" /><stop offset="1" stop-color="#3f63ff" /></linearGradient>
      </defs>
      <path d="M 25 24 C 33 24, 32 47, 40 47" stroke="url(#r4c-g)" stroke-width="1.6" stroke-dasharray="3 3" vector-effect="non-scaling-stroke" />
      <path d="M 25 48 L 40 48" stroke="url(#r4c-g)" stroke-width="1.6" stroke-dasharray="3 3" vector-effect="non-scaling-stroke" />
      <path d="M 25 73 C 33 73, 32 49, 40 49" stroke="url(#r4c-g)" stroke-width="1.6" stroke-dasharray="3 3" vector-effect="non-scaling-stroke" />
      <path d="M 60 48 L 71 48" stroke="#3f63ff" stroke-width="2" vector-effect="non-scaling-stroke" />
    </svg>

    <!-- 왼쪽: 우리 회사 시스템 -->
    <div v-for="s in srcs" :key="s.label" class="r4-chip absolute left-[3%] flex w-[22%] items-center gap-[0.55em] rounded-[0.85em] px-[0.75em] py-[0.7em]" :class="s.y">
      <span class="grid size-[1.9em] place-items-center rounded-[0.55em] bg-[#f1f4fa] text-[#4a5568]"><UIcon :name="s.icon" class="size-[1.1em]" /></span>
      <span class="text-[0.75em] font-semibold text-[#2a3140]">{{ s.label }}</span>
    </div>

    <!-- 가운데: BAROBILL API + 위 세금계산서 -->
    <div class="r4-chip absolute top-[6%] left-1/2 flex -translate-x-1/2 items-center gap-[0.5em] rounded-full py-[0.45em] pr-[0.9em] pl-[0.5em]">
      <span class="grid size-[1.5em] place-items-center rounded-full bg-[#eef3ff] text-primary"><UIcon name="i-tabler-file-invoice" class="size-[0.95em]" /></span>
      <span class="text-[0.6875em] font-semibold text-[#2a3140]">전자세금계산서 · 1,100,000원</span>
    </div>
    <div class="r4-blue absolute top-1/2 left-1/2 flex aspect-square w-[20%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-[0.5em] rounded-[1.4em] text-white">
      <span class="grid size-[2.6em] place-items-center rounded-[0.8em] bg-white/20 ring-1 ring-white/30"><UIcon name="i-tabler-code" class="size-[1.5em]" /></span>
      <span class="text-[0.8125em] font-bold tracking-[0.03em]">BAROBILL API</span>
    </div>

    <!-- 오른쪽: 국세청 -->
    <div class="r4-card absolute top-1/2 right-[3%] w-[26%] -translate-y-1/2 rounded-[1em] p-[0.9em]">
      <div class="flex items-center gap-[0.55em]">
        <span class="grid size-[2.1em] place-items-center rounded-full bg-[#f1f4fa] text-[#4a5568]"><UIcon name="i-tabler-building-bank" class="size-[1.15em]" /></span>
        <span class="text-[0.875em] font-bold text-[#1c2230]">국세청</span>
      </div>
      <span class="r4-ok mt-[0.75em] inline-flex items-center gap-[0.3em] rounded-full px-[0.7em] py-[0.3em] text-[0.6875em] font-bold"><UIcon name="i-tabler-circle-check-filled" class="size-[1.1em]" />전송 완료</span>
      <p class="mt-[0.6em] text-[0.5625em] text-[#9aa3b5]">승인번호 발급 · 10:02:12</p>
    </div>

    <!-- 아래: 발행 방식 -->
    <div class="r4-chip absolute bottom-[6%] left-1/2 flex -translate-x-1/2 items-center gap-[0.35em] rounded-full p-[0.35em]">
      <span v-for="(k, i) in kinds" :key="k" class="rounded-full px-[0.8em] py-[0.35em] text-[0.6875em] font-semibold whitespace-nowrap" :class="i === 0 ? 'bg-primary text-white' : 'bg-[#f1f4fa] text-[#5b6578]'">{{ k }}</span>
    </div>
  </IllustStage>
</template>

<style src="./r4.css"></style>
