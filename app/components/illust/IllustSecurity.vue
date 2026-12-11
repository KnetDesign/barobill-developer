<script setup lang="ts">
/** 1-1 03 카드3 · 보안 — 방패+자물쇠(가운데) · 암호화 키 · 저장소 · 모니터링 아이콘 노드. 수치·인증명 텍스트 없음 */
const nodes = [
  { icon: 'i-tabler-key', cls: 'top-[14%] left-[14%]' },
  { icon: 'i-tabler-database', cls: 'bottom-[16%] left-[18%]' },
  { icon: 'i-tabler-activity-heartbeat', cls: 'top-[16%] right-[14%]' },
  { icon: 'i-tabler-lock-access', cls: 'right-[18%] bottom-[14%]' }
]
</script>

<template>
  <IllustStage label="암호화와 접근 통제로 데이터를 보호하는 모습">
    <div class="absolute top-1/2 left-1/2 aspect-square w-[52%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-accent-line" />
    <div class="absolute top-1/2 left-1/2 aspect-square w-[34%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-soft" />
    <svg viewBox="0 0 100 116" class="absolute top-1/2 left-1/2 w-[20%] -translate-x-1/2 -translate-y-1/2 drop-shadow-xl" aria-hidden="true">
      <path d="M50 3 L94 20 V56 C94 84 74 104 50 113 C26 104 6 84 6 56 V20 Z" class="fill-primary" />
      <path d="M50 3 L94 20 V56 C94 84 74 104 50 113 Z" fill="white" fill-opacity=".14" />
      <rect x="32" y="52" width="36" height="30" rx="5" fill="white" />
      <path d="M39 52 V43 a11 11 0 0 1 22 0 V52" fill="none" stroke="white" stroke-width="6" />
      <circle cx="50" cy="65" r="4" class="fill-primary" />
    </svg>
    <span v-for="n in nodes" :key="n.icon" class="illust-float absolute grid size-[2.8em] place-items-center rounded-[0.75em] bg-default text-accent ring-1 ring-default" :class="n.cls">
      <UIcon :name="n.icon" class="size-[1.5em]" />
    </span>
  </IllustStage>
</template>
