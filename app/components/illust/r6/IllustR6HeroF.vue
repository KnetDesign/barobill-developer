<script setup lang="ts">
/** 1-1 Hero 시안 F' · 목록 포커스형 — 실제 관리 화면 목록처럼 오른쪽에 건수·시각. '전자세금계산서 발행' 한 줄만 또렷, 위아래는 작아지고 가장자리에서 사라짐. */
withDefaults(defineProps<{ ratio?: number }>(), { ratio: 592 / 375 })
const rows = [
  { icon: 'i-tabler-users', label: '거래처 관리', meta: '128곳', d: 3 },
  { icon: 'i-tabler-shopping-cart', label: '주문 연동', meta: '오늘 42건', d: 2 },
  { icon: 'i-tabler-arrow-back-up', label: '역발행 요청', meta: '승인 대기 3건', d: 1 },
  { icon: 'i-tabler-file-invoice', label: '전자세금계산서 발행', meta: '', d: 0 },
  { icon: 'i-tabler-building-bank', label: '국세청 전송', meta: '12월 41건 완료', d: 1 },
  { icon: 'i-tabler-list-details', label: '발행 내역 조회', meta: '2026.12', d: 2 },
  { icon: 'i-tabler-edit', label: '수정 발행', meta: '1건', d: 3 }
]
const st = (d: number) => ({ width: `${[72, 62, 56, 50][d]}%`, fontSize: `${[1, 0.92, 0.84, 0.76][d]}em` })
</script>

<template>
  <IllustStage :ratio="ratio" label="전자세금계산서 API 기능 목록 가운데 '전자세금계산서 발행'이 국세청 전송 완료 상태로 강조된 모습">
    <div class="r6-fade-y absolute inset-0 flex flex-col items-center justify-center gap-[0.4em]">
      <template v-for="r in rows" :key="r.label">
        <div v-if="r.d === 0" class="r6-card relative z-10 my-[0.35em] flex items-center gap-[0.8em] rounded-[0.8em] px-[1em] py-[0.9em]" :style="{ width: st(0).width }">
          <span class="grid size-[2.3em] place-items-center rounded-[0.55em] bg-[#2962ff] text-white"><UIcon :name="r.icon" class="size-[1.25em]" /></span>
          <span class="leading-[1.3]"><span class="block text-[1.0625em] font-bold text-[#1c2230]">{{ r.label }}</span><span class="r6-num block text-[0.625em] text-[#8a95aa]">(주)한빛유통 · 1,100,000원</span></span>
          <span class="ml-auto text-right leading-[1.3]"><span class="inline-flex items-center gap-[0.3em] text-[0.6875em] font-semibold text-[#0f9f5a]"><UIcon name="i-tabler-circle-check-filled" class="size-[1.1em]" />국세청 전송 완료</span><span class="r6-num block text-[0.5625em] text-[#8a95aa]">10:02:12</span></span>
        </div>
        <div v-else class="r6-chip flex items-center gap-[0.65em] rounded-[0.6em] px-[0.8em] py-[0.5em]" :style="st(r.d)">
          <UIcon :name="r.icon" class="size-[1.05em] text-[#8a95aa]" />
          <span class="text-[0.75em] font-medium text-[#3a4252]">{{ r.label }}</span>
          <span class="r6-num ml-auto text-[0.625em] text-[#9aa3b5]">{{ r.meta }}</span>
        </div>
      </template>
    </div>
  </IllustStage>
</template>

<style src="./r6.css"></style>
