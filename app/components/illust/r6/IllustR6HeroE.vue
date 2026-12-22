<script setup lang="ts">
/** 1-1 Hero 시안 E' · 노드 연결형 — 가운데 실제 서식 + 발행 버튼, 양옆 노드는 실제 데이터 두 줄. 선은 1px 회색, 국세청 쪽 한 줄만 블루. */
withDefaults(defineProps<{ ratio?: number }>(), { ratio: 592 / 375 })
const left = [
  { icon: 'i-tabler-shopping-cart', t: '주문', m: 'ORD-24120', y: 'top-[18%]' },
  { icon: 'i-tabler-receipt', t: '청구', m: '12월 이용료', y: 'top-[42%]' },
  { icon: 'i-tabler-building-warehouse', t: 'ERP', m: '거래처 (주)한빛유통', y: 'top-[66%]' }
]
const right = [
  { icon: 'i-tabler-building-bank', t: '국세청 전송', m: '10:02:12 완료', y: 'top-[18%]', hl: true },
  { icon: 'i-tabler-mail', t: '공급받는자 메일', m: '발송 완료', y: 'top-[42%]' },
  { icon: 'i-tabler-list-details', t: '발행 내역', m: '12월 42건', y: 'top-[66%]' }
]
</script>

<template>
  <IllustStage :ratio="ratio" label="주문·청구·ERP 정보로 전자세금계산서를 발행해 국세청 전송, 메일 발송, 발행 내역으로 이어지는 모습">
    <div class="r6-fade-x absolute inset-0">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute inset-0 size-full" fill="none" aria-hidden="true">
        <g stroke="#c6cede" stroke-width="1">
          <path d="M 24 25 H 26 V 75 H 24 M 24 49 H 28" vector-effect="non-scaling-stroke" />
          <path d="M 72 49 H 74 V 75 H 76" vector-effect="non-scaling-stroke" /><path d="M 74 49 H 76" vector-effect="non-scaling-stroke" />
          <path d="M 74 49 V 25 H 76" stroke="#2962ff" vector-effect="non-scaling-stroke" />
        </g>
      </svg>
      <div v-for="n in left" :key="n.t" class="r6-chip absolute right-[76%] flex w-[22%] items-center gap-[0.55em] rounded-[0.6em] px-[0.6em] py-[0.5em]" :class="n.y">
        <UIcon :name="n.icon" class="size-[1.1em] shrink-0 text-[#6b7487]" />
        <span class="min-w-0 leading-[1.25]"><span class="block text-[0.5625em] text-[#8a95aa]">{{ n.t }}</span><span class="r6-num block truncate text-[0.625em] font-semibold text-[#2a3140]">{{ n.m }}</span></span>
      </div>
      <div v-for="n in right" :key="n.t" class="r6-chip absolute left-[76%] flex w-[22%] items-center gap-[0.55em] rounded-[0.6em] px-[0.6em] py-[0.5em]" :class="n.y">
        <UIcon :name="n.icon" class="size-[1.1em] shrink-0" :class="n.hl ? 'text-[#2962ff]' : 'text-[#6b7487]'" />
        <span class="min-w-0 leading-[1.25]"><span class="block text-[0.5625em] text-[#8a95aa]">{{ n.t }}</span><span class="r6-num block truncate text-[0.625em] font-semibold" :class="n.hl ? 'text-[#2962ff]' : 'text-[#2a3140]'">{{ n.m }}</span></span>
      </div>
    </div>
    <div class="r6-card absolute top-1/2 left-1/2 w-[44%] -translate-x-1/2 -translate-y-1/2 rounded-[0.8em] p-[0.9em]">
      <IllustR6TaxForm dense />
      <div class="mt-[0.7em] flex items-center gap-[0.5em]">
        <span class="flex-1 rounded-[0.45em] border border-[#e3e7ee] py-[0.45em] text-center text-[0.625em] font-medium text-[#5b6578]">미리보기</span>
        <span class="flex-1 rounded-[0.45em] bg-[#2962ff] py-[0.45em] text-center text-[0.625em] font-semibold text-white">발행</span>
      </div>
    </div>
  </IllustStage>
</template>

<style src="./r6.css"></style>
