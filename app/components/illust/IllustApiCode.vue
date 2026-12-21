<script setup lang="ts">
/**
 * 바로빌 API 코드 창(설계서 v64 Hero 기획팀 AI 시안 REF-146~183 형식) — 짙은 남색 · 머리 'BAROBILL API' · REST/SOAP 탭 · 줄 번호 · 마지막 줄 결과(초록).
 * 경로·필드는 화면설계서 주석에 적힌 공개 API 목록 기준. 인증키·실제 번호는 가린다(****). 그래픽 내부 목업이라 팔레트 색 예외.
 * lines: [[글자, 종류], ...] 종류 k=메서드 · p=경로 · s=문자열 · n=숫자 · m=키(흐림) · c=주석 · t=기본
 */
type Tok = [string, ('k' | 'p' | 's' | 'n' | 'm' | 'c' | 't')?]
withDefaults(defineProps<{ lines: Tok[][], result?: string, tabs?: boolean, title?: string, numbers?: boolean }>(), { tabs: true, title: '바로빌 API', numbers: true })
const cls: Record<string, string> = { k: 'text-sky-300 font-semibold', p: 'text-slate-200', s: 'text-amber-200', n: 'text-violet-300', m: 'text-teal-300', c: 'text-slate-500', t: 'text-slate-300' }
</script>

<template>
  <div class="overflow-hidden rounded-[0.875em] bg-[#0f1a33] ring-1 ring-white/10">
    <div class="flex items-center gap-[0.5em] border-b border-white/10 px-[1em] py-[0.55em]">
      <UIcon name="i-tabler-code" class="size-[0.9em] text-slate-400" />
      <span class="text-[0.625em] font-semibold whitespace-nowrap text-slate-200">{{ title }}</span>
      <span v-if="tabs" class="ml-[0.4em] flex rounded-full bg-white/5 p-[0.15em] text-[0.5em] font-semibold">
        <span class="rounded-full bg-primary px-[0.8em] py-[0.15em] text-white">REST</span><span class="px-[0.8em] py-[0.15em] text-slate-500">SOAP</span>
      </span>
    </div>
    <div class="py-[0.7em] pr-[1em] font-mono text-[0.5625em] leading-[1.85]" :class="numbers ? 'pl-[0.6em]' : 'pl-[1.2em]'">
      <p v-for="(ln, i) in lines" :key="i" class="flex whitespace-pre">
        <span v-if="numbers" class="w-[1.8em] shrink-0 pr-[0.8em] text-right text-slate-600 select-none">{{ i + 1 }}</span>
        <span><span v-for="(t, j) in ln" :key="j" :class="cls[t[1] ?? 't']">{{ t[0] }}</span></span>
      </p>
      <p v-if="result" class="flex whitespace-pre text-emerald-300">
        <span v-if="numbers" class="w-[1.8em] shrink-0 pr-[0.8em] text-right text-slate-600 select-none">{{ lines.length + 1 }}</span>✓ {{ result }}
      </p>
    </div>
  </div>
</template>
