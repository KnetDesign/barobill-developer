<script setup lang="ts">
/**
 * 02 연동 편의성(328 시안) — 뒤: 바로빌 개발자 문서 창(‘AI로 열기’) · 앞(오른쪽 아래 겹침): 터미널 · 아래: 고객 인용.
 * AI 도구 이름·로고, 개발 서버 주소, 가짜 키는 그리지 않는다.
 * 탭형 연동: 0 AI(터미널) · 1 문서(문서 창) · 2 SDK·예제(터미널 자리에 SDK 카드) 강조, 나머지 옅게.
 */
withDefaults(defineProps<{ prompt: string, steps: string[], reference: string, quote: { text: string, who: string, meta: string }, active?: number }>(), { active: 0 })
const hi = (on: boolean) => on ? 'ring-2 ring-primary opacity-100' : 'ring-2 ring-transparent opacity-60'
</script>

<template>
  <GraphicPanel>
    <div data-component="GraphicDocsTerminal" class="relative flex w-full max-w-[526px] flex-col gap-10 sm:gap-[69px]">
      <!-- 문서 창 -->
      <div class="w-full overflow-hidden rounded-[13px] bg-default shadow-[0_6px_22px_-8px_rgb(16_24_40/0.25)] transition-[opacity,box-shadow] duration-300 sm:w-[91%]" :class="hi(active !== 0)" data-slot="docs-window">
        <div class="flex items-center gap-1.5 border-b border-default px-3 py-2.5">
          <span class="flex gap-1" aria-hidden="true"><i class="size-[7px] rounded-full bg-neutral-300" /><i class="size-[7px] rounded-full bg-neutral-300" /><i class="size-[7px] rounded-full bg-neutral-300" /></span>
          <span class="ml-2 truncate font-mono text-[11px] text-muted">developers.barobill.co.kr/docs</span>
          <span class="ml-auto h-3.5 w-20 rounded-[3px] bg-muted ring-1 ring-default max-sm:hidden" aria-hidden="true" />
        </div>
        <div class="grid grid-cols-[92px_1fr] gap-3 p-3 max-sm:grid-cols-1">
          <ul class="space-y-0.5 text-[13px] leading-5 max-sm:hidden" aria-hidden="true">
            <li class="rounded-[10px] bg-accent-soft px-2 py-1 font-semibold text-accent">시작하기</li>
            <li class="px-2 py-1.5 text-muted">문서 발행</li>
            <li class="px-2 py-1.5 text-muted">데이터 조회</li>
            <li class="px-2 py-1.5 text-muted">메시지 전송</li>
            <li class="px-2 py-1.5 text-muted">오류 코드</li>
          </ul>
          <div class="px-1 pt-1">
            <div class="flex items-start justify-between gap-3">
              <div>
                <p class="text-[13px] leading-5 text-muted">문서 발행 · 현금영수증</p>
                <p class="mt-1 text-[18px] font-bold leading-7 text-highlighted">현금영수증 발행</p>
              </div>
              <span class="inline-flex items-center gap-1 rounded-[10px] bg-primary px-2 py-1.5 text-[13px] font-medium leading-5 text-white"><UIcon name="i-lucide-sparkles" class="size-4" />AI로 열기</span>
            </div>
            <div class="mt-3 space-y-2" aria-hidden="true">
              <i class="block h-2 w-full rounded bg-elevated" /><i class="block h-2 w-3/4 rounded bg-elevated" />
            </div>
            <p class="mt-4 text-[14px] font-bold leading-5 text-toned">요청</p>
            <div class="mt-2 overflow-hidden rounded-lg ring-1 ring-default" aria-hidden="true">
              <div v-for="r in 3" :key="r" class="flex gap-4 border-default px-3 py-2.5" :class="r === 1 ? 'bg-muted' : 'border-t'">
                <i class="block h-1.5 w-16 rounded bg-accented" /><i class="block h-1.5 w-10 rounded bg-accented" /><i class="block h-1.5 w-28 rounded bg-accented" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- 터미널(오른쪽 아래 겹침) / SDK 카드(3번째 항목) -->
      <div class="relative sm:absolute sm:top-[152px] sm:left-[31%] sm:w-[69%]">
        <div class="rounded-2xl bg-[#061226] p-5 font-mono text-[13px] leading-5 text-neutral-300 shadow-[4px_4px_14px_rgb(11_20_48/0.35)] transition-[opacity,box-shadow] duration-300" :class="[hi(active === 0), active === 2 && 'invisible opacity-0']" data-slot="terminal">
          <p v-for="s in steps" :key="s" class="mt-1 first:mt-0"><span class="text-emerald-400">✓</span> {{ s }}</p>
          <p class="mt-1 text-neutral-500">{{ reference }}</p>
          <p class="mt-[18px] flex items-center gap-2.5 rounded-[10px] bg-[#1d293d] px-[15px] py-2.5 font-sans text-[14px] font-semibold leading-5 text-white"><UIcon name="i-lucide-sparkles" class="size-4 shrink-0 text-[#2b7fff]" />{{ prompt }}</p>
        </div>
        <div class="absolute inset-x-0 top-16 flex items-center gap-3 rounded-2xl bg-default p-4 shadow-[0_8px_24px_rgb(11_20_48/0.18)] transition-[opacity,visibility] duration-300" :class="active === 2 ? 'visible opacity-100 ring-2 ring-primary' : 'invisible opacity-0'" data-slot="sdk" :aria-hidden="active !== 2">
          <span class="grid size-9 shrink-0 place-items-center rounded-[10px] bg-accent-soft text-accent"><UIcon name="i-lucide-code-xml" class="size-5" /></span>
          <span class="min-w-0 flex-1"><b class="block text-[14px] font-bold leading-5 text-highlighted">SDK · 18개 언어 예제 코드</b>
            <span class="mt-2 flex gap-1.5" aria-hidden="true"><i v-for="n in 6" :key="n" class="block h-2 w-8 rounded-full bg-accented" /></span></span>
        </div>
      </div>
      <!-- 고객 인용 -->
      <blockquote class="w-full rounded-xl bg-default py-5 pr-5 pl-7 ring-1 ring-default sm:w-[74%]" data-component="BbQuoteNode">
        <p class="text-[16px] font-medium leading-7 text-highlighted sm:text-[18px] sm:leading-[29px]">{{ quote.text }}</p>
        <footer class="mt-2.5 flex items-center gap-3">
          <span class="grid size-8 shrink-0 place-items-center rounded-full bg-elevated text-[11px] font-bold text-toned" aria-hidden="true">지</span>
          <span><b class="block text-[12px] font-bold leading-4 text-toned">{{ quote.who }}</b><span class="block text-[12px] leading-4 text-muted">{{ quote.meta }}</span></span>
        </footer>
      </blockquote>
    </div>
  </GraphicPanel>
</template>
