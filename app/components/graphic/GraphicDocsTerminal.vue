<script setup lang="ts">
/**
 * 02-2 연동 편의성 — 뒤: 바로빌 개발자 문서 화면(‘AI로 열기’ 버튼) · 앞: 터미널 창.
 * AI 도구 이름·로고, API 호출 결과 보증 줄, 개발 서버 주소, 가짜 키는 그리지 않는다.
 */
withDefaults(defineProps<{ prompt: string, steps: string[], reference: string, quote: { text: string, who: string, meta: string }, active?: number }>(), { active: 0 })
/* 탭형 연동: 0 AI(터미널) · 1 문서(문서 화면) · 2 SDK·예제(언어 칩) 강조, 나머지 옅게 */
const hi = (i: number, a: number) => a === i ? 'ring-2 ring-primary opacity-100' : 'opacity-60'
</script>

<template>
  <div data-component="GraphicDocsTerminal" class="flex w-full flex-col gap-4 rounded-2xl bg-muted p-5 sm:p-8 lg:aspect-[696/640] lg:justify-center">
    <!-- 문서 화면 -->
    <div class="overflow-hidden rounded-xl bg-default ring-1 ring-default transition-[opacity,box-shadow] duration-300" :class="hi(1, active)" data-slot="docs-window">
      <div class="flex items-center gap-2 border-b border-default px-4 py-2.5">
        <span class="flex gap-1.5" aria-hidden="true"><i class="size-2.5 rounded-full bg-neutral-300" /><i class="size-2.5 rounded-full bg-neutral-300" /><i class="size-2.5 rounded-full bg-neutral-300" /></span>
        <span class="ml-2 truncate font-mono text-[11px] text-muted">developers.barobill.co.kr/docs</span>
      </div>
      <div class="grid grid-cols-[120px_1fr] gap-4 p-4 max-sm:grid-cols-1">
        <ul class="space-y-1 text-[12px] max-sm:hidden" aria-hidden="true">
          <li class="rounded-md bg-accent-soft px-2 py-1 font-semibold text-accent">시작하기</li>
          <li class="px-2 py-1 text-muted">문서 발행</li>
          <li class="px-2 py-1 text-muted">데이터 조회</li>
          <li class="px-2 py-1 text-muted">메시지 전송</li>
          <li class="px-2 py-1 text-muted">오류 코드</li>
        </ul>
        <div>
          <div class="flex items-start justify-between gap-3">
            <div>
              <p class="text-[11px] text-muted">문서 발행 · 현금영수증</p>
              <p class="mt-1 text-[16px] font-bold leading-6 text-highlighted">현금영수증 발행</p>
            </div>
            <UButton size="xs" color="primary" variant="soft" icon="i-lucide-sparkles" label="AI로 열기" tabindex="-1" />
          </div>
          <div class="mt-3 space-y-1.5" aria-hidden="true">
            <i class="block h-2 w-full rounded bg-neutral-100 dark:bg-neutral-800" /><i class="block h-2 w-4/5 rounded bg-neutral-100 dark:bg-neutral-800" /><i class="block h-2 w-3/5 rounded bg-neutral-100 dark:bg-neutral-800" />
          </div>
        </div>
      </div>
    </div>
    <!-- 터미널 -->
    <div class="rounded-xl bg-neutral-900 p-4 font-mono text-[13px] leading-5 text-neutral-300 transition-[opacity,box-shadow] duration-300 sm:ml-10" :class="hi(0, active)" data-slot="terminal">
      <p class="text-white"><span class="text-brand-300">›</span> {{ prompt }}</p>
      <p v-for="s in steps" :key="s" class="mt-1"><span class="text-emerald-300">✓</span> {{ s }}</p>
      <p class="mt-1 text-neutral-500">{{ reference }}</p>
    </div>
    <!-- SDK·예제 코드 (언어 이름은 확정 목록 전이라 막대로) -->
    <div class="flex items-center gap-3 rounded-xl bg-default p-4 ring-1 ring-default transition-[opacity,box-shadow] duration-300 sm:mr-10" :class="hi(2, active)" data-slot="sdk">
      <span class="grid size-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent"><UIcon name="i-lucide-code-xml" class="size-5" /></span>
      <span class="min-w-0 flex-1"><b class="block text-[14px] font-bold leading-5 text-highlighted">SDK · 18개 언어 예제 코드</b>
        <span class="mt-2 flex gap-1.5" aria-hidden="true"><i v-for="n in 6" :key="n" class="block h-2 w-8 rounded-full bg-neutral-200 dark:bg-neutral-700" /></span></span>
    </div>
    <!-- 고객 인용 -->
    <blockquote class="rounded-xl bg-default p-4 ring-1 ring-default sm:mr-16" data-component="BbQuoteNode">
      <p class="type-body font-semibold text-highlighted">{{ quote.text }}</p>
      <footer class="mt-3 flex items-center gap-3">
        <span class="grid size-8 shrink-0 place-items-center rounded-full bg-neutral-100 text-[11px] font-bold text-neutral-600 max-sm:hidden" aria-hidden="true">지</span>
        <span><b class="type-caption block font-bold text-highlighted">{{ quote.who }}</b><span class="type-caption block text-muted">{{ quote.meta }}</span></span>
      </footer>
    </blockquote>
  </div>
</template>
