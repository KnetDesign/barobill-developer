<script setup lang="ts">
/** 결과 알림 카드 — 큰 아이콘 + 한 줄 결과 + 보조 설명 */
withDefaults(defineProps<{ title: string, sub?: string, icon?: string, tone?: 'ok' | 'warn' }>(), { icon: 'i-tabler-circle-check-filled', tone: 'ok' })
</script>

<template>
  <div class="flex items-center gap-[0.75em] rounded-[0.875em] bg-default p-[1em] ring-1 ring-default">
    <span class="grid size-[2.4em] shrink-0 place-items-center rounded-full" :class="tone === 'ok' ? 'bg-accent-soft text-accent' : 'bg-amber-50 text-amber-500'"><UIcon :name="icon" class="size-[1.4em]" /></span>
    <div class="min-w-0"><p class="text-[0.8125em] font-bold text-highlighted">{{ title }}</p><p v-if="sub" class="mt-[0.15em] text-[0.625em] text-muted">{{ sub }}</p></div>
  </div>
</template>
