<script setup lang="ts">
/** 메인 02 연동 편의성 · 시안 1(REF-116) — 3단계 흐름 카드(세로 선으로 이음) + 뒤 발행 코드 창. AI가 API를 호출하는 장면 아님. 캔버스 20×16em */
const steps = [
  { t: '인증키 발급', icon: 'i-tabler-key', tag: '즉시' },
  { t: 'AI로 연동 코드 작성', icon: 'i-lucide-sparkles', on: true },
  { t: '무료 테스트 호출', icon: 'i-tabler-circle-check', tag: '200 OK' }
]
</script>

<template>
  <IllustStage label="인증키 발급, AI로 연동 코드 작성, 무료 테스트 호출 3단계 흐름" :ratio="1.25" :units="20">
    <IllustRestWindow :rows="8" comment class="absolute top-[0.6em] left-[8.5em] w-[13em]" />
    <span class="absolute top-[3.6em] left-[1.6em] h-[9em] w-px bg-accent-line" aria-hidden="true" />
    <ul class="absolute top-[2.2em] left-0 w-[13em] space-y-[1em]">
      <li v-for="s in steps" :key="s.t" class="flex items-center gap-[0.55em] rounded-[0.75em] bg-default py-[0.55em] pr-[0.7em] pl-[0.55em] ring-1" :class="s.on ? 'illust-float ml-[1.2em] ring-accent-line' : 'ring-default'">
        <span class="grid size-[2.1em] shrink-0 place-items-center rounded-[0.5em]" :class="s.on ? 'bg-primary text-inverted' : 'bg-accent-soft text-accent'"><UIcon :name="s.icon" class="size-[1.15em]" /></span>
        <span class="flex-1 text-[0.8125em] font-bold whitespace-nowrap text-highlighted">{{ s.t }}</span>
        <span v-if="s.tag" class="rounded-full bg-accent-soft px-[0.55em] font-mono text-[0.625em] leading-[1.7] font-bold whitespace-nowrap text-accent">{{ s.tag }}</span>
      </li>
    </ul>
  </IllustStage>
</template>
