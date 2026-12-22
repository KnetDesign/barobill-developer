<script setup lang="ts">
/**
 * 레퍼런스 3 스타일(사용자 2026-12-22) 1-1 Hero — 구성은 IllustTaxHero(설계서 예시 B) 그대로,
 * 표현만 바꿈: '전송 완료'는 기울어진 그라데이션 태그, API 노드도 그라데이션 태그, 코드 '발행' 줄에 커서 + 이름표.
 *
 * (원래 주석)
 * 1-1 전자세금계산서 Hero — 화면설계서 '예시 B · BAROBILL API 패널을 뒤에 겹침'(2026-12-15 사용자 전달 주석).
 * - 세금계산서(가로 직사각형) 화면 중심 · 앞 / 전송 완료 인장 = 세금계산서 우측 상단
 * - 국세청 앰블럼 연하게, 세금계산서 위 우측 하단에 얹힘(공식 파일 전까지 IllustSeal 대체 도형)
 * - BAROBILL API 코드 패널(가로로 긴 직사각형) = 세금계산서 뒤 왼쪽 위로 어긋나게, 짙은 남색 + 청록·파랑·보라 코드 줄(REF-079 톤)
 * - REF-094: 작은 API 노드를 선으로 세금계산서에 이음
 * 코드 줄은 한글 의사코드 — 실제 API 경로·필드 이름 없음. 그래픽 내부 목업이라 팔레트 색 예외.
 */
withDefaults(defineProps<{ ratio?: number }>(), { ratio: 1.6 })
type Tok = [string, string]
const lines: Tok[][] = [
  [['발행', 'text-sky-300 font-semibold'], ['(전자세금계산서, {', 'text-slate-300']],
  [['  공급자: ', 'text-slate-400'], ['"(주)바로상사"', 'text-teal-300']],
  [['  공급받는자: ', 'text-slate-400'], ['"(주)한빛유통"', 'text-teal-300']],
  [['  합계금액: ', 'text-slate-400'], ['1100000', 'text-violet-300']],
  [['})', 'text-slate-300']],
  [['→ ', 'text-slate-500'], ['국세청 전송', 'text-sky-300']]
]
</script>

<template>
  <IllustStage :ratio="ratio" label="바로빌 API로 전자세금계산서를 발행하고 국세청 전송까지 완료한 모습">
    <!-- 뒤: BAROBILL API 코드 패널 -->
    <div class="absolute top-[5%] left-[4%] w-[60%] overflow-hidden rounded-[0.875em] bg-[#0f1a33] ring-1 ring-white/10">
      <div class="flex items-center gap-[0.375em] border-b border-white/10 px-[1em] py-[0.625em]">
        <i class="size-[0.5em] rounded-full bg-white/20" /><i class="size-[0.5em] rounded-full bg-white/20" /><i class="size-[0.5em] rounded-full bg-white/20" />
        <span class="ml-[0.5em] font-mono text-[0.625em] font-semibold tracking-[0.06em] text-slate-300">BAROBILL API</span>
        <span class="ml-auto rounded-full bg-emerald-400/15 px-[0.6em] py-[0.15em] font-mono text-[0.5625em] font-semibold text-emerald-300">200 OK</span>
      </div>
      <div class="px-[1em] pt-[0.75em] pb-[3.25em] font-mono text-[0.6875em] leading-[1.75]">
        <p v-for="(ln, i) in lines" :key="i" class="whitespace-pre"><span v-for="(t, j) in ln" :key="j" :class="t[1]">{{ t[0] }}</span></p>
      </div>
    </div>

    <!-- REF-094: API 노드 → 세금계산서 연결선 -->
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute inset-0 size-full text-primary" fill="none" aria-hidden="true">
      <path d="M 17 82 H 30" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke" />
    </svg>
    <div class="r3-tag absolute bottom-[10%] left-[4%] flex -rotate-6 items-center gap-[0.45em] rounded-[0.7em] px-[0.9em] py-[0.6em] text-white">
      <UIcon name="i-tabler-code" class="size-[1.2em]" /><span class="text-[0.8125em] font-bold">BAROBILL API</span>
    </div>

    <!-- 앞: 세금계산서 + 전송 완료 인장 + 국세청 앰블럼(연하게, 우측 하단에 얹힘) -->
    <div class="absolute top-[30%] left-[30%] w-[64%]">
      <IllustInvoice class="r3-chip rounded-[0.9em]" />
      <div class="pointer-events-none absolute top-[36%] right-[5%] aspect-square w-[19%] opacity-70"><IllustSeal faint class="size-full text-[0.85em]" /></div>
    </div>
    <!-- 주인공 태그: 국세청 전송 완료(세금계산서 우측 상단에 걸침) -->
    <span class="r3-tag absolute top-[20%] right-[3%] inline-flex rotate-[-7deg] items-center gap-[0.5em] rounded-[0.8em] px-[1.1em] py-[0.7em] text-white">
      <UIcon name="i-tabler-circle-check-filled" class="size-[1.3em]" /><span class="text-[0.9375em] font-semibold whitespace-nowrap">국세청 전송 완료</span>
    </span>
    <!-- 커서 + 이름표: 개발팀이 '발행' 호출 -->
    <span class="absolute top-[12%] left-[29%]">
      <svg viewBox="0 0 24 24" class="size-[1.7em] drop-shadow-[0_0.15em_0.25em_rgb(41_98_255/.35)]" aria-hidden="true"><path d="M4 3l16 7.5-7 1.8L9.5 20z" fill="#6d3cff" stroke="white" stroke-width="1.4" stroke-linejoin="round" /></svg>
      <span class="absolute top-[1.4em] left-[1.3em] rounded-[0.35em] bg-[#6d3cff] px-[0.65em] py-[0.28em] text-[0.75em] font-semibold whitespace-nowrap text-white">개발팀</span>
    </span>
  </IllustStage>
</template>
