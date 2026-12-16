<script setup lang="ts">
/**
 * 02 연동 편의성(328 시안 수치 그대로) — 526×540 구성: 뒤 문서 창(480×316) · 오른쪽 아래 겹친 터미널(361×228, x165 y152) · 아래 고객 인용(388×113, y427).
 * md 이상은 시안 좌표로 절대 배치, 그보다 좁으면 세로로 쌓는다. AI 도구 이름·로고, 개발 서버 주소, 가짜 키는 그리지 않는다.
 * 탭형 연동(사용자 승인 UX): 0 AI(터미널) · 1 문서(문서 창) · 2 SDK·예제(터미널 자리에 SDK 카드) 강조, 나머지 옅게.
 */
withDefaults(defineProps<{ prompt: string, steps: string[], reference: string, quote: { text: string, who: string, meta: string }, active?: number }>(), { active: 0 })
const hi = (on: boolean) => on ? 'ring-2 ring-primary opacity-100' : 'ring-2 ring-transparent opacity-60'
const rows = [[77, 51, 154], [92, 46, 193], [72, 57, 141]]
</script>

<template>
  <GraphicPanel>
    <div data-component="GraphicDocsTerminal" class="relative flex w-full max-w-[526px] flex-col gap-6 md:block md:h-[540px] lg:max-xl:[zoom:0.8]">
      <!-- 문서 창 -->
      <div class="relative h-[316px] w-full overflow-hidden rounded-[13.5px] bg-default shadow-[1.5px_5px_11px_3.7px_rgb(229_231_235/0.71)] transition-[opacity,box-shadow] duration-300 md:absolute md:top-0 md:left-0 md:w-[480px] dark:shadow-[0_6px_22px_-8px_rgb(0_0_0/0.6)]" :class="hi(active !== 0)" data-slot="docs-window" aria-hidden="true">
        <div class="flex h-[42px] items-center border-b border-default px-3">
          <span class="flex gap-[5px]"><i class="size-[7px] rounded-full bg-[#d1d5dc] dark:bg-white/25" /><i class="size-[7px] rounded-full bg-[#d1d5dc] dark:bg-white/25" /><i class="size-[7px] rounded-full bg-[#d1d5dc] dark:bg-white/25" /></span>
          <span class="ml-3 min-w-0 flex-1 truncate text-[8.2px] leading-[13px] text-[#6a7282] dark:text-muted">developers.barobill.co.kr/docs</span>
          <span class="flex h-3.5 w-[81px] shrink-0 items-center rounded-[3.2px] border border-[#eef0f3] bg-[#f6f7f9] px-1.5 text-[5.6px] text-[#98a2b0] max-sm:hidden dark:border-white/10 dark:bg-white/5">문서 검색</span>
        </div>
        <ul class="absolute top-[54px] left-3 w-[88px] max-sm:hidden">
          <li class="mt-[5px] rounded-[9.6px] bg-[#f2f6ff] px-[9px] py-1 text-[12.8px] leading-[19.3px] font-semibold text-accent dark:bg-primary/15">시작하기</li>
          <li v-for="t in ['문서 발행', '데이터 조회', '메시지 전송', '오류 코드']" :key="t" class="px-[9px] pt-[9px] pb-[3.5px] text-[12.8px] leading-[19.3px] text-[#6a7282] dark:text-muted">{{ t }}</li>
        </ul>
        <div class="absolute top-[68px] right-0 left-[130px] max-sm:left-4">
          <p class="text-[12.7px] leading-[19px] text-[#6a7282] dark:text-muted">문서 발행 · 현금영수증</p>
          <p class="mt-[5px] text-[18.4px] leading-[27.6px] font-bold text-highlighted">현금영수증 발행</p>
          <i class="mt-[11px] block h-[9px] w-[317px] max-w-[85%] rounded-[3.9px] bg-[#eef0f3] dark:bg-white/10" /><i class="mt-[10px] block h-[9px] w-[241px] max-w-[65%] rounded-[3.9px] bg-[#eef0f3] dark:bg-white/10" />
          <p class="mt-[23px] text-[14.2px] leading-[17px] font-bold text-[#374150] dark:text-toned">요청</p>
          <div class="mt-[10px] w-[534px] overflow-hidden rounded-[7.7px] border border-[#eef0f3] dark:border-white/10">
            <div v-for="(r, i) in rows" :key="i" class="flex h-[28px] items-center gap-4 px-[13px] first:h-[27px]" :class="i === 0 ? 'bg-[#f6f7f9] dark:bg-white/5' : 'border-t border-[#eef0f3] dark:border-white/10'">
              <i v-for="(w, j) in r" :key="j" class="block h-1.5 rounded-[3.9px] bg-[#dfe3e8] dark:bg-white/15" :style="{ width: `${w}px` }" />
            </div>
          </div>
        </div>
        <span class="absolute top-[68px] left-[351px] inline-flex h-8 items-center gap-1 rounded-[9.7px] bg-primary px-[9px] text-[12.9px] leading-[17px] font-medium text-white max-sm:right-3 max-sm:left-auto"><UIcon name="i-lucide-sparkles" class="size-[17px]" />AI로 열기</span>
      </div>
      <!-- 터미널(오른쪽 아래 겹침) / SDK 카드(3번째 항목) -->
      <div class="relative md:absolute md:top-[152px] md:left-[165px] md:w-[361px]">
        <div class="rounded-[16px] bg-[#061226] p-5 font-mono text-[10.5px] leading-[17.5px] text-[#d1d5dc] shadow-[4.4px_3.5px_14px_rgb(11_20_48/0.35)] transition-[opacity,box-shadow] duration-300" :class="[hi(active === 0), active === 2 && 'invisible opacity-0']" data-slot="terminal">
          <p v-for="s in steps" :key="s" class="pt-[3px]"><span class="text-emerald-400">✓</span> {{ s }}</p>
          <p class="pt-[3px] text-[#6a7282]">{{ reference }}</p>
          <p class="mt-[66px] flex h-10 items-center gap-[11px] rounded-[10px] bg-[#1d293d] px-[15px] font-sans text-[14px] leading-5 font-semibold text-white"><UIcon name="i-lucide-sparkles" class="size-3.5 shrink-0 text-[#2b7fff]" />{{ prompt }}</p>
        </div>
        <div class="absolute inset-x-0 top-16 flex items-center gap-3 rounded-[16px] bg-default p-4 shadow-[0_8px_24px_rgb(11_20_48/0.18)] transition-[opacity,visibility] duration-300" :class="active === 2 ? 'visible opacity-100 ring-2 ring-primary' : 'invisible opacity-0'" data-slot="sdk" :aria-hidden="active !== 2">
          <span class="grid size-9 shrink-0 place-items-center rounded-[10px] bg-accent-soft text-accent"><UIcon name="i-lucide-code-xml" class="size-5" /></span>
          <span class="min-w-0 flex-1"><b class="block text-[14px] leading-5 font-bold text-highlighted">SDK · 18개 언어 예제 코드</b>
            <span class="mt-2 flex gap-1.5" aria-hidden="true"><i v-for="n in 6" :key="n" class="block h-2 w-8 rounded-full bg-accented" /></span></span>
        </div>
      </div>
      <!-- 고객 인용 -->
      <blockquote class="w-full rounded-[12px] bg-default pt-5 pr-[19px] pb-[19px] pl-[29px] ring-[1.2px] ring-[#e5e7eb] md:absolute md:top-[427px] md:left-0 md:w-[388px] dark:ring-white/10" data-component="BbQuoteNode">
        <p class="text-[16px] leading-7 font-medium text-highlighted sm:text-[18px] sm:leading-[29.2px]">{{ quote.text }}</p>
        <footer class="mt-2.5 flex items-center gap-3">
          <span class="grid size-8 shrink-0 place-items-center rounded-full bg-[#f3f4f6] text-[11px] font-bold text-[#4a5565] dark:bg-white/10 dark:text-toned" aria-hidden="true">지</span>
          <span><b class="block text-[12px] leading-[17px] font-bold text-[#4a5565] dark:text-toned">{{ quote.who }}</b><span class="block text-[12px] leading-[17px] text-[#6a7282] dark:text-muted">{{ quote.meta }}</span></span>
        </footer>
      </blockquote>
    </div>
  </GraphicPanel>
</template>
