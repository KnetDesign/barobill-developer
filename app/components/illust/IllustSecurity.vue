<script setup lang="ts">
/** 1-1 03 카드3 · 보안 — 방패+자물쇠(가운데) + 보안 항목 라벨 4개(페이지 본문 항목과 같은 말). 수치·인증명 없음 */
const nodes = [
  { icon: 'i-tabler-lock', t: '전 구간 암호화', cls: 'top-[12%] left-[5%]' },
  { icon: 'i-tabler-database', t: '저장 데이터 암호화', cls: 'bottom-[12%] left-[5%]' },
  { icon: 'i-tabler-shield-check', t: '접근 통제', cls: 'top-[12%] right-[5%]' },
  { icon: 'i-tabler-activity-heartbeat', t: '실시간 모니터링', cls: 'right-[5%] bottom-[12%]' }
]
</script>

<template>
  <IllustStage label="암호화와 접근 통제로 데이터를 보호하는 모습">
    <div class="absolute top-1/2 left-1/2 aspect-square w-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-accent-line" />
    <div class="absolute top-1/2 left-1/2 aspect-square w-[30%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-default/70 ring-1 ring-accent-line" />
    <svg viewBox="0 0 100 116" class="absolute top-1/2 left-1/2 w-[18%] -translate-x-1/2 -translate-y-1/2 drop-shadow-xl" aria-hidden="true">
      <path d="M50 3 L94 20 V56 C94 84 74 104 50 113 C26 104 6 84 6 56 V20 Z" class="fill-primary" />
      <path d="M50 3 L94 20 V56 C94 84 74 104 50 113 Z" fill="white" fill-opacity=".14" />
      <rect x="32" y="52" width="36" height="30" rx="5" fill="white" />
      <path d="M39 52 V43 a11 11 0 0 1 22 0 V52" fill="none" stroke="white" stroke-width="6" />
      <circle cx="50" cy="65" r="4" class="fill-primary" />
    </svg>
    <div v-for="n in nodes" :key="n.t" class="illust-float absolute flex items-center gap-[0.5em] rounded-[0.75em] bg-default py-[0.5em] pr-[0.9em] pl-[0.5em] ring-1 ring-default" :class="n.cls">
      <span class="grid size-[1.9em] place-items-center rounded-[0.5em] bg-accent-soft text-accent"><UIcon :name="n.icon" class="size-[1.15em]" /></span>
      <span class="text-[0.6875em] font-bold text-highlighted">{{ n.t }}</span>
    </div>
  </IllustStage>
</template>
