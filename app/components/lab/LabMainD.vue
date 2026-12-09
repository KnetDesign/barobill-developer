<script setup lang="ts">
/**
 * 메인 D · Product Clarity — 섹션 구조·카피는 와이어프레임(docs/wireframe/MAIN.md) 그대로, 시각 언어만 D 토큰.
 * 순서·면: GNB(다크) → 01 Hero(DARK + 흰 로고 띠) → 02 WHY(흰) → 02-1(흰·사용자 결정) → 02-2(흰) → 02-3(흰) → 02-4(파란 면·사용자 결정)
 *          → 03 솔루션(흰) → 04 사례(흰) → 05 FAQ(흰) → 06 CTA(DARK) → 푸터
 * 히어로 = A판(안 C, PortOne 골격: 가운데 정렬 면 + 흰 로고 띠) · 04 사례 = A판(안 D: 피처 1 + 인터뷰 2)
 */
import { main } from '~/data/lab/content'

const why = main.why.pillars
const whyIcon: Record<string, string> = { stability: 'i-tabler-shield-check', integration: 'i-tabler-code', cost: 'i-tabler-coin' }
const whyTo: Record<string, string> = { stability: '#m02-1', integration: '#m02-2', cost: '#m02-3' }
/** 단계 설명을 첫 문장(본문)과 나머지(보조 설명)로 나눈다 — 문구 자체는 바꾸지 않음 */
const splitStep = (d: string): [string, string] => {
  const k = d.indexOf('다. ')
  return k < 0 ? [d, ''] : [d.slice(0, k + 2), d.slice(k + 3)]
}
</script>

<template>
  <div>
    <!-- ============ 01 HERO · DARK 면 640 + 흰 로고 띠 96 ============ -->
    <section id="hero-top">
      <div class="l-on-dark relative isolate overflow-hidden bg-[#101828]">
        <!-- 빛나는 지평선(행성 가장자리) 스타일 · 색은 D 팔레트(#101828 면 + #2962FF 광원) -->
        <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <div class="absolute inset-x-0 bottom-0 h-[70%] bg-[radial-gradient(60%_80%_at_50%_100%,rgba(41,98,255,.55),rgba(41,98,255,0)_70%)]" />
          <div class="absolute left-1/2 top-[72%] aspect-square w-[180%] -translate-x-1/2 rounded-full bg-[#0b1220] shadow-[0_0_0_2px_rgba(214,226,255,.9),0_0_24px_4px_rgba(140,171,255,.9),0_0_90px_24px_rgba(41,98,255,.75),inset_0_40px_80px_-30px_rgba(41,98,255,.6)] max-md:top-[80%] max-md:w-[320%]" />
          <div class="l-grain absolute inset-0 opacity-50" />
        </div>
        <div class="bb-container flex flex-col items-center pb-36 pt-16 text-center lg:min-h-[640px] lg:justify-center lg:pb-28 lg:pt-0">
          <p class="text-[15px] font-semibold text-[#8cabff]">{{ main.hero.eyebrow }}</p>
          <h1 class="l-display mt-4 text-white">
            <template v-for="(t, i) in main.hero.h1" :key="t">{{ t }}<br v-if="i < main.hero.h1.length - 1"></template>
          </h1>
          <p class="mt-6 max-w-[640px] text-[18px] leading-[28px] text-white/72 max-md:text-[16px] max-md:leading-6">
            {{ main.hero.lead[0] }}<br class="max-sm:hidden"><span class="sm:hidden">{{ ' ' }}</span>{{ main.hero.lead[1] }}
          </p>
          <div class="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <NuxtLink to="#" class="l-btn l-btn-primary sm:w-44">{{ main.hero.ctas[0]!.label }}</NuxtLink>
            <NuxtLink to="#" class="l-btn l-btn-ghost sm:w-36">{{ main.hero.ctas[1]!.label }}<UIcon name="i-tabler-arrow-right" class="size-4" /></NuxtLink>
          </div>
        </div>
      </div>
      <!-- 흰 풀폭 로고 띠: 오른쪽→왼쪽 등속, 16개 한 바퀴 80초, 양 끝 8% 페이드, 동작 줄이기에서 멈춤 -->
      <div class="relative border-b l-line bg-white" aria-label="바로빌을 이용하는 고객사">
        <div class="relative h-24 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] max-md:h-[72px]">
          <ul class="flex h-full w-max items-center gap-[88px] pr-[88px] [animation:bb-marquee_80s_linear_infinite] motion-reduce:[animation:none]">
            <li v-for="(l, i) in [...main.logos.items, ...main.logos.items]" :key="i" class="whitespace-nowrap text-[19px] font-extrabold tracking-[-0.02em] text-[#98a2b3]" :aria-hidden="i >= main.logos.items.length">{{ l }}</li>
          </ul>
        </div>
        <span class="absolute right-3 top-2"><ConfirmTag :label="main.logos.confirm" /></span>
      </div>
    </section>

    <!-- ============ 02 WHY · 좌우 분할 머리말 + 카드 3열(라벨 → 카드 → 설명, 열 전체 링크) ============ -->
    <section class="bb-section">
      <div class="bb-container">
        <LabHead c="d" :eyebrow="main.why.eyebrow" :title="main.why.h2" :lead="main.why.lead" />
        <div class="mt-16 grid gap-8 md:grid-cols-3 md:gap-6 lg:gap-8">
          <a v-for="(p, i) in why" :key="p.key" v-reveal :href="whyTo[p.key]" class="group flex flex-col items-center text-center" :style="{ '--rd': `${i * 80}ms` }">
            <span class="flex h-8 items-center gap-2"><UIcon :name="whyIcon[p.key]!" class="size-5 l-accent" /><h3 class="text-[22px] font-bold leading-8 tracking-[-0.02em] l-ink max-md:text-[18px]">{{ p.title }}</h3></span>
            <div class="mt-6 w-full rounded-[var(--g-r)] ring-1 ring-transparent transition group-hover:ring-[var(--l-line-strong)]">
              <LabGWhy :kind="p.key" :metric="p.metric" :label="p.metricLabel" :note="p.note" />
            </div>
            <p class="l-body mt-6 max-w-[384px] max-md:text-[14px] max-md:leading-[22px]">{{ p.body }}</p>
            <span v-if="p.confirm" class="mt-3"><ConfirmTag :label="p.confirm" /></span>
          </a>
        </div>
      </div>
    </section>

    <!-- ============ 02-1 운영 안정성 · 시각 패널(7) + 아코디언(5) ============
         와이어프레임은 DARK 면이지만 사용자 결정(2026-12-09)으로 D안은 흰 면 -->
    <section id="m02-1" class="bb-section border-t l-line">
      <div class="bb-container grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div class="max-lg:order-2 lg:col-span-7"><LabGInfra :items="main.stability.items" /></div>
        <div class="lg:col-span-5 lg:pl-6">
          <LabHead c="d" :eyebrow="main.stability.eyebrow" :title="main.stability.h2" :lead="main.stability.lead" layout="stack" />
          <div class="mt-8"><LabAccordion c="d" :items="main.stability.items" /></div>
        </div>
      </div>
    </section>

    <!-- ============ 02-2 연동 편의성 · 흰 면 · 이미지+인용 노드(7) + 아코디언(5) ============ -->
    <section id="m02-2" class="bb-section border-t l-line">
      <div class="bb-container grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div class="max-lg:order-2 lg:col-span-7"><LabGDocsAI :quote="main.integration.quote" /></div>
        <div class="lg:col-span-5 lg:pl-6">
          <LabHead c="d" :eyebrow="main.integration.eyebrow" :title="main.integration.h2" :lead="main.integration.lead" layout="stack" />
          <div class="mt-8"><LabAccordion c="d" :items="main.integration.items" /></div>
          <p class="mt-6 flex items-center gap-2 text-[14px] l-ink-3"><UIcon name="i-tabler-headset" class="size-4" />{{ main.integration.support }}</p>
          <a href="#" class="l-link mt-5 inline-block text-[15px]">{{ main.integration.link }}</a>
          <p class="mt-4"><ConfirmTag :label="main.integration.confirm" /></p>
        </div>
      </div>
    </section>

    <!-- ============ 02-3 비용 경쟁력 · 흰 면 · 설문 카드 패널(7) + 아코디언(5) ============ -->
    <section id="m02-3" class="bb-section border-t l-line">
      <div class="bb-container grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div class="max-lg:order-2 lg:col-span-7"><LabGSurvey /></div>
        <div class="lg:col-span-5 lg:pl-6">
          <LabHead c="d" :eyebrow="main.cost.eyebrow" :title="main.cost.h2" :lead="main.cost.lead" layout="stack" />
          <div class="mt-8"><LabAccordion c="d" :items="main.cost.items" /></div>
          <p class="mt-6 text-[14px] l-ink-3">{{ main.cost.priceNote }}</p>
          <a href="#" class="l-link mt-5 inline-block text-[15px]">{{ main.cost.link }}</a>
          <p class="mt-4"><ConfirmTag label="0원 4항목 전 상품 적용(운영팀)" /></p>
        </div>
      </div>
    </section>

    <!-- ============ 02-4 시작 절차 · 파란 면(#2962FF) · 머리말 좌우 분할 + 번호 원 카드 3개 ============
         Figma type1 797:21499 스타일 반영(2026-12-09 사용자 요청). 문구는 content.ts 원문. -->
    <section id="m02-4" class="d-blue l-on-dark relative isolate overflow-hidden bg-[#2962ff] bb-section">
      <div class="pointer-events-none absolute -right-24 -top-40 -z-10 size-[620px] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,.28),rgba(255,255,255,0))]" aria-hidden="true" />
      <div class="bb-container">
        <LabHead c="d" :eyebrow="main.start.eyebrow" :title="main.start.h2" :lead="main.start.lead" on-dark />
        <ol class="mt-20 grid gap-10 md:grid-cols-3 md:gap-6 max-md:mt-14">
          <li v-for="(s, i) in main.start.steps" :key="s.t" v-reveal class="flex flex-col items-center rounded-[12px] md:min-h-[200px] bg-white/10 px-6 pb-8 text-center" :style="{ '--rd': `${i * 80}ms` }">
            <span class="grid size-12 place-items-center rounded-full bg-white text-[18px] font-bold text-[#2962ff]" aria-hidden="true">{{ i + 1 }}</span>
            <h3 class="mt-9 text-[24px] font-bold leading-[1.4] tracking-[-0.02em] text-white max-md:mt-6 max-md:text-[20px]"><span class="sr-only">{{ i + 1 }}단계. </span>{{ s.t }}</h3>
            <p class="mt-2 text-[18px] leading-[1.5] text-white max-md:text-[16px]">{{ splitStep(s.d)[0] }}</p>
            <p v-if="splitStep(s.d)[1]" class="mt-3 text-[14px] leading-[1.5] text-white/80">{{ splitStep(s.d)[1] }}</p>
          </li>
        </ol>
        <div class="mt-16 flex flex-col items-center gap-4 sm:flex-row sm:justify-center max-md:mt-12">
          <NuxtLink to="#" class="l-btn bg-white text-[#2962ff] hover:bg-white/90 max-sm:w-full">{{ main.start.cta }}</NuxtLink>
          <a href="#" class="text-[15px] font-bold text-white hover:underline hover:underline-offset-4">{{ main.start.link }}</a>
        </div>
      </div>
    </section>

    <!-- ============ 03 상황별 솔루션 · 텍스트 카드 3열 × 2묶음(카드 전체 링크) ============ -->
    <section class="bb-section">
      <div class="bb-container">
        <LabHead c="d" :eyebrow="main.solutions.eyebrow" :title="main.solutions.h2" layout="stack" />
        <div v-for="g in main.solutions.groups" :key="g.title" class="mt-12">
          <h3 class="text-[18px] font-bold l-ink">{{ g.title }}</h3>
          <div class="mt-4 grid gap-5 md:grid-cols-3">
            <NuxtLink v-for="it in g.items" :key="it.t" to="#" class="d-card d-card-hover group flex min-h-[220px] flex-col p-7">
              <p class="text-[20px] font-bold leading-[1.4] tracking-[-0.02em] l-ink">{{ it.t }}</p>
              <p class="mt-2 text-[15px] leading-[1.65] l-ink-2">{{ it.d }}</p>
              <div v-if="it.chips.length" class="mt-4 flex flex-wrap gap-1.5"><span v-for="ch in it.chips" :key="ch" class="rounded-full bg-white px-2.5 py-0.5 text-[12px] font-semibold l-ink-2">{{ ch }}</span></div>
              <p class="mt-auto flex items-center gap-1 pt-8 text-[15px] font-bold l-accent"><span class="group-hover:underline group-hover:underline-offset-4">{{ it.link }}</span><UIcon name="i-tabler-arrow-right" class="size-4 transition group-hover:translate-x-1" /></p>
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ 04 고객 사례 · 피처 카드(7) + 인터뷰 카드 2(5) + 더보기 링크 ============ -->
    <section class="bb-section border-t l-line">
      <div class="bb-container">
        <LabHead c="d" :eyebrow="main.cases.eyebrow" :title="main.cases.h2" layout="center" />
        <div class="mt-16 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <a href="#" class="group relative isolate flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[24px] lg:col-span-7 lg:min-h-[448px]">
            <!-- 이미지 자리: 실제 고객 이미지(인물 우선, 없으면 제품·로고), 스톡 인물 금지 -->
            <div class="g-panel g-tone-mist absolute inset-0 -z-10 !rounded-none transition duration-300 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100" aria-hidden="true">
              <span class="l-tbd absolute left-5 top-5 bg-white/70">실제 고객 이미지 자리 · 1920×1234</span>
            </div>
            <div class="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(16,24,40,.92)_12%,rgba(16,24,40,.5)_48%,transparent_78%)]" aria-hidden="true" />
            <blockquote class="px-8 pt-10 text-[22px] font-semibold leading-8 tracking-[-0.02em] text-white lg:px-10 max-md:text-[18px] max-md:leading-7">{{ main.cases.feature.quote }}</blockquote>
            <p class="flex flex-wrap items-end justify-between gap-3 px-8 pb-8 pt-4 lg:px-10 lg:pb-10">
              <span><b class="block text-[15px] text-white">{{ main.cases.feature.company }} · {{ main.cases.feature.industry }}</b><span class="mt-1 block text-[13px] text-white/70">도입 시기 {{ main.cases.feature.since }}</span></span>
              <ConfirmTag :label="main.cases.confirm" />
            </p>
          </a>
          <div class="grid gap-6 lg:col-span-5 lg:gap-8">
            <a v-for="s in main.cases.smalls" :key="s.company" href="#" class="d-card flex flex-col justify-between p-8 transition hover:shadow-[0_8px_24px_-12px_rgba(16,24,40,.18)] max-md:p-6">
              <blockquote class="text-[16px] font-semibold leading-6 l-ink">{{ s.quote }}</blockquote>
              <p class="mt-6 text-[14px] l-ink-2"><b class="l-ink">{{ s.company }}</b> · {{ s.industry }}<span class="mt-0.5 block text-[12px] l-ink-3">도입 시기 {{ s.since }}</span></p>
            </a>
          </div>
        </div>
        <p class="mt-12 text-center"><a href="#" class="l-link text-[15px]">{{ main.cases.link }}</a></p>
      </div>
    </section>

    <!-- ============ 05 자주 묻는 질문 ============ -->
    <section class="bb-section border-t l-line">
      <div class="bb-container">
        <LabHead c="d" :eyebrow="main.faq.eyebrow" :title="main.faq.h2" layout="center" />
        <div class="mx-auto mt-12 max-w-[820px]"><LabFaq c="d" :items="main.faq.items" /></div>
        <p class="mt-10 text-center"><a href="#" class="l-link text-[15px]">{{ main.faq.link }}</a></p>
      </div>
    </section>

    <!-- ============ 06 하단 CTA · DARK ============ -->
    <LabCta c="d" />
  </div>
</template>
