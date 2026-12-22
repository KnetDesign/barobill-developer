<script setup lang="ts">
/**
 * 1-1 03-2 카드3 '민감한 데이터까지 안전한 보호' — 가운데 방패 + 카드 본문 암호화 항목 4개(같은 말 · 사용자 확정 문구 2026-12-04).
 * 2026-12-15: 접근 통제·모니터링(카드4 내용)을 빼고 카드3 목록과 1:1로 맞춤.
 */
const nodes = [
  { icon: 'i-tabler-arrows-exchange', t: 'TLS 전 구간 암호화', cls: 'top-[14%] left-[6%]' },
  { icon: 'i-tabler-database', t: 'AES-256 저장 암호화', cls: 'bottom-[14%] left-[6%]' },
  { icon: 'i-tabler-forms', t: 'Field Level 암호화', cls: 'top-[14%] right-[6%]' },
  { icon: 'i-tabler-key', t: 'KMS 암호키 관리', cls: 'right-[6%] bottom-[14%]' }
]
/** Figma 보안 카드 이미지 자리(401×345 등)처럼 세로가 긴 박스용 비율 */
const props = withDefaults(defineProps<{ ratio?: number, units?: number, accent?: boolean }>(), { ratio: 1.6, accent: false })
</script>

<template>
  <IllustStage :ratio="ratio" :units="props.units ?? (props.ratio < 1.4 ? 30 : 37.5)" label="암호화와 접근 통제로 데이터를 보호하는 모습">
    <div class="absolute top-1/2 left-1/2 aspect-square w-[40%] -translate-x-1/2 -translate-y-1/2 rounded-full ring-1 ring-default" />
    <div class="absolute top-1/2 left-1/2 aspect-square w-[27%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-default ring-1 ring-default" />
    <svg viewBox="0 0 64 72" class="absolute top-1/2 left-1/2 w-[13%] -translate-x-1/2 -translate-y-1/2" fill="none" aria-hidden="true">
      <path d="M32 3.5 L57 12.5 C58.2 12.9 59 14 59 15.3 V33 C59 50.5 47.6 63.6 33 68.4 C32.35 68.6 31.65 68.6 31 68.4 C16.4 63.6 5 50.5 5 33 V15.3 C5 14 5.8 12.9 7 12.5 Z" class="fill-primary" />
      <rect x="22" y="32" width="20" height="16" rx="3.5" fill="white" />
      <path d="M26 32 V27.5 a6 6 0 0 1 12 0 V32" stroke="white" stroke-width="3.2" stroke-linecap="round" />
      <circle cx="32" cy="40" r="2" class="fill-primary" />
    </svg>
    <div v-for="n in nodes" :key="n.t" class="absolute flex items-center gap-[0.6em] rounded-[0.875em] bg-default py-[0.6em] pr-[1em] pl-[0.6em] ring-1 ring-default" :class="n.cls">
      <span class="grid size-[2em] place-items-center rounded-[0.5em] bg-accent-soft text-accent"><UIcon :name="n.icon" class="size-[1.15em]" /></span>
      <span class="text-[0.75em] font-semibold text-highlighted">{{ n.t }}</span>
    </div>
    <span v-if="accent" class="r3-tag absolute top-[64%] left-1/2 inline-flex -translate-x-1/2 rotate-[-6deg] items-center gap-[0.45em] rounded-[0.75em] px-[1em] py-[0.6em] text-white"><UIcon name="i-tabler-shield-lock" class="size-[1.25em]" /><span class="text-[0.875em] font-semibold whitespace-nowrap">민감 데이터 암호화</span></span>
  </IllustStage>
</template>
