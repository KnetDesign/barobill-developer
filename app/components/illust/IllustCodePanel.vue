<script setup lang="ts">
/**
 * API 콘솔 패널(밝은 톤) — 요청을 한글 의사코드로 보여 준다. 실제 API 경로·필드 이름·키는 쓰지 않는다.
 * lines: [[글자, 종류], ...] 종류 k=키워드 · s=문자열 · n=숫자 · m=흐림
 */
type Tok = [string, ('k' | 's' | 'n' | 'm' | 't')?]
defineProps<{ title?: string, lines: Tok[][], status?: string }>()
const cls: Record<string, string> = { k: 'text-accent font-semibold', s: 'text-teal-600', n: 'text-violet-600', m: 'text-dimmed', t: 'text-default' }
</script>

<template>
  <div class="overflow-hidden rounded-[0.875em] bg-default ring-1 ring-default">
    <div class="flex items-center gap-[0.375em] border-b border-default px-[1em] py-[0.625em]">
      <i class="size-[0.5em] rounded-full bg-accented" /><i class="size-[0.5em] rounded-full bg-accented" /><i class="size-[0.5em] rounded-full bg-accented" />
      <span v-if="title" class="ml-[0.5em] font-mono text-[0.625em] font-semibold tracking-[0.04em] text-muted">{{ title }}</span>
    </div>
    <div class="px-[1em] py-[0.875em] font-mono text-[0.6875em] leading-[1.8]">
      <p v-for="(ln, i) in lines" :key="i" class="whitespace-pre"><span v-for="(t, j) in ln" :key="j" :class="cls[t[1] ?? 't']">{{ t[0] }}</span></p>
      <p v-if="status" class="mt-[0.5em] text-accent font-semibold">← {{ status }}</p>
    </div>
  </div>
</template>
