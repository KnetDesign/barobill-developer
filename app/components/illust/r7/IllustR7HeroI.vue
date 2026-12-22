<script setup lang="ts">
/** 1-1 Hero 시안 I · 겹침 목록형 — 레퍼런스 6(Revenue recognition) 기준: 발행 방식 목록이 위아래로 겹쳐 물러나고 가운데 '전자세금계산서' 한 줄만 또렷.
 *  멀어질수록 작아지고 흐려지며, 가장자리에선 투명하게 사라짐. 아이콘 타일만 색. */
withDefaults(defineProps<{ ratio?: number }>(), { ratio: 592 / 375 })
const rows = [
  { icon: 'i-tabler-shield-check', t: '공동인증서', c: '#0ea5b7', bg: '#e7f8fa', d: 2 },
  { icon: 'i-tabler-arrow-back-up', t: '역발행', c: '#7a5af8', bg: '#f2efff', d: 1 },
  { icon: 'i-tabler-file-invoice', t: '전자세금계산서', c: '#fff', bg: '#2962ff', d: 0 },
  { icon: 'i-tabler-building-bank', t: '국세청 전송', c: '#0ea5b7', bg: '#e7f8fa', d: 1 },
  { icon: 'i-tabler-users', t: '위수탁 발행', c: '#12b76a', bg: '#e9f9f1', d: 2 }
]
const W = [64, 56, 52, 48], F = [1, 0.9, 0.84, 0.78], B = [0, 0, 0.9, 2], O = [1, 1, 0.92, 0.7]
</script>

<template>
  <IllustStage :ratio="ratio" label="전자세금계산서 API 기능 목록 가운데 '전자세금계산서'가 또렷하게 강조된 모습">
    <div class="r7-fade-y absolute inset-0 flex flex-col items-center justify-center">
      <div v-for="(r, i) in rows" :key="r.t" class="relative" :style="{ width: `${W[r.d]}%`, fontSize: `${F[r.d]}em`, filter: B[r.d] ? `blur(${B[r.d]}px)` : undefined, opacity: O[r.d], zIndex: 10 - r.d, marginTop: i ? (r.d === 0 || rows[i - 1]!.d === 0 ? '-0.1em' : '-0.45em') : undefined }">
        <div v-if="r.d === 0" class="r7-rim rounded-[1.2em] p-[0.3em]">
          <div class="r7-panel flex items-center gap-[0.9em] rounded-[0.95em] px-[1em] py-[0.95em]">
            <span class="grid size-[2.6em] place-items-center rounded-[0.75em] shadow-[inset_0_1px_0_rgb(255_255_255/.35),0_6px_12px_-6px_rgb(41_98_255/.7)]" :style="{ background: 'linear-gradient(180deg,#4d80ff,#2962ff)' }"><UIcon :name="r.icon" class="size-[1.4em] text-white" /></span>
            <span class="text-[1.25em] font-semibold tracking-[-0.02em] text-[#15181f]">{{ r.t }}</span>
          </div>
        </div>
        <div v-else class="r7-chip flex items-center gap-[0.75em] rounded-[0.9em] px-[0.9em] py-[0.7em]">
          <span class="r7-tile grid size-[2em] place-items-center rounded-[0.6em]" :style="{ background: r.bg, '--tc': r.c + '33' }"><UIcon :name="r.icon" class="size-[1.1em]" :style="{ color: r.c }" /></span>
          <span class="text-[0.9375em] font-medium text-[#4a4f5c]">{{ r.t }}</span>
        </div>
      </div>
    </div>
  </IllustStage>
</template>

<style src="./r7.css"></style>
