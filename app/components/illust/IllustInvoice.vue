<script setup lang="ts">
/** 전자세금계산서 문서 카드 — 제목 · 공급자/공급받는자 · 품목 줄 · 합계. stamp가 있으면 우측 상단 인장 칩 */
withDefaults(defineProps<{ title?: string, stamp?: string, compact?: boolean }>(), { title: '전자세금계산서' })
</script>

<template>
  <div class="illust-float rounded-[0.875em] bg-default p-[1em] ring-1 ring-default">
    <div class="flex items-center gap-[0.5em]">
      <span class="grid size-[1.75em] place-items-center rounded-[0.5em] bg-accent-soft text-accent"><UIcon name="i-tabler-file-invoice" class="size-[1.1em]" /></span>
      <span class="text-[0.9375em] font-bold text-highlighted">{{ title }}</span>
    </div>
    <div v-if="!compact" class="mt-[0.875em] grid grid-cols-2 gap-[0.5em]">
      <div class="rounded-[0.5em] bg-muted p-[0.6em]"><p class="text-[0.5625em] font-semibold text-muted">공급자</p><IllustLines :widths="[90, 60]" class="mt-[0.4em]" gap="0.3em" /></div>
      <div class="rounded-[0.5em] bg-muted p-[0.6em]"><p class="text-[0.5625em] font-semibold text-muted">공급받는자</p><IllustLines :widths="[80, 55]" class="mt-[0.4em]" gap="0.3em" /></div>
    </div>
    <div class="mt-[0.875em] space-y-[0.55em] border-t border-default pt-[0.75em]">
      <div v-for="w in (compact ? [70, 50] : [72, 58, 44])" :key="w" class="flex items-center justify-between gap-[1em]">
        <i class="block h-[0.375em] rounded-full bg-accented" :style="{ width: `${w}%` }" /><i class="block h-[0.375em] w-[18%] rounded-full bg-accented" />
      </div>
    </div>
    <div class="mt-[0.75em] flex items-center justify-between rounded-[0.5em] bg-accent-soft px-[0.75em] py-[0.5em]">
      <span class="text-[0.625em] font-bold text-accent">합계금액</span><i class="block h-[0.4em] w-[30%] rounded-full bg-primary" />
    </div>
    <IllustChip v-if="stamp" :label="stamp" icon="i-tabler-circle-check-filled" class="absolute -top-[0.9em] -right-[0.9em]" />
  </div>
</template>
