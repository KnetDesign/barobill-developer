<script setup lang="ts">
/**
 * 02-2 왼쪽 이미지(REF-062) — 뒤: 바로빌 개발자 문서 화면('AI로 열기' 버튼 보이게) · 앞: 터미널(그림자로 층 분리)
 * 터미널 문구는 화면설계서 그대로. 그리지 않음: AI 도구 이름·로고, 결과 보증 줄, 개발 서버 주소, 가짜 키.
 * 고객 인용 노드는 이미지 왼쪽 아래에 겹친다(HTML).
 */
defineProps<{ quote: { text: string; who: string; src: string } }>()
const term = [
  { p: '>', t: '바로빌 현금영수증 발행 연동 코드 작성해 줘', cls: 'text-white' },
  { p: '✓', t: 'llms.txt에서 관련 문서 찾음', cls: 'text-white/70' },
  { p: '✓', t: '현금영수증 문서(.md) 읽음', cls: 'text-white/70' },
  { p: '✓', t: '코드 작성 완료', cls: 'text-white/70' }
]
</script>

<template>
  <div class="relative">
    <div v-reveal class="g-panel g-tone-sky relative aspect-[696/712] w-full max-sm:aspect-[4/5]" role="img" aria-label="바로빌 개발자 문서 화면 위에 AI 에이전트가 llms.txt와 문서를 읽고 코드를 작성하는 터미널 창">
      <!-- 뒤: 문서 화면 -->
      <div class="absolute left-[6%] top-[8%] w-[80%]" data-pop style="--pd: 100ms">
        <LabGWindow tab="developers.barobill.co.kr">
          <div class="flex items-center justify-between border-b border-[var(--g-win-line)] px-4 py-2.5">
            <span class="flex items-center gap-2"><span class="size-3.5 rounded-[3px] bg-[var(--l-accent)]" /><span class="g-bar g-v w-16" /></span>
            <span class="inline-flex h-6 items-center gap-1 rounded-[6px] border border-[var(--l-accent)] px-2 text-[11px] font-bold text-[var(--l-accent)]"><UIcon name="i-tabler-sparkles" class="size-3" />AI로 열기</span>
          </div>
          <div class="flex">
            <div class="w-[28%] space-y-3 border-r border-[var(--g-win-line)] p-4" aria-hidden="true">
              <span class="g-bar g-c w-4/5" /><span class="g-bar w-3/5 bg-[var(--l-accent)]" /><span class="g-bar g-c w-2/3" /><span class="g-bar g-c w-1/2" /><span class="g-bar g-c w-3/4" /><span class="g-bar g-c w-2/5" />
            </div>
            <div class="flex-1 space-y-3 p-4 pb-24" aria-hidden="true">
              <p class="text-[13px] font-bold l-ink">현금영수증 발행</p>
              <span class="g-bar g-c w-11/12" /><span class="g-bar g-c w-4/5" /><span class="g-bar g-c w-2/3" />
              <div class="!mt-4 rounded-[6px] bg-[var(--l-bg-alt)] p-3"><p class="flex gap-2"><span class="g-bar g-k w-10" /><span class="g-bar g-v w-24" /></p><p class="mt-2.5 flex gap-2 pl-3"><span class="g-bar g-s w-28" /></p></div>
              <span class="g-bar g-c w-3/4" /><span class="g-bar g-c w-1/2" />
            </div>
          </div>
        </LabGWindow>
      </div>
      <!-- 앞: 터미널 -->
      <div data-pop style="--pd: 450ms" class="absolute right-[5%] top-[46%] w-[68%] max-sm:top-[36%] max-sm:right-[3%] max-sm:w-[86%]">
        <LabGWindow term label="terminal">
          <div class="space-y-2.5 px-4 py-4 text-[12px] leading-[1.55] sm:text-[13px]">
            <p v-for="l in term" :key="l.t" class="flex gap-2.5" :class="l.cls"><span class="w-3 shrink-0 font-mono" :class="l.p === '✓' ? 'text-[#4ade80]' : 'text-[#7aa2ff]'">{{ l.p }}</span><span>{{ l.t }}</span></p>
            <p class="flex gap-2.5 border-t border-white/10 pt-2.5 text-white/60"><span>↳</span><span>참조: 현금영수증 발행 API 문서</span></p>
          </div>
        </LabGWindow>
      </div>
    </div>
    <!-- 고객 인용 노드 -->
    <figure v-reveal="500" class="g-win relative z-10 -mt-14 ml-4 w-[min(320px,86%)] p-5 lg:absolute lg:-bottom-8 lg:-left-6 lg:m-0">
      <blockquote class="text-[15px] font-bold leading-[1.55] tracking-[-0.01em] l-ink">{{ quote.text }}</blockquote>
      <figcaption class="mt-4 flex items-center gap-3">
        <span class="grid size-8 shrink-0 place-items-center rounded-full border border-dashed l-line-strong text-[11px] l-ink-3" title="파비콘 자리">ICO</span>
        <span><span class="block text-[13px] font-bold l-ink">{{ quote.who }}</span><span class="block text-[12px] l-ink-3">{{ quote.src }}</span></span>
      </figcaption>
    </figure>
  </div>
</template>
