<script setup lang="ts">
/** 1-1 Hero 시안 F · 목록 포커스형 — 레퍼런스 6(Revenue recognition): 기능 목록 중 '전자세금계산서 발행' 한 줄만 또렷하고 위아래는 작아지며 흐려짐. */
withDefaults(defineProps<{ ratio?: number }>(), { ratio: 592 / 375 })
const rows = [
  { icon: 'i-tabler-users', label: '거래처 관리', d: 3 },
  { icon: 'i-tabler-shopping-cart', label: '주문 연동', d: 2 },
  { icon: 'i-tabler-arrow-back-up', label: '역발행 요청', d: 1 },
  { icon: 'i-tabler-file-invoice', label: '전자세금계산서 발행', d: 0 },
  { icon: 'i-tabler-building-bank', label: '국세청 전송', d: 1 },
  { icon: 'i-tabler-list-details', label: '발행 내역 조회', d: 2 },
  { icon: 'i-tabler-edit', label: '수정 발행', d: 3 }
]
const st = (d: number) => ({
  width: `${[70, 60, 54, 48][d]}%`,
  fontSize: `${[1, 0.92, 0.84, 0.76][d]}em`,
  filter: d > 1 ? `blur(${[0, 0, 0.8, 1.6][d]}px)` : undefined
})
</script>

<template>
  <IllustStage :ratio="ratio" label="전자세금계산서 API 기능 목록 가운데 '전자세금계산서 발행'이 국세청 전송 완료 상태로 강조된 모습">
    <div class="r5-fade-y absolute inset-0 flex flex-col items-center justify-center gap-[0.4em]">
      <template v-for="r in rows" :key="r.label">
        <div v-if="r.d === 0" class="r5-plate relative z-10 my-[0.3em] rounded-[1.3em] p-[0.35em]" :style="{ width: st(0).width }">
          <div class="r5-card flex items-center gap-[0.8em] rounded-[1em] px-[1em] py-[0.85em]">
            <span class="r5-blue grid size-[2.5em] place-items-center rounded-[0.75em] text-white"><UIcon :name="r.icon" class="size-[1.35em]" /></span>
            <span class="text-[1.125em] font-bold text-[#1c2230]">{{ r.label }}</span>
            <span class="ml-auto inline-flex items-center gap-[0.3em] rounded-full bg-[#e7f8ef] px-[0.7em] py-[0.3em] text-[0.6875em] font-bold whitespace-nowrap text-[#0f9f5a]"><UIcon name="i-tabler-circle-check-filled" class="size-[1.1em]" />국세청 전송 완료</span>
          </div>
        </div>
        <div v-else class="r5-chip flex items-center gap-[0.65em] rounded-[0.85em] px-[0.8em] py-[0.5em]" :style="st(r.d)">
          <span class="grid size-[1.8em] place-items-center rounded-[0.55em] bg-[#f2f4f8] text-[#6b7487]"><UIcon :name="r.icon" class="size-[1em]" /></span>
          <span class="text-[0.8125em] font-semibold text-[#5b6578]">{{ r.label }}</span>
        </div>
      </template>
    </div>
  </IllustStage>
</template>

<style src="./r5.css"></style>
