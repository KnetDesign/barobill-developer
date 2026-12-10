<script setup lang="ts">
/**
 * 02-2 연동 편의성 — 뒤: 바로빌 개발자 문서 화면(‘AI로 열기’ 버튼) · 앞: 터미널 창.
 * AI 도구 이름·로고, API 호출 결과 보증 줄, 개발 서버 주소, 가짜 키는 그리지 않는다.
 */
defineProps<{ prompt: string, steps: string[], reference: string, quote: { text: string, who: string, meta: string } }>()
</script>

<template>
  <div data-component="GraphicDocsTerminal" class="flex w-full flex-col gap-4 rounded-2xl bg-muted p-5 sm:p-8 lg:aspect-[696/640] lg:justify-center">
    <!-- 문서 화면 -->
    <div class="overflow-hidden rounded-xl bg-default ring-1 ring-default" data-slot="docs-window">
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
    <div class="rounded-xl bg-neutral-900 p-4 font-mono text-[12px] leading-5 text-neutral-300 sm:ml-10 dark:ring-1 dark:ring-white/10" data-slot="terminal">
      <p class="text-white"><span class="text-brand-300">›</span> {{ prompt }}</p>
      <p v-for="s in steps" :key="s" class="mt-1"><span class="text-emerald-300">✓</span> {{ s }}</p>
      <p class="mt-1 text-neutral-500">{{ reference }}</p>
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
