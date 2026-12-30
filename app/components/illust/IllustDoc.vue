<script setup lang="ts">
/** 일반 문서 카드(현금영수증 · 거래명세서 · 지출결의서 · 전표 등) — 제목 · 항목(키/값) · 합계. 가상 예시 데이터 */
withDefaults(defineProps<{ title: string, icon?: string, badge?: string, fields?: [string, string][], total?: [string, string], stamp?: string }>(), { icon: 'i-tabler-file-text', fields: () => [] })
</script>

<template>
  <div class="rounded-[0.875em] bg-default p-[1.125em] ring-1 ring-default">
    <div class="flex items-center justify-between gap-[0.5em]">
      <div class="flex items-center gap-[0.5em]">
        <span class="grid size-[1.75em] place-items-center rounded-[0.5em] bg-accent-soft text-accent"><UIcon :name="icon" class="size-[1.1em]" /></span>
        <span class="text-[0.875em] font-bold text-highlighted">{{ title }}</span>
      </div>
      <IllustChip v-if="badge" :label="badge" tone="soft" size="sm" />
    </div>
    <dl v-if="fields.length" class="mt-[1em] grid grid-cols-2 gap-x-[1em] gap-y-[0.7em] border-t border-default pt-[0.875em]">
      <div v-for="f in fields" :key="f[0]"><dt class="text-[0.625em] text-muted">{{ f[0] }}</dt><dd class="mt-[0.15em] truncate text-[0.75em] font-semibold text-highlighted">{{ f[1] }}</dd></div>
    </dl>
    <div v-if="total" class="mt-[0.875em] flex items-baseline justify-between border-t border-default pt-[0.75em]">
      <span class="text-[0.625em] text-muted">{{ total[0] }}</span><span class="text-[0.9375em] font-bold text-highlighted tabular-nums">{{ total[1] }}</span>
    </div>
    <IllustChip v-if="stamp" :label="stamp" icon="i-tabler-circle-check-filled" class="absolute -top-[1em] right-[1em]" />
  </div>
</template>
