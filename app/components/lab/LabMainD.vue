<script setup lang="ts">
/**
 * 메인 D · Product Clarity — PortOne 50(제품 표현·IA) · 토스페이먼츠 30(UI 정돈) · NHN Cloud 20(신뢰 장치)
 * 콘텐츠·IA = content.ts(와이어프레임 원문) 그대로. 시각 언어만 바꾼다.
 * 벤치마킹: 바로빌 시안(다크 히어로+유리 수치 바, 로고 격자, 벤토, 파란 사례 띠, 가운데 FAQ, 그라디언트 CTA),
 *          채널톡(그라디언트 면 위 제품 UI), 다우오피스(연회색 카드 + 오른쪽 아래 UI 조각, 색 눈썹, 탭 카드)
 */
import { main } from '~/data/lab/content'

const why = main.why.pillars
const stats = [
  { v: '2009', u: '년', l: 'SINCE · 운영 시작' },
  { v: '약 700만', u: '건', l: '매달 처리' },
  { v: '93.3', u: '%', l: main.why.pillars[0]!.metricLabel, confirm: true },
  { v: '0', u: '원', l: '월 기본료' }
]
const tab = ref(0)
const caseTab = ref(0)
const cases = [main.cases.feature, ...main.cases.smalls]
const docsPills = ['마크다운 원문', 'llms.txt', 'OpenAPI 3.0']
</script>

<template>
  <div>
    <!-- ============ HERO · 다크 면 + 블루 광원 + 지평선 아크 + 유리 수치 바 ============ -->
    <section id="hero-top" class="l-on-dark relative isolate -mt-16 overflow-hidden bg-[#101828] pt-16">
      <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div class="absolute -right-[10%] -top-[30%] size-[900px] rounded-full bg-[radial-gradient(closest-side,rgba(41,98,255,.55),rgba(41,98,255,0))]" />
        <div class="absolute -left-[20%] bottom-[-60%] h-[700px] w-[140%] rounded-[50%] border-t border-[rgba(140,171,255,.55)] shadow-[0_-40px_120px_-20px_rgba(41,98,255,.55)]" />
        <div class="l-grain absolute inset-0 opacity-60" />
      </div>
      <div class="bb-container grid items-center gap-12 pb-12 pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-16 lg:pt-24">
        <div class="lg:col-span-6">
          <p class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[13px] font-semibold text-white/80">
            <span class="size-1.5 rounded-full bg-[#8cabff]" />{{ main.hero.eyebrow }}
          </p>
          <h1 class="l-display mt-6 text-white">
            <template v-for="(t, i) in main.hero.h1" :key="t">{{ t }}<br v-if="i < main.hero.h1.length - 1"></template>
          </h1>
          <p class="mt-6 max-w-[540px] text-[18px] leading-[1.65] text-white/72 max-md:text-[16px]">
            {{ main.hero.lead[0] }} <span class="max-md:hidden">{{ main.hero.lead[1] }}</span>
          </p>
          <div class="mt-9 flex flex-wrap gap-3">
            <NuxtLink to="#" class="l-btn l-btn-primary">{{ main.hero.ctas[0]!.label }}<UIcon name="i-tabler-arrow-right" class="size-4" /></NuxtLink>
            <NuxtLink to="#" class="l-btn l-btn-ghost">{{ main.hero.ctas[1]!.label }}</NuxtLink>
          </div>
        </div>
        <!-- 제품 화면: API 호출 → 연결 대상(그래픽 변동 요소 = hero.endpoints) -->
        <div class="relative lg:col-span-6" aria-hidden="true">
          <div class="g-panel g-tone-deep relative aspect-[5/4] !rounded-[24px] p-6 max-sm:aspect-square sm:p-8">
            <div class="g-term w-[78%] max-sm:w-[86%]">
              <div class="g-win-bar"><span class="g-dot" /><span class="g-dot" /><span class="g-dot" /><span class="ml-3 text-[12px] text-white/50">POST · 바로빌 API</span></div>
              <div class="space-y-3 p-5">
                <div class="flex gap-2"><span class="g-bar g-k w-12" /><span class="g-bar g-f w-24" /><span class="g-bar g-v w-10" /></div>
                <div class="flex gap-2 pl-5"><span class="g-bar g-s w-28" /><span class="g-bar g-v w-16" /></div>
                <div class="flex gap-2 pl-5"><span class="g-bar g-s w-20" /><span class="g-bar g-v w-24" /></div>
                <div class="flex gap-2 pl-5"><span class="g-bar g-c w-32" /></div>
                <div class="flex gap-2"><span class="g-bar g-k w-8" /><span class="g-bar g-v w-14" /></div>
              </div>
            </div>
            <div class="g-win absolute bottom-6 right-6 w-[52%] p-4 max-sm:bottom-4 max-sm:right-4 max-sm:w-[58%] max-sm:p-3 sm:bottom-8 sm:right-8">
              <p class="text-[12px] font-bold text-[#667085]">연결 대상</p>
              <ul class="mt-3 space-y-2">
                <li v-for="e in main.hero.endpoints" :key="e" class="flex items-center justify-between rounded-[10px] bg-[#f5f7fa] px-3 py-2">
                  <span class="text-[14px] font-bold text-[#101828]">{{ e }}</span><span class="g-ok">200</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <!-- 유리 수치 바 (NHN Cloud식 신뢰 장치) -->
      <div class="bb-container pb-14 lg:pb-20">
        <dl class="d-glass grid grid-cols-2 rounded-[20px] lg:grid-cols-4">
          <div v-for="(s, i) in stats" :key="s.l" class="px-6 py-6 lg:px-8" :class="[i % 2 === 1 && 'border-l border-white/10', i >= 2 && 'max-lg:border-t max-lg:border-white/10', i === 2 && 'lg:border-l lg:border-white/10']">
            <dt class="text-[14px] text-white/64">{{ s.l }}</dt>
            <dd class="l-num mt-1 text-[32px] font-bold tracking-[-0.03em] text-white max-sm:text-[26px]">{{ s.v }}<span class="ml-0.5 text-[18px] font-semibold text-white/72">{{ s.u }}</span></dd>
            <dd v-if="s.confirm" class="mt-2"><ConfirmTag :label="why[0]!.confirm" /></dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- ============ 고객사 로고 격자 ============ -->
    <section class="py-16 lg:py-20">
      <div class="bb-container">
        <p class="text-center text-[15px] font-semibold l-ink-3">다양한 기업이 바로빌 API로 업무를 연결하고 있습니다</p>
        <ul class="mt-8 grid grid-cols-3 overflow-hidden rounded-[20px] border l-line md:grid-cols-4 lg:grid-cols-6">
          <li v-for="n in main.logos.items" :key="n" class="-mb-px -mr-px grid h-20 place-items-center border-b border-r px-3 text-center text-[15px] font-bold tracking-[-0.02em] l-ink-3 l-line">{{ n }}</li>
        </ul>
        <p class="mt-4 text-center"><ConfirmTag :label="main.logos.confirm" /></p>
      </div>
    </section>

    <!-- ============ WHY · 벤토 (연회색 2 + 파란 0원) ============ -->
    <section class="bb-section !pt-8">
      <div class="bb-container">
        <LabHead c="d" :eyebrow="main.why.eyebrow" :title="main.why.h2" :lead="main.why.lead" />
        <div class="mt-12 grid gap-5 lg:mt-14 lg:grid-cols-12">
          <!-- 운영 안정성 -->
          <article v-reveal class="d-card flex min-h-[380px] flex-col p-8 lg:col-span-7 lg:p-10">
            <h3 class="text-[24px] font-bold tracking-[-0.02em] l-ink">{{ why[0]!.title }}</h3>
            <p class="l-body mt-3 max-w-[400px]">{{ why[0]!.body }}</p>
            <p class="mt-auto pt-10"><span class="l-num text-[56px] font-bold leading-none tracking-[-0.04em] l-accent">{{ why[0]!.metric }}</span></p>
            <p class="mt-2 text-[14px] l-ink-3">{{ why[0]!.metricLabel }} · {{ why[0]!.note }}</p>
            <!-- 오른쪽 아래 UI 조각 -->
            <div class="g-win pointer-events-none absolute -bottom-6 -right-6 w-[46%] max-md:hidden" aria-hidden="true">
              <div class="g-win-bar"><span class="g-dot" /><span class="g-dot" /><span class="g-dot" /><span class="g-tab">모니터링</span></div>
              <div class="space-y-2.5 p-4 pb-10">
                <div v-for="w in ['w-24', 'w-16', 'w-20']" :key="w" class="flex items-center gap-3"><span class="g-bar g-v" :class="w" /><span class="ml-auto g-ok">정상</span></div>
              </div>
            </div>
          </article>
          <!-- 비용 경쟁력 · 파란 카드 -->
          <article v-reveal class="relative flex min-h-[380px] flex-col overflow-hidden rounded-[24px] bg-[#2962ff] p-8 text-white lg:col-span-5 lg:p-10">
            <div class="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,.28),rgba(255,255,255,0))]" aria-hidden="true" />
            <h3 class="text-[24px] font-bold tracking-[-0.02em]">{{ why[2]!.title }}</h3>
            <p class="mt-3 text-[16px] leading-[1.65] text-white/85">{{ why[2]!.body }}</p>
            <p class="mt-auto pt-10 text-[88px] font-bold leading-none tracking-[-0.05em] max-sm:text-[72px]">0원</p>
            <p class="mt-3 text-[14px] leading-[1.6] text-white/85">{{ main.cost.items[0]!.t }} · {{ main.cost.items[1]!.t.replace(' 0원', '') }}</p>
          </article>
          <!-- 연동 편의성 · 가로 카드 -->
          <article v-reveal class="d-card grid gap-8 p-8 lg:col-span-12 lg:grid-cols-12 lg:items-center lg:p-10">
            <div class="lg:col-span-5">
              <h3 class="text-[24px] font-bold tracking-[-0.02em] l-ink">{{ why[1]!.title }}</h3>
              <p class="l-body mt-3">{{ why[1]!.body }}</p>
            </div>
            <div class="flex flex-wrap items-center gap-2.5 lg:col-span-7 lg:justify-end" aria-label="AI 친화 문서 형식">
              <span v-for="(d, i) in docsPills" :key="d" class="g-pill" :class="i === 1 && 'g-pill-hi'">{{ d }}</span>
              <span class="mx-1 h-6 w-px bg-[var(--l-line-strong)] max-sm:hidden" />
              <span v-for="l in main.integration.langs.slice(0, 5)" :key="l" class="g-pill g-pill-sm !bg-white">{{ l }}</span>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- ============ 01 운영 안정성 · 그래픽 왼쪽 ============ -->
    <section class="bb-section l-bg-alt">
      <div class="bb-container grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div class="max-lg:order-2 lg:col-span-6"><LabGInfra :items="main.stability.items" /></div>
        <div class="lg:col-span-6">
          <LabHead c="d" :eyebrow="main.stability.eyebrow" :title="main.stability.h2" :lead="main.stability.lead" layout="stack" />
          <div class="mt-8"><LabAccordion c="d" :items="main.stability.items" /></div>
        </div>
      </div>
    </section>

    <!-- ============ 02 연동 편의성 · 다크 개발자 띠 ============ -->
    <section class="bb-section l-on-dark relative isolate overflow-hidden bg-[#101828]">
      <div class="pointer-events-none absolute -left-40 top-1/2 -z-10 size-[640px] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(41,98,255,.35),rgba(41,98,255,0))]" aria-hidden="true" />
      <div class="bb-container grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div class="lg:col-span-6">
          <LabHead c="d" :eyebrow="main.integration.eyebrow" :title="main.integration.h2" :lead="main.integration.lead" layout="stack" on-dark />
          <div class="mt-8"><LabAccordion c="d" :items="main.integration.items" on-dark /></div>
          <p class="mt-6 flex items-center gap-2 text-[14px] text-white/64"><UIcon name="i-tabler-headset" class="size-4" />{{ main.integration.support }}</p>
          <div class="mt-6 flex flex-wrap gap-2">
            <span v-for="l in main.integration.langs" :key="l" class="rounded-full border border-white/12 px-3 py-1 text-[13px] font-semibold text-white/72">{{ l }}</span>
          </div>
          <a href="#" class="mt-7 inline-block text-[15px] font-bold text-[#8cabff] hover:underline">{{ main.integration.link }}</a>
          <p class="mt-4"><ConfirmTag :label="main.integration.confirm" /></p>
        </div>
        <div class="lg:col-span-6"><LabGDocsAI :quote="main.integration.quote" /></div>
      </div>
    </section>

    <!-- ============ 03 비용 경쟁력 · 그래픽 왼쪽 ============ -->
    <section class="bb-section">
      <div class="bb-container grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div class="max-lg:order-2 lg:col-span-6"><LabGSurvey /></div>
        <div class="lg:col-span-6">
          <LabHead c="d" :eyebrow="main.cost.eyebrow" :title="main.cost.h2" :lead="main.cost.lead" layout="stack" />
          <div class="mt-8"><LabAccordion c="d" :items="main.cost.items" /></div>
          <p class="mt-6 text-[14px] l-ink-3">{{ main.cost.priceNote }}</p>
          <a href="#" class="l-link mt-5 inline-block text-[15px]">{{ main.cost.link }}</a>
          <p class="mt-4"><ConfirmTag label="0원 4항목 전 상품 적용(운영팀)" /></p>
        </div>
      </div>
    </section>

    <!-- ============ 04 시작하기 · 3단계 ============ -->
    <section class="bb-section l-bg-alt">
      <div class="bb-container">
        <LabHead c="d" :eyebrow="main.start.eyebrow" :title="main.start.h2" layout="center" />
        <ol class="mt-12 grid gap-5 md:grid-cols-3 lg:mt-14">
          <li v-for="(s, i) in main.start.steps" :key="s.t" v-reveal class="relative rounded-[24px] bg-white p-8" :style="{ '--rd': `${i * 80}ms` }">
            <div class="flex items-center justify-between">
              <span class="l-num text-[15px] font-bold l-accent">STEP {{ i + 1 }}</span>
              <span class="grid size-12 place-items-center rounded-[14px] bg-[var(--l-accent-soft)]"><UIcon :name="s.icon" class="size-6 l-accent" /></span>
            </div>
            <h3 class="mt-10 text-[20px] font-bold leading-[1.4] tracking-[-0.02em] l-ink">{{ s.t }}</h3>
            <p class="l-body mt-2 !text-[15px]">{{ s.d }}</p>
          </li>
        </ol>
        <div class="mt-10 flex flex-wrap justify-center gap-3">
          <NuxtLink to="#" class="l-btn l-btn-primary">테스트 시작하기</NuxtLink>
          <NuxtLink to="#" class="l-btn l-btn-ghost bg-white">개발 문서 보기</NuxtLink>
        </div>
      </div>
    </section>

    <!-- ============ 상황별 솔루션 · 탭 + 연회색 벤토 ============ -->
    <section class="bb-section">
      <div class="bb-container">
        <div class="flex flex-wrap items-end justify-between gap-6">
          <LabHead c="d" :eyebrow="main.solutions.eyebrow" :title="main.solutions.h2" layout="stack" />
          <div class="flex gap-1 rounded-full bg-[var(--l-bg-alt)] p-1" role="tablist" aria-label="솔루션 분류">
            <button
              v-for="(g, i) in main.solutions.groups" :id="`sol-tab-${i}`" :key="g.title" type="button" role="tab"
              class="d-tab" :class="tab === i ? 'bg-white l-ink shadow-[0_1px_3px_rgba(16,24,40,.1)]' : 'l-ink-3 hover:text-[var(--l-ink)]'"
              :aria-selected="tab === i" aria-controls="sol-panel" @click="tab = i"
            >{{ g.title }}</button>
          </div>
        </div>
        <div id="sol-panel" role="tabpanel" :aria-labelledby="`sol-tab-${tab}`" class="mt-10 grid gap-5 md:grid-cols-3">
          <NuxtLink v-for="(it, i) in main.solutions.groups[tab]!.items" :key="it.t" to="#" class="d-card d-card-hover group flex min-h-[300px] flex-col p-8">
            <p class="text-[20px] font-bold leading-[1.4] tracking-[-0.02em] l-ink">{{ it.t }}</p>
            <p class="mt-2 text-[15px] leading-[1.65] l-ink-2">{{ it.d }}</p>
            <div v-if="it.chips.length" class="mt-4 flex flex-wrap gap-1.5"><span v-for="ch in it.chips" :key="ch" class="rounded-full bg-white px-2.5 py-0.5 text-[12px] font-semibold l-ink-2">{{ ch }}</span></div>
            <p class="mt-auto flex items-center gap-1 pt-8 text-[15px] font-bold l-accent">{{ it.link }}<UIcon name="i-tabler-arrow-right" class="size-4 transition group-hover:translate-x-0.5" /></p>
            <!-- 오른쪽 아래 UI 조각 -->
            <span class="pointer-events-none absolute -bottom-5 -right-5 grid size-28 place-items-center rounded-[28px] bg-white shadow-[0_12px_30px_-16px_rgba(16,24,40,.25)]" aria-hidden="true">
              <UIcon :name="(tab === 0 ? ['i-tabler-building-bank', 'i-tabler-file-invoice', 'i-tabler-cash'] : ['i-tabler-apps', 'i-tabler-coin', 'i-tabler-building'])[i]!" class="size-10 -translate-x-1 -translate-y-1 l-accent" />
            </span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- ============ 고객 사례 · 파란 띠 + 탭 ============ -->
    <section class="bb-section relative isolate overflow-hidden bg-[#2962ff] text-white">
      <div class="pointer-events-none absolute -right-40 -top-40 -z-10 size-[620px] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,.22),rgba(255,255,255,0))]" aria-hidden="true" />
      <div class="bb-container">
        <p class="text-[15px] font-bold text-white/80">{{ main.cases.eyebrow }}</p>
        <h2 class="l-h2 mt-4 !text-white"><template v-for="(t, i) in main.cases.h2" :key="t">{{ t }}<br v-if="i === 0" class="max-sm:hidden"><span v-if="i === 0" class="sm:hidden">{{ ' ' }}</span></template></h2>
        <div class="mt-10 flex gap-2 overflow-x-auto" role="tablist" aria-label="고객 사례">
          <button
            v-for="(k, i) in cases" :id="`case-tab-${i}`" :key="k.company" type="button" role="tab"
            class="d-tab border" :class="caseTab === i ? 'border-white bg-white text-[#1d3fbf]' : 'border-white/30 text-white hover:bg-white/10'"
            :aria-selected="caseTab === i" aria-controls="case-panel" @click="caseTab = i"
          >{{ k.company }}</button>
        </div>
        <figure id="case-panel" role="tabpanel" :aria-labelledby="`case-tab-${caseTab}`" class="mt-8 grid gap-8 rounded-[24px] bg-white/10 p-8 ring-1 ring-white/15 lg:grid-cols-12 lg:p-12">
          <blockquote class="text-[24px] font-semibold leading-[1.55] tracking-[-0.02em] lg:col-span-9 max-md:text-[19px]">{{ cases[caseTab]!.quote }}</blockquote>
          <figcaption class="flex flex-col justify-end gap-1 lg:col-span-3 lg:items-end lg:text-right">
            <b class="text-[16px]">{{ cases[caseTab]!.company }}</b>
            <span class="text-[14px] text-white/80">{{ cases[caseTab]!.industry }}</span>
            <span class="text-[14px] text-white/80">도입 {{ cases[caseTab]!.since }}</span>
          </figcaption>
        </figure>
        <p class="mt-5"><ConfirmTag :label="main.cases.confirm" /></p>
      </div>
    </section>

    <!-- ============ FAQ · 가운데 ============ -->
    <section class="bb-section">
      <div class="bb-container">
        <LabHead c="d" eyebrow="FAQ" :title="['시작하기 전에', '많이 묻는 것']" layout="center" />
        <div class="mx-auto mt-12 max-w-[820px]"><LabFaq c="d" :items="main.faq.items" /></div>
      </div>
    </section>

    <!-- ============ CTA · 둥근 그라디언트 배너 ============ -->
    <section class="pb-20 lg:pb-28">
      <div class="bb-container">
        <div class="relative isolate overflow-hidden rounded-[28px] bg-[linear-gradient(120deg,#2962ff_0%,#1d4ed8_45%,#101828_100%)] px-8 py-14 text-center text-white lg:py-20">
          <div class="pointer-events-none absolute -bottom-[70%] left-1/2 -z-10 h-[400px] w-[120%] -translate-x-1/2 rounded-[50%] border-t border-white/40 shadow-[0_-30px_90px_-10px_rgba(140,171,255,.6)]" aria-hidden="true" />
          <div class="l-grain pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
          <h2 class="text-[40px] font-bold leading-[1.25] tracking-[-0.03em] max-md:text-[28px]"><template v-for="(t, i) in main.cta.h2" :key="t">{{ t }}<br v-if="i === 0"></template></h2>
          <p class="mt-4 text-[17px] text-white/80">{{ main.cta.sub }}</p>
          <div class="mt-9 flex flex-wrap justify-center gap-3">
            <NuxtLink to="#" class="l-btn bg-white text-[#101828] hover:bg-white/90">테스트 시작하기</NuxtLink>
            <NuxtLink to="#" class="l-btn border border-white/40 text-white hover:bg-white/10">견적 문의</NuxtLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
