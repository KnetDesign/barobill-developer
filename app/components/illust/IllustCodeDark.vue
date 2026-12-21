<script setup lang="ts">
/**
 * BAROBILL API 코드 패널(짙은 남색) — 1-1 Hero 예시 B와 같은 톤(REF-079). 상품 Hero 공통.
 * 한글 의사코드만 쓴다(실제 API 경로·필드 이름·키 없음). 그래픽 내부 목업이라 팔레트 색 예외.
 * lines: [[글자, 종류], ...] 종류 k=동작 · s=문자열 · n=숫자 · m=항목 이름(흐림) · t=기본
 */
type Tok = [string, ('k' | 's' | 'n' | 'm' | 't')?]
defineProps<{ title?: string, lines: Tok[][], status?: string, result?: string }>()
const cls: Record<string, string> = { k: 'text-sky-300 font-semibold', s: 'text-teal-300', n: 'text-violet-300', m: 'text-slate-400', t: 'text-slate-300' }
</script>

<template>
  <div class="overflow-hidden rounded-[0.875em] bg-[#0f1a33] ring-1 ring-white/10">
    <div class="flex items-center gap-[0.375em] border-b border-white/10 px-[1em] py-[0.6em]">
      <i class="size-[0.5em] rounded-full bg-white/20" /><i class="size-[0.5em] rounded-full bg-white/20" /><i class="size-[0.5em] rounded-full bg-white/20" />
      <span class="ml-[0.5em] font-mono text-[0.625em] font-semibold tracking-[0.06em] text-slate-300">{{ title ?? 'BAROBILL API' }}</span>
      <span v-if="status" class="ml-auto rounded-full bg-emerald-400/15 px-[0.6em] py-[0.15em] font-mono text-[0.5625em] font-semibold whitespace-nowrap text-emerald-300">{{ status }}</span>
    </div>
    <div class="px-[1em] py-[0.7em] font-mono text-[0.625em] leading-[1.75]">
      <p v-for="(ln, i) in lines" :key="i" class="whitespace-pre"><span v-for="(t, j) in ln" :key="j" :class="cls[t[1] ?? 't']">{{ t[0] }}</span></p>
      <p v-if="result" class="mt-[0.3em] whitespace-pre text-emerald-300">✓ {{ result }}</p>
    </div>
  </div>
</template>
