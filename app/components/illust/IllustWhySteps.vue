<script setup lang="ts">
/**
 * 메인 02 연동 편의성 · 사용자 시안(2026-12-14) — 왼쪽 코드 창(어두운 면) + 오른쪽 3단계 칩(인증키 발급 · AI로 연동코드작성 · 무료 테스트 호출).
 * 코드 글자는 기존 메인 GraphicDocsNodes와 같은 문구. 캔버스 20×12em(가운데 맞춤).
 */
const steps = [
  { t: '인증키 발급' },
  { t: 'AI로 연동코드작성', on: true },
  { t: '무료 테스트 호출' }
]
</script>

<template>
  <IllustStage label="코드 창 옆으로 인증키 발급, AI로 연동 코드 작성, 무료 테스트 호출 3단계" :ratio="1.667" :units="20">
    <div class="absolute top-1/2 left-[0.4em] flex w-[9.4em] -translate-y-1/2 flex-col rounded-[0.6em] bg-neutral-900 p-[0.75em] font-mono text-[1em] ring-1 ring-black/5">
      <p class="flex items-center gap-[0.6em] text-[0.5em]"><span class="tracking-[0.15em] text-white">•••</span><span class="font-bold text-brand-300">REST</span><span class="text-neutral-400">/tax-invoice</span></p>
      <div class="mt-[0.6em] space-y-[0.15em] text-[0.5625em] leading-[1.7]">
        <p><span class="text-brand-300">const</span> <span class="text-neutral-200">res =</span> <span class="text-brand-300">await</span></p>
        <p class="pl-[0.8em] text-neutral-500">barobill.taxInvoice</p>
        <p class="pl-[1.6em] text-neutral-500">.issue(invoice)</p>
        <p class="pt-[0.3em] text-emerald-300">// 200 OK</p>
      </div>
      <div class="mt-[0.7em] flex items-center gap-[0.5em]">
        <span class="grid size-[1.4em] shrink-0 place-items-center rounded-full bg-primary text-white"><UIcon name="i-tabler-plus" class="size-[0.8em]" /></span>
        <span class="flex-1 rounded-[0.35em] bg-white/10 px-[0.6em] py-[0.35em] text-[0.4375em] text-neutral-300"><b class="text-brand-300">REST</b> /tax-invoice</span>
      </div>
    </div>
    <ul class="absolute top-1/2 right-[0.4em] w-[8.6em] -translate-y-1/2 space-y-[0.5em]">
      <li v-for="s in steps" :key="s.t" class="flex items-center gap-[0.5em] rounded-[0.5em] px-[0.6em] py-[0.62em]" :class="s.on ? 'illust-float bg-primary text-white' : 'bg-accent-soft text-highlighted shadow-[0_0.3em_0.8em_-0.5em_rgb(15_23_42/.25)]'">
        <span v-if="s.on" class="grid size-[1.35em] shrink-0 place-items-center rounded-full bg-white/25"><UIcon name="i-tabler-plus" class="size-[0.85em]" /></span>
        <span class="text-[0.75em] font-bold whitespace-nowrap">{{ s.t }}</span>
      </li>
    </ul>
  </IllustStage>
</template>
