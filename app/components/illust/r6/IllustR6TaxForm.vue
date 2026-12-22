<script setup lang="ts">
/** 전자세금계산서 서식 축소판 — 실제 서식 구조(승인번호 · 공급자/공급받는자 · 작성일자·공급가액·세액 · 품목 · 합계/청구). 가상 예시 데이터, 등록번호 일부 가림. 선은 브랜드 블루 옅게. */
withDefaults(defineProps<{ dense?: boolean }>(), { dense: false })
const L = 'border-[#c9d6ff]'
</script>

<template>
  <div class="r6-num text-[#1c2230]">
    <div class="flex items-end justify-between border-b-2 border-[#2962ff] pb-[0.45em]">
      <span class="text-[1em] font-bold tracking-[0.18em]">전자세금계산서</span>
      <span class="text-right text-[0.5em] leading-[1.35] text-[#6b7487]">승인번호<br><b class="font-semibold whitespace-nowrap text-[#2a3140]">20261222-1000-0412</b></span>
    </div>
    <div class="mt-[0.5em] grid grid-cols-2 border" :class="L">
      <div v-for="(p, i) in [['공급자', '123-45-*****', '(주)바로상사'], ['공급받는자', '211-86-*****', '(주)한빛유통']]" :key="i" class="flex" :class="i ? 'border-l ' + L : ''">
        <span class="grid w-[1.5em] place-items-center border-r bg-[#f3f6ff] text-[0.5em] leading-[1.2] font-semibold text-[#2962ff] [writing-mode:vertical-rl]" :class="L">{{ p[0] }}</span>
        <dl class="flex-1 text-[0.5em] leading-[1.25]">
          <div class="flex border-b px-[0.6em] py-[0.35em]" :class="L"><dt class="w-[3.6em] text-[#8a95aa]">등록번호</dt><dd class="font-medium whitespace-nowrap">{{ p[1] }}</dd></div>
          <div class="flex px-[0.6em] py-[0.35em]"><dt class="w-[3.6em] text-[#8a95aa]">상호</dt><dd class="font-semibold">{{ p[2] }}</dd></div>
        </dl>
      </div>
    </div>
    <div class="grid grid-cols-[1fr_1.2fr_1fr] border border-t-0 text-[0.5em] leading-[1.25]" :class="L">
      <div v-for="(c, i) in [['작성일자', '2026.12.22'], ['공급가액', '1,000,000'], ['세액', '100,000']]" :key="i" class="px-[0.6em] py-[0.35em]" :class="i ? 'border-l ' + L : ''">
        <p class="text-[#8a95aa]">{{ c[0] }}</p><p class="mt-[0.15em] font-semibold" :class="i ? 'text-right' : ''">{{ c[1] }}</p>
      </div>
    </div>
    <div v-if="!dense" class="flex border border-t-0 px-[0.6em] py-[0.35em] text-[0.5em]" :class="L">
      <span class="w-[3.6em] text-[#8a95aa]">품목</span><span class="font-medium">클라우드 이용료 12월</span><span class="ml-auto font-medium">1,000,000</span>
    </div>
    <div class="flex items-baseline justify-between border border-t-0 bg-[#f7f9ff] px-[0.6em] py-[0.45em]" :class="L">
      <span class="text-[0.5em] text-[#6b7487]">합계금액 · 이 금액을 <b class="text-[#2962ff]">청구</b>함</span>
      <span class="text-[0.875em] font-bold">1,100,000<span class="text-[0.65em] font-semibold">원</span></span>
    </div>
  </div>
</template>
