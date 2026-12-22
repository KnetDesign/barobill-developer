<script setup lang="ts">
/** 1-1 Hero 시안 A · 업무 화면 연결형 — REF-094·076: 주문·청구 화면의 한 건이 세금계산서로 발행되고, API 노드와 국세청 '전송 완료'가 선으로 이어짐. 투명 바탕. */
withDefaults(defineProps<{ ratio?: number }>(), { ratio: 592 / 375 })
const rows = [
  { no: 'ORD-24118', who: '(주)누리테크', amt: '550,000', st: 'done' },
  { no: 'ORD-24120', who: '(주)한빛유통', amt: '1,100,000', st: 'cur' },
  { no: 'ORD-24119', who: '(주)오름유통', amt: '2,420,000', st: 'done' },
  { no: 'ORD-24121', who: '(주)바른인쇄', amt: '880,000', st: 'wait' },
  { no: 'ORD-24122', who: '(주)세광전기', amt: '330,000', st: 'wait' }
]
</script>

<template>
  <IllustStage :ratio="ratio" label="주문·청구 화면의 거래 한 건을 바로빌 API로 전자세금계산서로 발행하고 국세청 전송까지 완료한 모습">
    <!-- 업무 화면 -->
    <div class="r4-card absolute top-[6%] left-[2%] w-[70%] overflow-hidden rounded-[1em]">
      <div class="flex items-center gap-[0.35em] border-b border-[#eef1f6] px-[1em] py-[0.7em]">
        <i class="size-[0.45em] rounded-full bg-[#e3e7ef]" /><i class="size-[0.45em] rounded-full bg-[#e3e7ef]" /><i class="size-[0.45em] rounded-full bg-[#e3e7ef]" />
        <span class="ml-[0.6em] text-[0.6875em] font-semibold text-[#3a4252]">주문·청구 관리</span>
        <span class="ml-auto h-[1.4em] w-[6em] rounded-full bg-[#f3f5f9]" />
      </div>
      <div class="px-[0.75em] pt-[0.6em] pb-[0.9em]">
        <div class="grid grid-cols-[6.6em_1fr_6em_5.6em] px-[0.5em] pb-[0.4em] text-[0.5625em] font-medium text-[#9aa3b5]">
          <span>주문번호</span><span>거래처</span><span class="text-right">금액</span><span class="text-right">세금계산서</span>
        </div>
        <div v-for="r in rows" :key="r.no" class="grid grid-cols-[6.6em_1fr_6em_5.6em] items-center rounded-[0.6em] px-[0.5em] py-[0.55em] text-[0.625em]" :class="r.st === 'cur' ? 'bg-[#eef3ff] ring-1 ring-[#c9d7ff]' : ''">
          <span class="font-mono text-[#5b6578]">{{ r.no }}</span>
          <span class="font-medium text-[#2a3140]">{{ r.who }}</span>
          <span class="text-right font-medium text-[#2a3140]">{{ r.amt }}</span>
          <span class="flex justify-end">
            <span v-if="r.st === 'done'" class="r4-ok rounded-full px-[0.6em] py-[0.15em] text-[0.9em] font-semibold">발행 완료</span>
            <span v-else-if="r.st === 'cur'" class="rounded-full bg-primary px-[0.6em] py-[0.15em] text-[0.9em] font-semibold text-white">발행</span>
            <span v-else class="rounded-full bg-[#f1f3f7] px-[0.6em] py-[0.15em] text-[0.9em] font-medium text-[#9aa3b5]">대기</span>
          </span>
        </div>
      </div>
    </div>

    <!-- 연결선: 업무 화면의 행 → 세금계산서, API 노드 → 업무 화면 -->
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute inset-0 size-full" fill="none" aria-hidden="true">
      <path d="M 32 88 H 58" stroke="#4f7bff" stroke-width="1.6" stroke-dasharray="3 3" vector-effect="non-scaling-stroke" />
      <circle cx="58" cy="88" r="0.7" fill="#4f7bff" />
    </svg>

    <!-- 세금계산서(앞) -->
    <div class="absolute top-[50%] right-[2%] w-[40%]">
      <div class="r4-card rounded-[1em] p-[1em]">
        <div class="flex items-center gap-[0.5em]">
          <span class="grid size-[1.7em] place-items-center rounded-[0.5em] bg-[#eef3ff] text-primary"><UIcon name="i-tabler-file-invoice" class="size-[1.05em]" /></span>
          <span class="text-[0.8125em] font-bold text-[#1c2230]">전자세금계산서</span>
        </div>
        <dl class="mt-[0.85em] grid grid-cols-2 gap-[0.6em] border-t border-[#eef1f6] pt-[0.75em] text-[0.625em]">
          <div><dt class="text-[#9aa3b5]">공급자</dt><dd class="mt-[0.2em] font-semibold text-[#2a3140]">(주)바로상사</dd></div>
          <div><dt class="text-[#9aa3b5]">공급받는자</dt><dd class="mt-[0.2em] font-semibold text-[#2a3140]">(주)한빛유통</dd></div>
        </dl>
        <div class="mt-[0.75em] flex items-baseline justify-between border-t border-[#eef1f6] pt-[0.7em]">
          <span class="text-[0.5625em] text-[#9aa3b5]">합계금액</span>
          <span class="text-[1em] font-bold text-[#1c2230]">1,100,000<span class="text-[0.7em]">원</span></span>
        </div>
      </div>
    </div>

    <!-- 국세청 전송 완료 -->
    <div class="r4-chip absolute top-[16%] right-[2%] flex items-center gap-[0.6em] rounded-[0.9em] py-[0.6em] pr-[0.9em] pl-[0.6em]">
      <span class="grid size-[2em] place-items-center rounded-full bg-[#f1f4fa] text-[#4a5568]"><UIcon name="i-tabler-building-bank" class="size-[1.1em]" /></span>
      <span class="flex flex-col leading-tight">
        <span class="text-[0.5625em] text-[#8a95aa]">국세청</span>
        <span class="mt-[0.15em] inline-flex items-center gap-[0.25em] text-[0.75em] font-bold text-[#0f9f5a]"><UIcon name="i-tabler-circle-check-filled" class="size-[1.1em]" />전송 완료</span>
      </span>
    </div>

    <!-- API 노드 -->
    <div class="r4-blue absolute bottom-[6%] left-[5%] flex items-center gap-[0.5em] rounded-[0.8em] px-[1em] py-[0.65em] text-white">
      <UIcon name="i-tabler-code" class="size-[1.2em]" /><span class="text-[0.8125em] font-bold tracking-[0.02em]">BAROBILL API</span>
    </div>
  </IllustStage>
</template>

<style src="./r4.css"></style>
