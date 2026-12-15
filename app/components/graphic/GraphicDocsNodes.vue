<script setup lang="ts">
/** WHY 카드 2 — 연동 편의성(Figma Bb/WhyCard · 328 시안): 왼쪽 코드 창(장식 줄은 회색 막대, 200 OK만 글자) → 연결선 → 오른쪽 단계 칩 3개(가운데 AI 강조). 글자 13px 이상 */
const chips = [
  { t: '인증키 발급', icon: 'i-lucide-key-round' },
  { t: 'AI로 연동코드작성', icon: 'i-lucide-sparkles', main: true },
  { t: '무료 테스트 호출', icon: 'i-lucide-circle-dollar-sign' }
]
</script>

<template>
  <div data-component="GraphicDocsNodes" class="relative grid w-full grid-cols-[1fr_1fr] items-center gap-[19px]" aria-hidden="true">
    <div class="flex h-[140px] flex-col justify-between rounded-lg bg-[#0f1729] p-2.5 shadow-[0_8px_18px_-6px_rgb(15_23_41/0.45)]">
      <span class="flex gap-1"><i class="size-1.5 rounded-full bg-white/70" /><i class="size-1.5 rounded-full bg-white/70" /><i class="size-1.5 rounded-full bg-white/70" /></span>
      <span class="flex flex-col gap-1.5">
        <i class="block h-1.5 w-4/5 rounded-full bg-white/25" />
        <i class="block h-1.5 w-11/12 rounded-full bg-white/25" />
        <i class="block h-1.5 w-3/5 rounded-full bg-white/25" />
      </span>
      <p class="font-mono text-[13px] font-semibold leading-5 text-emerald-300">200 OK</p>
      <span class="flex items-center gap-1.5 rounded-md bg-white/10 p-1">
        <i class="grid size-4 place-items-center rounded-full bg-primary text-[10px] not-italic text-white">+</i>
        <i class="block h-1.5 flex-1 rounded-full bg-white/25" />
      </span>
    </div>
    <svg class="pointer-events-none absolute top-1/2 left-1/2 h-[96px] w-[24px] -translate-x-1/2 -translate-y-1/2 text-[#6489dd]" viewBox="0 0 24 96" fill="none">
      <path d="M0 48 C12 48 10 10 24 10 M0 48 H24 M0 48 C12 48 10 86 24 86" stroke="currentColor" stroke-width="1.2" />
    </svg>
    <ul class="flex flex-col gap-[9px]">
      <li v-for="c in chips" :key="c.t" class="flex h-10 items-center gap-1.5 rounded-lg px-2.5 text-[13px] font-semibold leading-4 whitespace-nowrap" :class="c.main ? 'bg-primary text-white shadow-[0_6px_14px_-6px_rgb(41_98_255/0.7)]' : 'bg-accent-soft text-highlighted'">
        <UIcon :name="c.icon" class="size-4 shrink-0" />{{ c.t }}
      </li>
    </ul>
  </div>
</template>
