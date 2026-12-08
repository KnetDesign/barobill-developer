<script setup lang="ts">
/** 코드 창 — REST/SOAP · 언어 탭. 화면설계서 규칙: 가짜 엔드포인트·메서드명 금지 → 자리 표시 */
import type { LabConcept } from '~/data/lab/concepts'
const props = withDefaults(defineProps<{ c: LabConcept; langs?: string[]; caption?: string }>(), {
  langs: () => ['Java', 'Node.js', 'Python', '.NET', 'PHP', 'ASP', 'Delphi', 'PowerBuilder', 'Visual Basic'],
  caption: '// REST · JSON 요청 예시 자리 — 발행 요청 → 상태 조회 2단'
})
const proto = ref<'REST' | 'SOAP'>('REST')
const lang = ref(props.langs[0])
const lines = [
  { w: 46, k: 'k' }, { w: 30, k: 'v', i: 1 }, { w: 58, k: 'v', i: 1 }, { w: 40, k: 's', i: 2 }, { w: 52, k: 's', i: 2 }, { w: 34, k: 's', i: 2 }, { w: 12, k: 'v', i: 1 }, { w: 0, k: '' }, { w: 38, k: 'k' }, { w: 62, k: 'v', i: 1 }, { w: 10, k: 'k' }
]
</script>

<template>
  <div class="overflow-hidden" :class="[c === 'b' ? 'border l-line-strong rounded-[var(--l-r-lg)]' : 'rounded-[var(--l-r-lg)] ring-1 ring-white/10 shadow-[0_30px_60px_-30px_rgba(4,10,31,.5)]', c === 'c' && 'ring-1 ring-white/70 dark:ring-white/10']">
    <div class="flex items-center gap-1 overflow-x-auto px-3 pt-3 [mask-image:linear-gradient(90deg,#000_90%,transparent)]" :class="c === 'b' ? 'border-b l-line bg-[var(--l-bg-alt)] pb-3' : 'bg-[#0b1226] pb-3'">
      <button v-for="p in (['REST', 'SOAP'] as const)" :key="p" type="button" class="rounded-[var(--l-r-sm)] px-3 py-1.5 text-[13px] font-bold" :class="proto === p ? (c === 'b' ? 'bg-[var(--l-ink)] text-[var(--l-bg)]' : 'bg-white/12 text-white') : (c === 'b' ? 'l-ink-3' : 'text-white/45')" @click="proto = p">{{ p }}</button>
      <span class="mx-2 h-4 w-px" :class="c === 'b' ? 'bg-[var(--l-line-strong)]' : 'bg-white/15'" />
      <button v-for="l in langs" :key="l" type="button" class="whitespace-nowrap rounded-[var(--l-r-sm)] px-2.5 py-1.5 text-[13px] font-semibold" :class="lang === l ? (c === 'b' ? 'l-accent' : 'text-[#93b4ff]') : (c === 'b' ? 'l-ink-3' : 'text-white/40 hover:text-white/70')" @click="lang = l">{{ l }}</button>
    </div>
    <div class="relative font-mono text-[13px] leading-[26px]" :class="c === 'b' ? 'bg-[var(--l-surface)] p-6' : 'bg-[#070d1f] p-6 text-white/80'">
      <p :class="c === 'b' ? 'l-ink-3' : 'text-white/40'">{{ caption }}</p>
      <p :class="c === 'b' ? 'l-ink-3' : 'text-white/40'">// {{ proto }} · {{ lang }}</p>
      <div class="mt-3 space-y-[10px]" aria-hidden="true">
        <div v-for="(l, i) in lines" :key="i" class="flex items-center gap-3">
          <span class="w-5 text-right text-[12px]" :class="c === 'b' ? 'l-ink-3 opacity-60' : 'text-white/25'">{{ i + 1 }}</span>
          <span :style="{ marginLeft: `${(l.i ?? 0) * 20}px`, width: `${l.w}%` }" class="h-2 rounded-full" :class="[!l.w && 'opacity-0', l.k === 'k' ? 'bg-[#6592ff]' : l.k === 's' ? (c === 'b' ? 'bg-[var(--l-accent-soft)]' : 'bg-[#93b4ff]/35') : (c === 'b' ? 'bg-[var(--l-line-strong)]' : 'bg-white/20')]" />
        </div>
      </div>
    </div>
  </div>
</template>
