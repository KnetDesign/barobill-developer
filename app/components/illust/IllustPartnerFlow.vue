<script setup lang="ts">
/**
 * 연동 구조 도식 — 설계서 v64 REF-130·131(2-1 회계·경비 04) · REF-175(2-4 SaaS 04).
 * 위: 바로빌 개발자센터(파트너 등록) · 바로빌 회원 사이트 → 가운데 파트너 콘솔(인증키 테스트·운영 · 회원사 연결됨) → 아래 API 호출 패널(GET 계좌 · 카드 · 홈택스 매입).
 * multi: 회원사 A·B·C(2-4) / 단일 A COMPANY(2-1). 인증키는 가림.
 */
const props = withDefaults(defineProps<{ multi?: boolean, ratio?: number, cta?: string }>(), { multi: false, ratio: 0.9, cta: '파트너 등록' })
const calls = [['/api/v1/bank-accounts/{accountNum}/histories'], ['/api/v1/cards/{collectTarget}/{cardNum}/histories'], ['/api/v1/hometax-taxinvoice/purchases']]
const members = ['A', 'B', 'C']
const label = computed(() => props.multi ? '파트너 등록, 회원 사이트, 파트너 콘솔, 회원사별 API 호출이 선으로 이어지는 연동 구조' : '개발자센터 파트너 등록, 회원 사이트 연결, 파트너 콘솔, API 호출이 선으로 이어지는 연동 구조')
</script>

<template>
  <IllustStage :label="label" :ratio="ratio" :units="ratio < 1 ? 25 : 38">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute inset-0 size-full text-(--ui-border-accented)" fill="none" aria-hidden="true">
      <path d="M 12 27 V 35 H 26" stroke="currentColor" stroke-width="1.3" vector-effect="non-scaling-stroke" />
      <path d="M 88 27 V 55 H 75" stroke="currentColor" stroke-width="1.3" vector-effect="non-scaling-stroke" />
      <path d="M 50 58 V 80" stroke="currentColor" stroke-width="1.3" vector-effect="non-scaling-stroke" />
    </svg>
    <span class="absolute top-[42%] left-[88%] grid size-[1.6em] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-default text-primary ring-1 ring-default"><UIcon name="i-tabler-link" class="size-[0.9em]" /></span>
    <!-- 개발자센터 -->
    <IllustWindow url="바로빌 개발자센터" class="illust-float absolute top-[2%] left-[3%] w-[52%]">
      <div class="px-[1em] py-[0.8em]">
        <p class="text-[0.875em] font-bold text-highlighted">바로빌 개발자센터</p>
        <p class="mt-[0.15em] text-[0.5625em] text-muted">API 연동 문서 · 개발 도구 · 콘솔</p>
        <div class="mt-[0.6em] flex gap-[0.4em]"><i v-for="n in 3" :key="n" class="h-[0.3em] w-[3em] rounded-full bg-muted" /></div>
        <span class="mt-[0.8em] inline-block rounded-[0.55em] bg-primary px-[0.9em] py-[0.4em] text-[0.625em] font-semibold text-white">{{ cta }}</span>
      </div>
    </IllustWindow>
    <!-- 회원 사이트 -->
    <IllustWindow url="바로빌" class="illust-float absolute top-[2%] right-[3%] w-[38%]">
      <div class="px-[0.9em] py-[0.7em]">
        <p class="flex items-center justify-between text-[0.6875em] font-bold text-highlighted"><span class="inline-flex items-center gap-[0.3em]"><UIcon name="i-tabler-code" class="size-[1.1em] text-primary" />바로빌</span><span class="text-[0.8em] font-normal text-muted">회원 사이트</span></p>
        <template v-if="multi">
          <p v-for="m in members" :key="m" class="mt-[0.35em] flex items-center gap-[0.4em] rounded-[0.45em] bg-muted px-[0.5em] py-[0.3em] text-[0.5625em] font-semibold text-highlighted"><span class="grid size-[1.4em] place-items-center rounded-full bg-default text-[0.9em] text-accent">{{ m }}</span>{{ m }} COMPANY<UIcon name="i-tabler-link" class="ml-auto size-[1.1em] text-emerald-500" /></p>
        </template>
        <template v-else>
          <p class="mt-[0.5em] flex items-center gap-[0.5em] rounded-[0.55em] px-[0.6em] py-[0.45em] ring-1 ring-default"><UIcon name="i-tabler-user-circle" class="size-[1.4em] text-muted" /><span><b class="block text-[0.5625em] text-highlighted">A COMPANY</b><span class="block text-[0.5em] text-muted">회원사 계정</span></span></p>
          <p class="mt-[0.45em] flex items-center justify-center gap-[0.3em] rounded-[0.5em] bg-emerald-50 py-[0.35em] text-[0.5625em] font-semibold text-emerald-700"><UIcon name="i-tabler-link" class="size-[1.1em]" />파트너와 연결됨</p>
        </template>
      </div>
    </IllustWindow>
    <!-- 파트너 콘솔 -->
    <div class="illust-float absolute top-[32%] left-1/2 flex w-[50%] -translate-x-1/2 overflow-hidden rounded-[0.9em] bg-default ring-1 ring-default">
      <aside class="w-[12%] bg-[#0f1a33] py-[0.8em]"><UIcon name="i-tabler-code" class="mx-auto block size-[1em] text-white" /><i v-for="n in 3" :key="n" class="mx-auto mt-[0.6em] block size-[0.8em] rounded-[0.2em] bg-white/20" /></aside>
      <div class="flex-1 px-[0.9em] py-[0.7em]">
        <p class="flex items-center justify-between text-[0.75em] font-bold text-highlighted">파트너 콘솔<span class="rounded-full bg-emerald-50 px-[0.7em] py-[0.1em] text-[0.75em] text-emerald-700">등록 완료</span></p>
        <p class="mt-[0.6em] text-[0.5em] text-muted">인증키</p>
        <p v-for="k in [['테스트', 'bg-amber-50 text-amber-700', '3f2a'], ['운영', 'bg-blue-50 text-blue-700', '9c1d']]" :key="k[0]" class="mt-[0.35em] flex items-center gap-[0.5em] text-[0.5625em]"><span class="w-[3.4em] rounded-full py-[0.1em] text-center font-semibold" :class="k[1]">{{ k[0] }}</span><span class="font-mono text-toned">••••••••{{ k[2] }}</span><UIcon name="i-tabler-copy" class="ml-auto size-[1.1em] text-dimmed" /></p>
        <p class="mt-[0.6em] text-[0.5em] text-muted">회원사</p>
        <p class="mt-[0.3em] flex items-center gap-[0.5em] rounded-[0.5em] px-[0.5em] py-[0.4em] text-[0.5625em] ring-1 ring-default">
          <span v-if="multi" class="flex -space-x-[0.4em]"><i v-for="m in members" :key="m" class="grid size-[1.5em] place-items-center rounded-full bg-accent-soft text-[0.85em] font-bold text-accent not-italic ring-2 ring-white">{{ m }}</i></span>
          <UIcon v-else name="i-tabler-user-circle" class="size-[1.5em] text-muted" />
          <span><b class="block text-highlighted">{{ multi ? '바로빌 회원사 3곳' : 'A COMPANY' }}</b><span class="block text-[0.85em] text-muted">{{ multi ? 'A · B · C COMPANY' : '바로빌 회원사' }}</span></span>
          <span class="ml-auto inline-flex items-center gap-[0.25em] font-semibold text-emerald-600"><i class="size-[0.5em] rounded-full bg-emerald-500" />연결됨</span>
        </p>
      </div>
    </div>
    <!-- API 호출 -->
    <div class="illust-float absolute bottom-[2%] left-[3%] w-[94%] overflow-hidden rounded-[0.9em] bg-[#0f1a33] px-[1em] py-[0.8em] font-mono text-[0.5em]">
      <p class="flex items-center gap-[0.6em] font-sans text-[1.2em] font-bold text-white">API 호출<span class="rounded-[0.3em] bg-white/10 px-[0.5em] text-[0.7em] text-slate-300">REST</span><span class="ml-auto font-mono text-[0.75em] font-normal text-slate-500">X-Baro-Cert-Key: ••••9c1d</span></p>
      <p v-for="(c, i) in calls" :key="c[0]" class="mt-[0.7em] flex items-center gap-[1em] whitespace-nowrap">
        <span v-if="multi" class="rounded-[0.3em] bg-white/10 px-[0.5em] font-sans font-semibold text-slate-200">{{ members[i] }} COMPANY</span>
        <span class="font-semibold text-emerald-300">GET</span><span class="text-slate-200">{{ c[0] }}</span><span class="ml-auto rounded-[0.3em] bg-emerald-400/15 px-[0.5em] text-emerald-300">200</span>
      </p>
      <p class="mt-[0.7em] text-slate-500">// → {{ multi ? '고객사별 기능을 자사 서비스에서 제공' : '계좌·카드·홈택스 자료를 우리 회사 시스템에 저장' }}</p>
    </div>
  </IllustStage>
</template>
