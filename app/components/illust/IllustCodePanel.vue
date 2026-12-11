<script setup lang="ts">
/**
 * API 콘솔 패널(밝은 톤) — 요청/응답을 한글 의사코드로 보여 준다. 실제 API 경로·필드 이름·키는 쓰지 않는다.
 * lines: [[글자, 종류], ...] 종류 k=키워드(파랑) · s=문자열(청록) · n=숫자(보라) · m=흐림 · o=성공
 */
type Tok = [string, ('k' | 's' | 'n' | 'm' | 'o' | 't')?]
withDefaults(defineProps<{ title?: string, lines: Tok[][], status?: string }>(), {})
const cls: Record<string, string> = { k: 'text-accent font-semibold', s: 'text-teal-600', n: 'text-violet-600', m: 'text-dimmed', o: 'text-emerald-600 font-semibold', t: 'text-default' }
</script>

<template>
  <div class="illust-float overflow-hidden rounded-[0.875em] bg-default ring-1 ring-default">
    <div class="flex items-center gap-[0.375em] border-b border-default bg-muted px-[0.875em] py-[0.5em]">
      <i class="size-[0.5em] rounded-full bg-accented" /><i class="size-[0.5em] rounded-full bg-accented" /><i class="size-[0.5em] rounded-full bg-accented" />
      <span v-if="title" class="ml-[0.5em] font-mono text-[0.625em] font-bold tracking-[0.06em] text-toned">{{ title }}</span>
    </div>
    <div class="px-[0.9em] py-[0.75em] font-mono text-[0.6875em] leading-[1.75]">
      <p v-for="(ln, i) in lines" :key="i" class="flex gap-[0.8em] whitespace-pre">
        <span class="w-[1.2em] shrink-0 text-right text-dimmed/70">{{ i + 1 }}</span>
        <span><span v-for="(t, j) in ln" :key="j" :class="cls[t[1] ?? 't']">{{ t[0] }}</span></span>
      </p>
      <p v-if="status" class="mt-[0.5em] inline-flex items-center gap-[0.4em] rounded-full bg-emerald-50 px-[0.7em] py-[0.15em] font-semibold text-emerald-700"><i class="size-[0.5em] rounded-full bg-emerald-500" />{{ status }}</p>
    </div>
  </div>
</template>
