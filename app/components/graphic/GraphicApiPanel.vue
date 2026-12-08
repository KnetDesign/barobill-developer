<script setup lang="ts">
/** 실제 연동 장면 패널 — 요청·응답과 처리 상태 (그래픽 매체 비교용 · 제안) */
withDefaults(defineProps<{ tone?: 'dark' | 'light' }>(), { tone: 'dark' })
</script>

<template>
  <div class="w-full max-w-[340px] overflow-hidden rounded-2xl text-left" :class="tone === 'dark' ? 'bb-r-glass text-white' : 'bb-r-glass-light text-[#0b1530]'">
    <div class="flex items-center gap-1.5 border-b px-4 py-2.5" :class="tone === 'dark' ? 'border-white/10' : 'border-[#0e2fb8]/10'">
      <span class="size-2 rounded-full bg-current opacity-25" /><span class="size-2 rounded-full bg-current opacity-25" /><span class="size-2 rounded-full bg-current opacity-25" />
      <span class="ml-2 text-[11px] font-semibold opacity-60">전자세금계산서 발행</span>
    </div>
    <div class="space-y-2.5 px-4 py-4 text-[12px]">
      <div class="flex justify-between"><span class="opacity-60">공급자</span><span class="font-semibold">(주)우리회사</span></div>
      <div class="flex justify-between"><span class="opacity-60">공급받는자</span><span class="font-semibold">(주)거래처</span></div>
      <div class="flex justify-between"><span class="opacity-60">상태</span><span class="font-semibold text-[#5fe3a1]" :class="tone === 'light' && '!text-[#0a8a4e]'">국세청 전송 완료</span></div>
    </div>
    <div class="mx-3 mb-3 rounded-lg px-3 py-2.5 font-mono text-[11px]" :class="tone === 'dark' ? 'bg-black/45' : 'bg-[#0b1530] text-white'">
      <p><span class="text-[#7fb2ff]">POST</span> /tax-invoice/issue</p>
      <p class="mt-1 text-[#5fe3a1]">200 OK · 0.42s</p>
    </div>
  </div>
</template>
