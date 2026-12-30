<script setup lang="ts">
/** 조회·검증 결과 카드 — 입력값(키/값) → 결과(ok · warn). 사업자 상태 · 예금주 · 발급사실 */
withDefaults(defineProps<{ title: string, icon?: string, inputs?: [string, string][], result: string, detail?: string, tone?: 'ok' | 'warn' }>(), { icon: 'i-tabler-search', inputs: () => [], tone: 'ok' })
</script>

<template>
  <div class="rounded-[0.875em] bg-default p-[1.125em] ring-1 ring-default">
    <p class="flex items-center gap-[0.45em] text-[0.8125em] font-bold text-highlighted"><span class="grid size-[1.75em] place-items-center rounded-[0.5em] bg-accent-soft text-accent"><UIcon :name="icon" class="size-[1.1em]" /></span>{{ title }}</p>
    <dl class="mt-[0.875em] space-y-[0.4em]">
      <div v-for="f in inputs" :key="f[0]" class="flex items-center justify-between gap-[1em] rounded-[0.45em] px-[0.7em] py-[0.4em] ring-1 ring-default"><dt class="text-[0.625em] text-muted">{{ f[0] }}</dt><dd class="truncate text-[0.6875em] font-semibold text-highlighted tabular-nums">{{ f[1] }}</dd></div>
    </dl>
    <div class="mt-[0.75em] flex items-center gap-[0.6em] rounded-[0.6em] px-[0.75em] py-[0.6em]" :class="tone === 'ok' ? 'bg-accent-soft' : 'bg-amber-50'">
      <UIcon :name="tone === 'ok' ? 'i-tabler-circle-check-filled' : 'i-tabler-alert-circle-filled'" class="size-[1.4em] shrink-0" :class="tone === 'ok' ? 'text-accent' : 'text-amber-500'" />
      <div class="min-w-0"><p class="text-[0.75em] font-bold" :class="tone === 'ok' ? 'text-accent' : 'text-amber-700'">{{ result }}</p><p v-if="detail" class="text-[0.5625em] text-toned">{{ detail }}</p></div>
    </div>
  </div>
</template>
