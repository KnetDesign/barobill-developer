<script setup lang="ts">
/**
 * 1-1 03 카드2 · AI 도구가 문서를 읽는 화면 — 바로빌 API 문서(뒤) + 프롬프트 → 코드가 써지는 모습(앞).
 * 02-2 메인 이미지(문서+터미널 단계 목록)와 겹치지 않게 단계 목록 없이 축약. AI 도구 이름·API 호출 장면 없음.
 */
/** 카드 칩과 같은 3종(설계서 12-15판: OpenAPI · llms.txt · 18개 언어 예제코드 — Postman은 카드1로 이동) */
const formats = ['OpenAPI', 'llms.txt', '18개 언어 예제']
const params = [['공급자 정보', '필수'], ['공급받는자 정보', '필수'], ['품목 · 금액', '필수']]
const lines: [string, ('k' | 's' | 'n' | 'm' | 't')?][][] = [
  [['const', 'k'], [' 세금계산서 = {', 't']],
  [['  공급자: ', 't'], ['"(주)바로상사"', 's']],
  [['  합계금액: ', 't'], ['1100000', 'n']],
  [['}', 't']]
]
/** Figma 보안 카드 이미지 자리(401×345 등)처럼 세로가 긴 박스용 비율 */
const props = withDefaults(defineProps<{ ratio?: number, units?: number, accent?: boolean }>(), { ratio: 1.6, accent: false })
const tall = computed(() => props.ratio < 1.4)
</script>

<template>
  <IllustStage :ratio="ratio" :units="props.units ?? (tall ? 29 : 37.5)" label="AI 도구가 바로빌 API 문서를 읽고 연동 코드를 작성하는 모습">
    <IllustWindow url="developers.barobill.co.kr/docs" :class="tall ? 'top-[7%] left-[6%] w-[82%]' : 'top-[6%] left-[6%] w-[60%]'" class="absolute">
      <div class="p-[1em]">
        <div class="flex items-start justify-between gap-[0.5em]">
          <div><p class="text-[0.5625em] text-muted">REST API › 세금계산서</p><p class="mt-[0.2em] text-[0.875em] font-bold text-highlighted">세금계산서 발행</p></div>
        </div>
        <div class="mt-[0.6em] flex flex-wrap gap-[0.3em]">
          <span v-for="f in formats" :key="f" class="inline-flex items-center gap-[0.25em] rounded-[0.4em] bg-accent-soft px-[0.5em] py-[0.25em] text-[0.5625em] font-semibold text-accent"><UIcon name="i-tabler-download" class="size-[1.1em]" />{{ f }}</span>
        </div>
        <ul class="mt-[0.75em]">
          <li v-for="p in params" :key="p[0]" class="flex items-center justify-between border-t border-default py-[0.45em] text-[0.625em]">
            <span class="text-default">{{ p[0] }}</span><span class="font-semibold text-accent">{{ p[1] }}</span>
          </li>
        </ul>
      </div>
    </IllustWindow>
    <div :class="tall ? 'w-[70%]' : 'w-[50%]'" class="illust-float absolute right-[6%] bottom-[7%] overflow-hidden rounded-[0.875em] bg-default ring-1 ring-default">
      <div class="flex items-center gap-[0.5em] border-b border-default px-[1em] py-[0.7em]">
        <UIcon name="i-lucide-sparkles" class="size-[1.1em] shrink-0 text-accent" />
        <span class="truncate text-[0.6875em] font-semibold text-highlighted">전자세금계산서 발행 코드 작성해 줘</span>
      </div>
      <IllustCodePanel :lines="lines" class="!rounded-none !ring-0 [&>div:first-child]:hidden" />
    </div>
    <!-- 레퍼런스 3 강조(accent): 기울어진 태그 + 커서 이름표 -->
    <template v-if="accent">
      <span class="r3-tag absolute top-[44%] left-[4%] inline-flex rotate-[-7deg] items-center gap-[0.45em] rounded-[0.75em] px-[1em] py-[0.62em] text-white"><UIcon name="i-tabler-file-text" class="size-[1.25em]" /><span class="text-[0.875em] font-semibold whitespace-nowrap">llms.txt로 문서 읽기</span></span>
      <span class="absolute top-[85%] left-[58%]"><svg viewBox="0 0 24 24" class="size-[1.7em] drop-shadow-[0_0.15em_0.25em_rgb(41_98_255/.35)]" aria-hidden="true"><path d="M4 3l16 7.5-7 1.8L9.5 20z" fill="#6d3cff" stroke="white" stroke-width="1.4" stroke-linejoin="round" /></svg><span class="absolute top-[1.4em] left-[1.3em] rounded-[0.35em] bg-[#6d3cff] px-[0.65em] py-[0.28em] text-[0.75em] font-semibold whitespace-nowrap text-white">AI 코딩 도구</span></span>
    </template>
  </IllustStage>
</template>
