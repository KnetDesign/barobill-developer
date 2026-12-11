<script setup lang="ts">
/**
 * 1-1 03 카드2 · AI 도구가 문서를 읽는 화면 — 바로빌 API 문서(뒤) + 프롬프트 칸 → 코드가 써지는 모습(앞).
 * 02-2 메인 이미지(문서+터미널 단계 목록)와 같은 그림이 되지 않게 단계 목록 없이 축약. AI 도구 이름·API 호출 장면 없음.
 */
const params = [['공급자 정보', '필수'], ['공급받는자 정보', '필수'], ['품목 · 금액', '필수'], ['전송 시점', '선택']]
const lines: [string, ('k' | 's' | 'n' | 'm' | 'o' | 't')?][][] = [
  [['// 문서를 참고해 작성한 코드', 'm']],
  [['const ', 'k'], ['세금계산서 = {', 't']],
  [['  공급자: ', 't'], ['"(주)바로상사"', 's'], [',', 'm']],
  [['  합계금액: ', 't'], ['1100000', 'n']],
  [['}', 't']]
]
</script>

<template>
  <IllustStage label="AI 도구가 바로빌 API 문서를 읽고 연동 코드를 작성하는 모습">
    <IllustWindow url="developers.barobill.co.kr/docs" class="absolute top-[6%] left-[4%] w-[62%]">
      <div class="p-[0.8em]">
        <div class="flex items-start justify-between">
          <div><p class="text-[0.5em] text-muted">문서 발행 · 전자세금계산서</p><p class="mt-[0.15em] text-[0.8125em] font-bold text-highlighted">세금계산서 발행</p></div>
          <span class="inline-flex items-center gap-[0.25em] rounded-[0.4em] bg-accent-soft px-[0.5em] py-[0.2em] text-[0.5em] font-bold text-accent"><UIcon name="i-lucide-sparkles" class="size-[1.1em]" />AI로 열기</span>
        </div>
        <div class="mt-[0.5em] flex gap-[0.3em]">
          <span v-for="c in ['OpenAPI', 'Postman', 'llms.txt']" :key="c" class="rounded-[0.35em] px-[0.5em] py-[0.1em] text-[0.5em] font-semibold ring-1" :class="c === 'llms.txt' ? 'bg-accent-soft text-accent ring-accent-line' : 'text-muted ring-default'">{{ c }}</span>
        </div>
        <p class="mt-[0.7em] text-[0.5625em] font-bold text-highlighted">요청 항목</p>
        <div v-for="p in params" :key="p[0]" class="mt-[0.25em] flex items-center justify-between border-b border-default py-[0.25em] text-[0.5em]">
          <span class="text-default">{{ p[0] }}</span><span class="font-semibold" :class="p[1] === '필수' ? 'text-accent' : 'text-muted'">{{ p[1] }}</span>
        </div>
      </div>
    </IllustWindow>
    <div class="absolute right-[4%] bottom-[6%] w-[54%] space-y-[0.5em]">
      <div class="illust-float flex items-center gap-[0.5em] rounded-[0.75em] bg-default px-[0.8em] py-[0.6em] ring-1 ring-accent-line">
        <UIcon name="i-lucide-sparkles" class="size-[1.1em] shrink-0 text-accent" />
        <span class="truncate text-[0.6875em] font-semibold text-highlighted">전자세금계산서 발행 코드 작성해 줘</span>
      </div>
      <IllustCodePanel :lines="lines" />
    </div>
  </IllustStage>
</template>
