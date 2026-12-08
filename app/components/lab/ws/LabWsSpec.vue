<script setup lang="ts">
/** 화면설계서 디자이너 주석(기획 의도 · 동작 명세)을 들여쓰기 목록으로 보여 준다. */
import type { SpecSection } from '~/utils/workspace'

const props = defineProps<{ section?: SpecSection, concept?: 'a' | 'b' }>()
type Line = { d: number, t: string, k?: number }
const blocks = computed(() => (props.section?.blocks ?? []).map((b) => {
  const by = b.concept as Record<string, Line[]>
  const extra = props.concept ? by[props.concept] ?? [] : Object.values(by).flat()
  const lines = [...(b.common as Line[]), ...extra]
  const min = Math.min(...lines.filter(l => !l.k).map(l => l.d), 99)
  return { title: b.title, lines: lines.map(l => ({ ...l, d: l.k ? 0 : Math.max(0, Math.min(3, l.d - (min === 99 ? 0 : min) + 0)) })) }
}))
</script>

<template>
  <div v-if="blocks.length" class="space-y-6">
    <section v-for="b in blocks" :key="b.title">
      <h4 class="lab-mono lab-cap lab-dim mb-2 uppercase tracking-[.08em]">{{ b.title }}</h4>
      <ul class="space-y-1.5">
        <li
          v-for="(l, i) in b.lines" :key="i" class="lab-small"
          :class="l.k === 1 ? 'pt-2 font-semibold text-[var(--lab-ink)]' : l.k === 2 ? 'border border-[var(--lab-accent)] px-2 py-1 text-[var(--lab-accent)]' : 'lab-mute'"
          :style="{ paddingLeft: l.k ? undefined : `${l.d * 14 + 12}px` }"
        >
          <span v-if="!l.k" class="-ml-3 mr-1.5 inline-block size-1 translate-y-[-3px] rounded-full bg-current opacity-60" />{{ l.t }}
        </li>
      </ul>
    </section>
  </div>
  <p v-else class="lab-small lab-dim">이 섹션에는 디자이너 주석이 없습니다.</p>
</template>
