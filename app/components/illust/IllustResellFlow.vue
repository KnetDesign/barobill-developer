<script setup lang="ts">
/**
 * 2-5 재판매로 수익 내기 Hero — 설계서 v64 REF-188(PM 초안) · 시트 rs-p-resell-hero.
 * 바로빌 API(문서 발급 · 데이터 조회 · 메시지 전송) →공급단가→ 우리 회사 서비스(기존 서비스 + API · 판매단가 설정 · 새로운 수익 창출) →판매단가→ 고객사 1·2·3,
 * 아래 캡션 '고객의 서비스 이용을 새로운 판매수익으로'. 금액·요율 숫자 없음(단가 비공개).
 */
const apis = ['문서 발급', '데이터 조회', '메시지 전송']
const customers = ['고객사 1', '고객사 2', '고객사 3']
</script>

<template>
  <IllustStage label="바로빌 API를 공급단가로 받아 판매단가를 정해 고객사에 제공하고, 그 차이로 판매수익을 내는 구조">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute inset-0 size-full text-primary" fill="none" aria-hidden="true">
      <g stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 3" vector-effect="non-scaling-stroke">
        <path d="M 25 44 H 35" vector-effect="non-scaling-stroke" />
        <path d="M 69 44 H 73 M 73 24 V 63 M 73 24 H 76 M 73 44 H 76 M 73 63 H 76" vector-effect="non-scaling-stroke" />
        <path d="M 88 70 V 82 H 15 V 64" class="text-(--ui-border-accented)" stroke="currentColor" vector-effect="non-scaling-stroke" />
      </g>
    </svg>
    <span class="absolute top-[38%] left-[30%] -translate-x-1/2 rounded-full bg-accent-soft px-[0.6em] py-[0.1em] text-[0.5em] font-semibold whitespace-nowrap text-accent">공급단가</span>
    <span class="absolute top-[38%] left-[71%] -translate-x-1/2 rounded-full bg-accent-soft px-[0.6em] py-[0.1em] text-[0.5em] font-semibold whitespace-nowrap text-accent">판매단가</span>
    <span class="absolute top-[82%] left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-default px-[0.7em] py-[0.15em] text-[0.5em] font-semibold whitespace-nowrap text-muted ring-1 ring-default">서비스 이용 · 이용료 결제</span>

    <!-- 바로빌 API -->
    <div class="illust-float absolute top-[22%] left-[4%] w-[21%] rounded-[0.9em] bg-default p-[0.8em] ring-1 ring-default">
      <span class="grid size-[2em] place-items-center rounded-[0.5em] bg-primary text-white"><UIcon name="i-tabler-code" class="size-[1.15em]" /></span>
      <p class="mt-[0.5em] text-[0.6875em] font-bold text-highlighted">바로빌 API</p>
      <p v-for="a in apis" :key="a" class="mt-[0.3em] flex items-center gap-[0.3em] text-[0.5em] text-toned"><i class="size-[0.4em] rounded-full bg-primary" />{{ a }}</p>
    </div>
    <!-- 우리 회사 서비스 -->
    <div class="illust-float absolute top-[18%] left-[35%] w-[34%] rounded-[0.9em] bg-default p-[0.9em] ring-1 ring-accent-line">
      <p class="flex items-center justify-between text-[0.6875em] font-bold text-highlighted">우리 회사 서비스<span class="rounded-full bg-accent-soft px-[0.6em] text-[0.75em] text-accent">기존 서비스 + API</span></p>
      <p class="mt-[0.7em] text-[0.5em] text-muted">판매단가 설정</p>
      <div class="relative mt-[0.4em] h-[0.35em] rounded-full bg-muted"><i class="absolute inset-y-0 left-0 w-[62%] rounded-full bg-primary" /><i class="absolute top-1/2 left-[62%] size-[0.9em] -translate-x-1/2 -translate-y-1/2 rounded-full bg-default ring-2 ring-primary" /></div>
      <p class="mt-[0.8em] flex items-center justify-center gap-[0.4em] text-[0.5em] whitespace-nowrap">
        <span class="rounded-[0.3em] bg-muted px-[0.5em] py-[0.15em] text-toned">판매단가</span>−<span class="rounded-[0.3em] bg-muted px-[0.5em] py-[0.15em] text-toned">공급단가</span>=<span class="rounded-[0.3em] bg-primary px-[0.5em] py-[0.15em] font-semibold text-white">판매수익</span>
      </p>
      <p class="mt-[0.6em] flex items-center justify-center gap-[0.3em] rounded-[0.5em] bg-emerald-50 py-[0.3em] text-[0.5625em] font-semibold text-emerald-700"><UIcon name="i-tabler-trending-up" class="size-[1.1em]" />새로운 수익 창출</p>
    </div>
    <!-- 고객사 -->
    <div class="absolute top-[19%] left-[76%] flex h-[50%] w-[20%] flex-col justify-between">
      <p v-for="(c, i) in customers" :key="c" class="illust-float flex items-center gap-[0.45em] rounded-[0.6em] bg-default px-[0.6em] py-[0.5em] text-[0.5625em] font-semibold text-highlighted ring-1 ring-default"><span class="grid size-[1.6em] place-items-center rounded-full bg-accent-soft text-[0.85em] text-accent">{{ i + 1 }}</span>{{ c }}</p>
    </div>
    <p class="absolute bottom-[5%] left-1/2 -translate-x-1/2 text-[0.6875em] font-semibold whitespace-nowrap text-toned">고객의 서비스 이용을 새로운 판매수익으로</p>
  </IllustStage>
</template>
