<script setup lang="ts">
import type { LabConcept } from '~/data/lab/concepts'
import { TBD } from '~/data/lab/products'
defineProps<{ c: LabConcept; items: [string, string][]; open?: boolean }>()
</script>

<template>
  <div :class="c === 'c' ? 'space-y-3' : 'border-t l-line-strong'">
    <!-- 답은 닫혀 있어도 DOM에 유지(GEO) — details 사용 -->
    <details
      v-for="([q, a], i) in items" :key="q" :open="open || i === 0"
      class="group"
      :class="c === 'c' ? 'l-card !rounded-[var(--l-r-md)] px-6' : 'border-b l-line'"
    >
      <summary class="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
        <span class="flex items-baseline gap-4">
          <span v-if="c === 'b'" class="l-num w-6 shrink-0 text-[13px] font-semibold l-ink-3">{{ String(i + 1).padStart(2, '0') }}</span>
          <span class="text-[18px] font-bold leading-[1.5] tracking-[-0.02em] l-ink">{{ q }}</span>
        </span>
        <span class="grid size-8 shrink-0 place-items-center rounded-full transition group-open:rotate-45" :class="c === 'a' ? 'bg-[var(--l-accent-soft)] l-accent' : 'l-ink-3'"><UIcon name="i-tabler-plus" class="size-5" /></span>
      </summary>
      <div class="pb-6 pr-12" :class="c === 'b' && 'pl-10'">
        <span v-if="a.startsWith(TBD)" class="l-tbd">미확정</span><span v-if="a.startsWith(TBD) && a.length > 3" class="l-body ml-2">{{ a.slice(5) }}</span>
        <p v-else class="l-body max-w-[760px]">{{ a }}</p>
      </div>
    </details>
  </div>
</template>
