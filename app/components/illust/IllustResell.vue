<script setup lang="ts">
/** 1-1 02 카드5 · 재판매(리셀) — 판매 태그 + 상승 막대(금액·비율 숫자 없음) */
const bars = [34, 48, 62, 84]
</script>

<template>
  <IllustStage label="세금계산서 API를 재판매해 수익이 늘어나는 모습">
    <div class="illust-float absolute top-[12%] right-[6%] flex h-[70%] w-[52%] items-end gap-[6%] rounded-[0.875em] bg-default px-[7%] pt-[12%] pb-[8%] ring-1 ring-default">
      <i v-for="(h, i) in bars" :key="i" class="block flex-1 rounded-t-[0.4em]" :class="i === bars.length - 1 ? 'bg-primary' : 'bg-accented'" :style="{ height: `${h}%` }" />
    </div>
    <svg viewBox="0 0 100 50" class="absolute top-[6%] right-[8%] w-[46%] overflow-visible text-primary" fill="none">
      <path d="M4 44 C 30 40, 60 30, 92 6" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" />
      <path d="M80 5 L93 5 L91 18" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    <div class="illust-float absolute bottom-[16%] left-[6%] flex -rotate-6 items-center gap-[0.6em] rounded-[0.75em] bg-default py-[0.8em] pr-[1.2em] pl-[0.9em] ring-1 ring-default">
      <span class="grid size-[2em] place-items-center rounded-full bg-primary text-inverted"><UIcon name="i-tabler-tag" class="size-[1.2em]" /></span>
      <span class="text-[1.0625em] font-bold text-highlighted">재판매(리셀)</span>
    </div>
  </IllustStage>
</template>
