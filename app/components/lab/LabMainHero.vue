<script setup lang="ts">
import type { LabConcept } from '~/data/lab/concepts'
import { main } from '~/data/lab/content'
defineProps<{ c: LabConcept }>()
const h = main.hero
const ends = [
  { t: '국세청', icon: 'i-tabler-building-community', d: '세금계산서 · 현금영수증' },
  { t: '은행', icon: 'i-tabler-building-bank', d: '계좌 입출금' },
  { t: '카드사', icon: 'i-tabler-credit-card', d: '승인 · 매입' },
  { t: '통신사', icon: 'i-tabler-antenna-bars-5', d: '문자 · 팩스' }
]
const stats = [
  { n: '2009', u: '', l: 'SINCE · 바로빌 서비스 시작' },
  { n: '700', u: '만 건', l: '월 API 호출 · 2026 상반기 월평균', pre: '약 ' },
  { n: '93.3', u: '%', l: '2009년 연동 고객 유지율', tag: true },
  { n: '0', u: '원', l: '월 기본료 · 연동비 · 도입비' }
]
</script>

<template>
  <section aria-labelledby="hero-title">
    <!-- ================= A · Deep Signal: 가운데 메시지 + 수평 신호선(연결 지평선) ================= -->
    <div v-if="c === 'a'" class="l-on-dark l-grain relative isolate -mt-16 overflow-hidden bg-[var(--l-hero)] pt-16 text-white">
      <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div class="absolute left-1/2 top-[58%] h-[720px] w-[1400px] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(59,114,255,.55),rgba(31,79,209,.25)_45%,transparent_75%)] [animation:l-pulse_8s_ease-in-out_infinite]" />
        <div class="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(to_bottom,transparent,rgba(4,10,31,.9))]" />
        <svg class="absolute inset-0 h-full w-full opacity-[.08]"><defs><pattern id="la-g" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M64 0H0V64" fill="none" stroke="#fff" /></pattern></defs><rect width="100%" height="100%" fill="url(#la-g)" /></svg>
      </div>
      <div class="bb-container flex flex-col items-center pb-0 pt-24 text-center lg:pt-32">
        <p class="l-eyebrow l-rise !text-[#93b4ff]">{{ h.eyebrow }}</p>
        <h1 id="hero-title" class="l-display l-rise mt-6 text-white [animation-delay:80ms]">{{ h.h1[0] }}<br>{{ h.h1[1] }}</h1>
        <p class="l-rise mt-7 max-w-[680px] text-[17px] leading-[1.7] text-[var(--l-hero-ink-2)] [animation-delay:160ms] md:text-[19px]">{{ h.lead[0] }}<br class="max-md:hidden"> {{ h.lead[1] }}</p>
        <div class="l-rise mt-10 flex w-full flex-col gap-3 [animation-delay:240ms] sm:w-auto sm:flex-row">
          <NuxtLink to="#" class="l-btn l-btn-primary sm:min-w-44">{{ h.ctas[0]!.label }}</NuxtLink>
          <NuxtLink to="#" class="l-btn l-btn-ghost sm:min-w-32">{{ h.ctas[1]!.label }}</NuxtLink>
        </div>
      </div>
      <!-- 연결 지평선: 우리 시스템 → 바로빌 API → 연동처 4 -->
      <figure class="bb-container relative mt-20 pb-24 lg:mt-24" aria-label="우리 시스템이 바로빌 API를 거쳐 국세청·은행·카드사·통신사와 연결됩니다">
        <div class="relative grid items-center gap-4 lg:grid-cols-[1fr_auto_2fr]">
          <div class="rounded-[18px] border border-white/[.14] bg-white/[.05] p-5 backdrop-blur-md">
            <p class="font-mono text-[11px] tracking-[.08em] text-white/45">YOUR SYSTEM</p>
            <p class="mt-1 text-[17px] font-bold">우리 시스템</p>
            <div class="mt-4 flex gap-2"><span class="rounded-[8px] bg-white/[.08] px-2.5 py-1 text-[13px] font-semibold">ERP</span><span class="rounded-[8px] bg-white/[.08] px-2.5 py-1 text-[13px] font-semibold">SaaS</span><span class="rounded-[8px] bg-white/[.08] px-2.5 py-1 text-[13px] font-semibold">쇼핑몰</span></div>
          </div>
          <div class="relative mx-auto grid size-[132px] place-items-center rounded-[28px] border border-[#6592ff]/60 bg-[linear-gradient(140deg,#3b72ff,#1f4fd1)] text-center shadow-[0_0_0_10px_rgba(59,114,255,.12),0_0_80px_10px_rgba(59,114,255,.45)]">
            <span><span class="block font-mono text-[10px] tracking-[.12em] text-white/70">BAROBILL</span><span class="mt-1 block text-[17px] font-extrabold">바로빌 API</span></span>
          </div>
          <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div v-for="(e, i) in ends" :key="e.t" class="l-rise rounded-[16px] border border-white/[.12] bg-white/[.04] p-4 backdrop-blur-md" :style="{ animationDelay: `${400 + i * 90}ms` }">
              <UIcon :name="e.icon" class="size-5 text-[#93b4ff]" />
              <p class="mt-3 text-[15px] font-bold">{{ e.t }}</p>
              <p class="mt-0.5 text-[12px] text-white/50">{{ e.d }}</p>
            </div>
          </div>
          <svg class="pointer-events-none absolute inset-0 -z-10 hidden h-full w-full lg:block" preserveAspectRatio="none" viewBox="0 0 100 10" aria-hidden="true">
            <line x1="20" y1="5" x2="80" y2="5" stroke="#6592ff" stroke-width=".15" stroke-dasharray=".6 1.6" vector-effect="non-scaling-stroke" class="[animation:l-dash_1.2s_linear_infinite]" style="stroke-width:1.5px" />
          </svg>
        </div>
      </figure>
    </div>

    <!-- ================= B · Clear Ledger: 대형 타이포 + 4열 헤어라인 지표 ================= -->
    <div v-else-if="c === 'b'" class="relative bg-[var(--l-hero)]">
      <div class="bb-container pt-20 lg:pt-28">
        <div class="grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
          <div class="lg:col-span-7">
            <p class="l-eyebrow l-rise">{{ h.eyebrow }}</p>
            <h1 id="hero-title" class="l-display l-rise mt-8 l-ink [animation-delay:80ms] lg:!text-[76px]">{{ h.h1[0] }}<br><span class="l-accent">{{ h.h1[1] }}</span></h1>
            <p class="l-lead l-rise mt-8 max-w-[560px] [animation-delay:160ms]">{{ h.lead[0] }} {{ h.lead[1] }}</p>
            <div class="l-rise mt-10 flex flex-col gap-3 [animation-delay:240ms] sm:flex-row">
              <NuxtLink to="#" class="l-btn l-btn-primary sm:min-w-44">{{ h.ctas[0]!.label }}<UIcon name="i-tabler-arrow-right" class="size-5" /></NuxtLink>
              <NuxtLink to="#" class="l-btn l-btn-ghost sm:min-w-32">{{ h.ctas[1]!.label }}</NuxtLink>
            </div>
          </div>
          <div class="l-rise lg:col-span-5 [animation-delay:300ms]"><LabGConnect /></div>
        </div>
        <dl class="mt-20 grid grid-cols-2 border-t l-line-strong lg:mt-28 lg:grid-cols-4">
          <div v-for="(s, i) in stats" :key="s.l" class="l-rise border-b border-r py-8 pr-4 l-line lg:border-b-0" :class="[i % 2 === 1 && 'max-lg:border-r-0', i > 0 && 'pl-5 lg:pl-6', i === 2 && 'max-lg:pl-0', i === 3 && 'lg:border-r-0']" :style="{ animationDelay: `${300 + i * 80}ms` }">
            <dt class="l-small flex items-center gap-2">{{ s.l }}<ConfirmTag v-if="s.tag" label="93.3% 유지율 표현 통일·법무 확인" /></dt>
            <dd class="l-num mt-6 flex items-baseline font-semibold tracking-[-0.05em] l-ink">
              <span v-if="s.pre" class="mr-1 text-[20px] tracking-normal l-ink-3">{{ s.pre }}</span>
              <span class="text-[52px] leading-none lg:text-[64px]">{{ s.n }}</span>
              <span class="ml-1 text-[20px] tracking-normal l-ink-2">{{ s.u }}</span>
            </dd>
            <div class="mt-6 flex gap-[3px]" aria-hidden="true">
              <span v-for="n in 24" :key="n" class="h-1.5 flex-1" :class="n <= [24, 18, 22, 3][i]! ? 'bg-[var(--l-accent)]' : 'bg-[var(--l-line)]'" />
            </div>
          </div>
        </dl>
      </div>
    </div>

    <!-- ================= C · Blue Atmosphere: 안개 면 + 떠 있는 UI 카드 묶음 ================= -->
    <div v-else class="l-grain relative isolate -mt-16 overflow-hidden pt-16">
      <div class="pointer-events-none absolute inset-0 -z-10 bg-[var(--l-hero)]" aria-hidden="true">
        <div class="absolute -right-[10%] -top-[20%] h-[900px] w-[900px] rounded-full bg-[radial-gradient(closest-side,#9dbbff,rgba(157,187,255,0))] opacity-90 dark:opacity-40" />
        <div class="absolute -bottom-[30%] left-[15%] h-[700px] w-[1100px] rounded-full bg-[radial-gradient(closest-side,rgba(59,114,255,.75),rgba(59,114,255,0))] opacity-80 dark:opacity-60" />
        <div class="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(to_bottom,transparent,var(--l-bg))]" />
      </div>
      <div class="bb-container grid items-center gap-14 py-20 lg:min-h-[720px] lg:grid-cols-[1.05fr_1fr] lg:py-24">
        <div>
          <p class="l-rise inline-flex items-center gap-2 rounded-full bg-white/60 px-3.5 py-1.5 text-[13px] font-semibold l-ink-2 ring-1 ring-white/80 backdrop-blur dark:bg-white/10 dark:ring-white/10"><span class="size-1.5 rounded-full bg-[var(--l-accent)]" />{{ h.eyebrow }}</p>
          <h1 id="hero-title" class="l-display l-rise mt-7 l-ink [animation-delay:80ms]">{{ h.h1[0] }}<br>{{ h.h1[1] }}</h1>
          <p class="l-lead l-rise mt-7 max-w-[540px] [animation-delay:160ms]">{{ h.lead[0] }} {{ h.lead[1] }}</p>
          <div class="l-rise mt-10 flex flex-col gap-3 [animation-delay:240ms] sm:flex-row">
            <NuxtLink to="#" class="l-btn l-btn-primary shadow-[0_12px_30px_-10px_rgba(51,105,231,.7)] sm:min-w-44">{{ h.ctas[0]!.label }}</NuxtLink>
            <NuxtLink to="#" class="l-btn border border-white/80 bg-white/60 font-bold l-ink backdrop-blur hover:bg-white/80 dark:border-white/15 dark:bg-white/10 sm:min-w-32">{{ h.ctas[1]!.label }}</NuxtLink>
          </div>
        </div>
        <div class="relative mx-auto aspect-[5/4] w-full max-w-[560px]" aria-label="바로빌 API로 처리되는 업무 예시: 세금계산서 발행, 카드 승인내역 수집, 문자 발송" role="img">
          <div class="l-card l-rise absolute left-0 top-[6%] w-[78%] p-5 sm:w-[64%] [animation:l-float_8s_ease-in-out_infinite]">
            <div class="flex items-center justify-between"><span class="flex items-center gap-2 text-[14px] font-bold l-ink"><span class="grid size-8 place-items-center rounded-full bg-[var(--l-accent)] text-white"><UIcon name="i-tabler-file-invoice" class="size-4" /></span>전자세금계산서</span><span class="whitespace-nowrap rounded-full bg-[var(--l-accent-soft)] px-2.5 py-0.5 text-[12px] font-bold l-accent">국세청 전송 완료</span></div>
            <div class="mt-5 space-y-3"><div v-for="w in [70, 52, 40]" :key="w" class="flex items-center gap-3"><span class="h-2 w-16 rounded-full bg-[var(--l-line-strong)]" /><span class="h-2 rounded-full bg-[var(--l-accent-soft)]" :style="{ width: `${w}%` }" /></div></div>
          </div>
          <div class="l-card l-rise absolute right-0 top-[42%] w-[66%] p-5 sm:top-[38%] sm:w-[56%] [animation:l-float_9s_ease-in-out_infinite_1.2s]">
            <span class="flex items-center gap-2 text-[14px] font-bold l-ink"><span class="grid size-8 place-items-center rounded-full bg-[var(--l-accent-soft)] l-accent"><UIcon name="i-tabler-credit-card" class="size-4" /></span>카드 승인내역</span>
            <div class="mt-4 flex h-16 items-end gap-1.5"><span v-for="(v, i) in [30, 55, 40, 70, 48, 85, 62]" :key="i" class="flex-1 rounded-t-[6px]" :class="i === 5 ? 'bg-[var(--l-accent)]' : 'bg-[var(--l-accent-soft)]'" :style="{ height: `${v}%` }" /></div>
            <p class="mt-3 text-[12px] l-ink-3">카드사 12곳 · 자동 수집</p>
          </div>
          <div class="l-card l-rise absolute bottom-[2%] left-[8%] hidden sm:flex items-center gap-3 px-4 py-3 [animation:l-float_7s_ease-in-out_infinite_.6s]">
            <span class="grid size-9 place-items-center rounded-[12px] bg-[var(--l-accent-soft)] l-accent"><UIcon name="i-tabler-message" class="size-4" /></span>
            <span><span class="block text-[12px] l-ink-3">문자 전송</span><span class="block text-[14px] font-bold l-ink">발송 완료</span></span>
          </div>
        </div>
      </div>
    </div>

    <!-- 고객사 로고 띠 -->
    <div class="relative border-b l-line" :class="c === 'a' ? 'bg-[var(--l-bg)]' : c === 'b' ? 'bg-[var(--l-hero)]' : ''" aria-label="바로빌을 이용하는 고객사">
      <ul v-if="c === 'b'" class="bb-container grid grid-cols-3 sm:grid-cols-6">
        <li v-for="(l, i) in main.logos.items" :key="l" class="grid h-20 place-items-center text-[15px] font-extrabold tracking-[-0.02em] l-ink-3" :class="[(i % 6) !== 5 && 'sm:border-r', i < 6 && 'border-b', 'l-line']">{{ l }}</li>
      </ul>
      <div v-else class="relative h-24 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <ul class="flex h-full w-max items-center gap-20 pr-20 [animation:bb-marquee_70s_linear_infinite]">
          <li v-for="(l, i) in [...main.logos.items, ...main.logos.items]" :key="i" class="whitespace-nowrap text-[19px] font-extrabold tracking-[-0.02em] l-ink-3 opacity-70" :aria-hidden="i >= main.logos.items.length">{{ l }}</li>
        </ul>
      </div>
      <span class="absolute right-3 top-2"><ConfirmTag :label="main.logos.confirm" /></span>
    </div>
  </section>
</template>
