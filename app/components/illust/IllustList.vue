<script setup lang="ts">
/** 목록 카드 — 내역·거래처·수신처 등. 행: 아이콘 · 이름 · 보조 · 값 · 상태 태그(ok/warn/muted). on = 선택 강조 */
export interface IllustRow { label: string, sub?: string, value?: string, icon?: string, tag?: string, tone?: 'ok' | 'warn' | 'muted', on?: boolean, check?: boolean }
withDefaults(defineProps<{ title?: string, icon?: string, badge?: string, rows: IllustRow[], action?: string, bare?: boolean }>(), {})
const tagCls = { ok: 'bg-accent-soft text-accent', warn: 'bg-amber-50 text-amber-700', muted: 'bg-muted text-muted' }
</script>

<template>
  <div :class="bare ? 'p-[1em]' : 'rounded-[0.875em] bg-default p-[1em] ring-1 ring-default'">
    <div v-if="title" class="flex items-center justify-between gap-[0.5em]">
      <p class="flex items-center gap-[0.4em] text-[0.75em] font-bold text-highlighted"><UIcon v-if="icon" :name="icon" class="size-[1.2em] text-accent" />{{ title }}</p>
      <IllustChip v-if="badge" :label="badge" tone="soft" size="sm" />
    </div>
    <ul :class="title && 'mt-[0.4em]'">
      <li v-for="(r, i) in rows" :key="i" class="flex items-center gap-[0.5em] border-b border-default py-[0.5em] last:border-0" :class="r.on && '-mx-[0.4em] rounded-[0.4em] border-transparent bg-accent-soft px-[0.4em]'">
        <UIcon v-if="r.check !== undefined" :name="r.check ? 'i-tabler-square-check-filled' : 'i-tabler-square'" class="size-[1.1em] shrink-0" :class="r.check ? 'text-accent' : 'text-dimmed'" />
        <span v-if="r.icon" class="grid size-[1.6em] shrink-0 place-items-center rounded-[0.4em] bg-muted text-muted"><UIcon :name="r.icon" class="size-[1em]" /></span>
        <span class="min-w-0 flex-1">
          <span class="block truncate text-[0.6875em] font-semibold text-highlighted">{{ r.label }}</span>
          <span v-if="r.sub" class="block truncate text-[0.5625em] text-muted">{{ r.sub }}</span>
        </span>
        <span v-if="r.value" class="shrink-0 text-[0.6875em] text-toned tabular-nums">{{ r.value }}</span>
        <span v-if="r.tag" class="shrink-0 rounded-full px-[0.6em] py-[0.15em] text-[0.5625em] font-semibold" :class="tagCls[r.tone ?? 'ok']">{{ r.tag }}</span>
      </li>
    </ul>
    <span v-if="action" class="mt-[0.6em] flex items-center justify-center rounded-[0.5em] bg-primary py-[0.5em] text-[0.6875em] font-semibold text-inverted">{{ action }}</span>
  </div>
</template>
