<script setup lang="ts">
/** 1-1 Hero 시안 E · 노드 연결형 — 레퍼런스 2·5: 가운데 발행 카드 하나가 주인공, 양옆 작은 노드가 가는 선으로 모이고 가장자리로 흐려짐. */
withDefaults(defineProps<{ ratio?: number }>(), { ratio: 592 / 375 })
const left = [
  { icon: 'i-tabler-shopping-cart', label: '주문', y: 'top-[20%]', o: 'scale-95' },
  { icon: 'i-tabler-receipt', label: '청구', y: 'top-[43%]', o: '' },
  { icon: 'i-tabler-building-warehouse', label: 'ERP', y: 'top-[66%]', o: 'scale-95' }
]
const right = [
  { icon: 'i-tabler-building-bank', label: '국세청 전송', y: 'top-[20%]', o: '', hl: true },
  { icon: 'i-tabler-mail', label: '발행 메일', y: 'top-[43%]', o: 'scale-95' },
  { icon: 'i-tabler-list-details', label: '발행 내역', y: 'top-[66%]', o: 'scale-95' }
]
</script>

<template>
  <IllustStage :ratio="ratio" label="주문·청구·ERP에서 모인 정보로 전자세금계산서를 발행하고 국세청 전송, 발행 메일, 발행 내역으로 이어지는 모습">
    <div class="r5-fade-x absolute inset-0">
      <!-- 가는 선 -->
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute inset-0 size-full" fill="none" aria-hidden="true">
        <g stroke="#cfd6e2" stroke-width="1" vector-effect="non-scaling-stroke">
          
          <path d="M 28 27 H 31 Q 33 27 33 30 V 47 Q 33 50 35 50 H 37" vector-effect="non-scaling-stroke" />
          <path d="M 28 50 H 37" vector-effect="non-scaling-stroke" />
          <path d="M 28 73 H 31 Q 33 73 33 70 V 53 Q 33 50 35 50" vector-effect="non-scaling-stroke" />
          <path d="M 63 50 H 66 Q 67 50 67 47 V 30 Q 67 27 69 27 H 72" stroke="#7d9dff" vector-effect="non-scaling-stroke" />
          <path d="M 63 50 H 72" vector-effect="non-scaling-stroke" />
          <path d="M 67 53 V 70 Q 67 73 69 73 H 72" vector-effect="non-scaling-stroke" />
        </g>
      </svg>

      <!-- 양옆 노드 -->
      <div v-for="n in left" :key="n.label" class="r5-chip absolute right-[72%] flex w-[17%] items-center gap-[0.5em] rounded-[0.8em] p-[0.45em] pr-[0.8em]" :class="[n.y, n.o]">
        <span class="grid size-[1.9em] place-items-center rounded-[0.55em] bg-[#f2f4f8] text-[#6b7487]"><UIcon :name="n.icon" class="size-[1.05em]" /></span>
        <span class="text-[0.6875em] font-medium text-[#3a4252]">{{ n.label }}</span>
      </div>
      <div v-for="n in right" :key="n.label" class="r5-chip absolute left-[72%] flex w-[21%] items-center gap-[0.5em] rounded-[0.8em] p-[0.45em] pr-[0.8em]" :class="[n.y, n.o]">
        <span class="grid size-[1.9em] place-items-center rounded-[0.55em]" :class="n.hl ? 'bg-[#eaf0ff] text-primary' : 'bg-[#f2f4f8] text-[#6b7487]'"><UIcon :name="n.icon" class="size-[1.05em]" /></span>
        <span class="text-[0.6875em] font-medium whitespace-nowrap text-[#3a4252]">{{ n.label }}</span>
        <svg v-if="n.hl" viewBox="0 0 10 10" class="absolute top-[0.3em] right-[0.3em] size-[0.7em]" fill="none"><path d="M 2 1 A 7 7 0 0 1 9 8" stroke="#2962ff" stroke-width="1.4" stroke-linecap="round" /></svg>
      </div>
    </div>

    <!-- 주인공: 이중 테두리 발행 카드 -->
    <div class="r5-plate absolute top-[8%] left-1/2 w-[28%] -translate-x-1/2 rounded-[1.5em] p-[0.45em]">
      <div class="r5-card rounded-[1.15em] p-[0.7em]">
        <div class="r5-blue relative grid aspect-[1.45] place-items-center overflow-hidden rounded-[0.8em] text-white">
          <UIcon name="i-tabler-file-invoice" class="size-[2.4em] drop-shadow-[0_0.3em_0.5em_rgb(10_30_120_/_.35)]" />
        </div>
        <i class="r5-sk mt-[0.85em] block h-[0.38em] w-[46%]" />
        <i class="r5-sk mt-[0.45em] block h-[0.38em] w-[88%] opacity-70" />
        <i class="r5-sk mt-[0.45em] block h-[0.38em] w-[70%] opacity-70" />
        <div class="mt-[0.8em] flex items-baseline justify-between">
          <span class="text-[0.5625em] text-[#9aa3b5]">합계</span>
          <span class="text-[0.875em] font-bold text-[#1c2230]">1,100,000<span class="text-[0.7em]">원</span></span>
        </div>
        <div class="r5-btn mt-[0.7em] rounded-full py-[0.5em] text-center text-[0.6875em] font-semibold text-white">발행</div>
      </div>
    </div>
  </IllustStage>
</template>

<style src="./r5.css"></style>
