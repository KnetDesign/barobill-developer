<script setup lang="ts">
/** 달력 카드 — 2026년 12월(1일 화요일), 강조 날짜 + 아래 메모 */
withDefaults(defineProps<{ day?: number, note?: string, month?: string }>(), { day: 31, month: '2026년 12월' })
const days = Array.from({ length: 35 }, (_, i) => i - 1)
</script>

<template>
  <div class="rounded-[0.875em] bg-default p-[1em] ring-1 ring-default">
    <p class="text-[0.75em] font-bold text-highlighted">{{ month }}</p>
    <div class="mt-[0.5em] grid grid-cols-7 gap-y-[0.15em] text-center text-[0.5625em]">
      <span v-for="w in ['일','월','화','수','목','금','토']" :key="w" class="pb-[0.2em] text-muted">{{ w }}</span>
      <span v-for="d in days" :key="d" class="mx-auto grid size-[1.85em] place-items-center rounded-full tabular-nums" :class="d + 1 === day ? 'bg-primary font-bold text-inverted' : d < 0 || d > 30 ? 'invisible' : 'text-toned'">{{ d + 1 }}</span>
    </div>
    <p v-if="note" class="mt-[0.5em] border-t border-default pt-[0.5em] text-[0.625em] font-semibold text-accent">{{ note }}</p>
  </div>
</template>
