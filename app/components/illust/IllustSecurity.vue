<script setup lang="ts">
/** 1-1 03 카드3 · 보안 — 가운데 방패(가는 선 · 대칭) + 보안 항목 4개(본문 항목과 같은 말). 수치·인증명 없음 */
const nodes = [
  { icon: 'i-tabler-lock', t: '전 구간 암호화', cls: 'top-[14%] left-[6%]' },
  { icon: 'i-tabler-database', t: '저장 데이터 암호화', cls: 'bottom-[14%] left-[6%]' },
  { icon: 'i-tabler-user-shield', t: '접근 통제', cls: 'top-[14%] right-[6%]' },
  { icon: 'i-tabler-activity', t: '실시간 모니터링', cls: 'right-[6%] bottom-[14%]' }
]
</script>

<template>
  <IllustStage label="암호화와 접근 통제로 데이터를 보호하는 모습">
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
  </IllustStage>
</template>
