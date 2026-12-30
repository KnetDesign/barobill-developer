<script setup lang="ts">
/**
 * 1-1 03 카드2 · AI 도구가 문서를 읽는 화면 — 바로빌 API 문서(뒤) + 프롬프트 → 코드가 써지는 모습(앞).
 * 02-2 메인 이미지(문서+터미널 단계 목록)와 겹치지 않게 단계 목록 없이 축약. AI 도구 이름·API 호출 장면 없음.
 */
const params = [['공급자 정보', '필수'], ['공급받는자 정보', '필수'], ['품목 · 금액', '필수']]
const lines: [string, ('k' | 's' | 'n' | 'm' | 't')?][][] = [
  [['const', 'k'], [' 세금계산서 = {', 't']],
  [['  공급자: ', 't'], ['"(주)바로상사"', 's']],
  [['  합계금액: ', 't'], ['1100000', 'n']],
  [['}', 't']]
]
</script>

<template>
  <IllustStage label="AI 도구가 바로빌 API 문서를 읽고 연동 코드를 작성하는 모습">
    <IllustWindow url="developers.barobill.co.kr/docs" class="absolute top-[6%] left-[6%] w-[60%]">
      <div class="p-[1em]">
        <div class="flex items-start justify-between gap-[0.5em]">
          <div><p class="text-[0.5625em] text-muted">문서 발행 · 전자세금계산서</p><p class="mt-[0.2em] text-[0.875em] font-bold text-highlighted">세금계산서 발행</p></div>
          <IllustChip label="AI로 열기" icon="i-lucide-sparkles" tone="soft" size="sm" />
        </div>
        <ul class="mt-[0.75em]">
          <li v-for="p in params" :key="p[0]" class="flex items-center justify-between border-t border-default py-[0.45em] text-[0.625em]">
            <span class="text-default">{{ p[0] }}</span><span class="font-semibold text-accent">{{ p[1] }}</span>
          </li>
        </ul>
      </div>
    </IllustWindow>
    <div class="illust-float absolute right-[6%] bottom-[8%] w-[50%] overflow-hidden rounded-[0.875em] bg-default ring-1 ring-default">
      <div class="flex items-center gap-[0.5em] border-b border-default px-[1em] py-[0.7em]">
        <UIcon name="i-lucide-sparkles" class="size-[1.1em] shrink-0 text-accent" />
        <span class="truncate text-[0.6875em] font-semibold text-highlighted">전자세금계산서 발행 코드 작성해 줘</span>
      </div>
      <IllustCodePanel :lines="lines" class="!rounded-none !ring-0 [&>div:first-child]:hidden" />
    </div>
  </IllustStage>
</template>
