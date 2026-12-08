<script setup lang="ts">
import { main } from '~/data/lab/content'
import { isConcept, type LabConcept } from '~/data/lab/concepts'

definePageMeta({ layout: 'lab', validate: route => isConcept(route.params.c) })
const route = useRoute()
const c = computed(() => route.params.c as LabConcept)
useHead({ title: () => `[시안 ${c.value.toUpperCase()}] 메인 · 바로빌 개발자센터` })

const dark = computed(() => c.value === 'a')
</script>

<template>
  <div>
    <LabMainHero :c="c" />

    <!-- ============ WHY 3기둥 ============ -->
    <section class="bb-section">
      <div class="bb-container">
        <LabHead :c="c" :eyebrow="main.why.eyebrow" :title="main.why.h2" :lead="main.why.lead" index="00" />
        <div
          class="mt-14 grid gap-5 lg:mt-16"
          :class="c === 'c' ? 'lg:grid-cols-12 lg:grid-rows-2' : c === 'b' ? 'border-t l-line-strong lg:grid-cols-3 lg:gap-0' : 'lg:grid-cols-3'"
        >
          <article
            v-for="(p, i) in main.why.pillars" :key="p.key"
            class="relative flex flex-col"
            :class="[
              c === 'a' && 'l-card overflow-hidden p-7',
              c === 'b' && 'border-b py-8 l-line lg:border-b-0 lg:border-r lg:px-8 lg:last:border-r-0 lg:first:pl-0',
              c === 'c' && 'l-card p-7',
              c === 'c' && i === 0 && 'lg:col-span-6 lg:row-span-2',
              c === 'c' && i > 0 && 'lg:col-span-6'
            ]"
          >
            <p class="text-[13px] font-bold" :class="c === 'b' ? 'l-num l-ink-3' : 'l-accent'"><span v-if="c === 'b'">0{{ i + 1 }} — </span>{{ p.title }}</p>
            <!-- 시각물: 확정 메인 '화면 조각' (6:5 · <768 2:1) -->
            <div class="mt-6" :class="c === 'c' && i === 0 && 'lg:flex lg:flex-1 lg:flex-col [&>*]:lg:flex-1'">
              <LabGWhy :kind="p.key" :metric="p.metric" :label="p.metricLabel" :note="p.note" />
            </div>
            <h3 class="l-h3 mt-6">{{ p.title }}</h3>
            <p class="l-body mt-2">{{ p.body }}</p>
            <p v-if="p.note" class="mt-3 text-[12px] l-ink-3">{{ p.note }}</p>
            <span v-if="p.confirm" class="mt-3"><ConfirmTag :label="p.confirm" /></span>
          </article>
        </div>
      </div>
    </section>

    <!-- ============ 01 운영 안정성 · 시각 패널 + 아코디언 (7:5) ============ -->
    <section class="bb-section relative overflow-hidden" :class="dark ? 'l-on-dark l-grain bg-[var(--l-hero)] text-white' : c === 'b' ? 'l-bg-alt' : ''">
      <div v-if="dark" class="pointer-events-none absolute -left-40 top-0 h-[600px] w-[800px] rounded-full bg-[radial-gradient(closest-side,rgba(59,114,255,.35),transparent)]" aria-hidden="true" />
      <div class="bb-container relative grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div class="max-lg:order-2 lg:col-span-7"><LabGInfra :items="main.stability.items" /></div>
        <div class="lg:col-span-5 lg:pl-6">
          <LabHead :c="c" :eyebrow="main.stability.eyebrow" :title="main.stability.h2" :lead="main.stability.lead" :on-dark="dark" layout="stack" index="01" />
          <div class="mt-8"><LabAccordion :c="c" :items="main.stability.items" :on-dark="dark" /></div>
        </div>
      </div>
    </section>

    <!-- ============ 02 연동 편의성 · REF-062 이미지 + 인용 노드 (7:5) ============ -->
    <section class="bb-section">
      <div class="bb-container grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div class="max-lg:order-2 lg:col-span-7"><LabGDocsAI :quote="main.integration.quote" /></div>
        <div class="lg:col-span-5 lg:pl-6">
          <LabHead :c="c" :eyebrow="main.integration.eyebrow" :title="main.integration.h2" :lead="main.integration.lead" layout="stack" index="02" />
          <div class="mt-8"><LabAccordion :c="c" :items="main.integration.items" /></div>
          <p class="mt-6 flex items-center gap-2 text-[14px] l-ink-3"><UIcon name="i-tabler-headset" class="size-4" />{{ main.integration.support }}</p>
          <a href="#" class="l-link mt-5 inline-block text-[15px]">{{ main.integration.link }}</a>
          <p class="mt-4"><ConfirmTag :label="main.integration.confirm" /></p>
        </div>
      </div>
    </section>

    <!-- ============ 03 비용 경쟁력 · 이미지 + 설문 노드 (7:5) ============ -->
    <section class="bb-section" :class="c === 'b' ? 'border-t l-line' : ''">
      <div class="bb-container grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div class="max-lg:order-2 lg:col-span-7"><LabGSurvey /></div>
        <div class="lg:col-span-5 lg:pl-6">
          <LabHead :c="c" :eyebrow="main.cost.eyebrow" :title="main.cost.h2" :lead="main.cost.lead" layout="stack" index="03" />
          <div class="mt-8"><LabAccordion :c="c" :items="main.cost.items" /></div>
          <p class="mt-6 text-[14px] l-ink-3">{{ main.cost.priceNote }}</p>
          <a href="#" class="l-link mt-5 inline-block text-[15px]">{{ main.cost.link }}</a>
          <p class="mt-4"><ConfirmTag label="0원 4항목 전 상품 적용(운영팀)" /></p>
        </div>
      </div>
    </section>

    <!-- ============ 04 시작하기 ============ -->
    <section class="bb-section">
      <div class="bb-container">
        <LabHead :c="c" :eyebrow="main.start.eyebrow" :title="main.start.h2" layout="center" index="04" />
        <ol class="relative mt-14 grid gap-5 md:grid-cols-3 lg:mt-16" :class="c === 'b' && 'gap-0 border-t l-line-strong md:gap-0'">
          <li
            v-for="(s, i) in main.start.steps" :key="s.t"
            class="relative"
            :class="[c === 'a' && 'l-card p-7', c === 'b' && 'border-b py-8 l-line md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0', c === 'c' && 'l-card p-7']"
          >
            <div class="flex items-center gap-3">
              <span class="l-num grid size-10 place-items-center text-[15px] font-extrabold" :class="c === 'b' ? 'l-ink' : 'rounded-full bg-[var(--l-accent)] text-white'">{{ i + 1 }}</span>
              <span class="h-px flex-1 bg-[var(--l-line-strong)]" :class="i === 2 && 'opacity-0'" />
            </div>
            <UIcon :name="s.icon" class="mt-8 size-7 l-accent" />
            <h3 class="l-h3 mt-4">{{ s.t }}</h3>
            <p class="l-body mt-2">{{ s.d }}</p>
          </li>
        </ol>
        <div class="mt-10 flex justify-center gap-3">
          <NuxtLink to="#" class="l-btn l-btn-primary">테스트 시작하기</NuxtLink>
          <NuxtLink to="#" class="l-btn l-btn-ghost">개발 문서 보기</NuxtLink>
        </div>
      </div>
    </section>

    <!-- ============ 상황별 솔루션 ============ -->
    <section class="bb-section" :class="c === 'b' ? 'border-t l-line' : 'l-bg-alt'">
      <div class="bb-container">
        <LabHead :c="c" :eyebrow="main.solutions.eyebrow" :title="main.solutions.h2" index="05" />
        <div v-for="g in main.solutions.groups" :key="g.title" class="mt-12">
          <h3 class="text-[15px] font-bold l-ink-3">{{ g.title }}</h3>
          <div class="mt-4 grid gap-4 md:grid-cols-3" :class="c === 'b' && 'gap-0 border-t l-line-strong md:gap-0'">
            <NuxtLink
              v-for="it in g.items" :key="it.t" to="#"
              class="group flex flex-col transition"
              :class="[c === 'b' ? 'border-b py-6 l-line hover:bg-[var(--l-bg-alt)] md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0' : 'l-card p-6 hover:-translate-y-0.5', c === 'a' && 'hover:border-[var(--l-accent)]']"
            >
              <p class="text-[18px] font-bold tracking-[-0.02em] l-ink">{{ it.t }}</p>
              <p class="mt-2 flex-1 text-[15px] leading-[1.65] l-ink-2">{{ it.d }}</p>
              <div v-if="it.chips.length" class="mt-4 flex flex-wrap gap-1.5"><span v-for="ch in it.chips" :key="ch" class="px-2 py-0.5 text-[12px] font-semibold" :class="c === 'b' ? 'border l-line l-ink-3' : 'rounded-[var(--l-r-sm)] bg-[var(--l-accent-soft)] l-accent'">{{ ch }}</span></div>
              <p class="mt-5 flex items-center gap-1 text-[14px] font-bold l-accent">{{ it.link }}<UIcon name="i-tabler-arrow-right" class="size-4 transition group-hover:translate-x-0.5" /></p>
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ 고객 사례 ============ -->
    <section class="bb-section">
      <div class="bb-container">
        <LabHead :c="c" :eyebrow="main.cases.eyebrow" :title="main.cases.h2" index="06" />
        <div class="mt-14 grid gap-5 lg:grid-cols-12">
          <!-- 피처 카드: 이미지가 카드를 채움(14:9) + 어두운 그라디언트 위 글 상자. 실제 고객 이미지(없으면 제품·로고), 스톡 인물 금지 -->
          <figure class="relative isolate flex min-h-[420px] flex-col justify-end overflow-hidden lg:col-span-7 lg:aspect-[14/9] lg:min-h-0" :class="c === 'b' ? 'rounded-[var(--g-r)]' : 'rounded-[var(--l-r-lg)]'">
            <div class="g-panel absolute inset-0 -z-10 !rounded-none !border-0 bg-[var(--l-bg-alt)]" aria-hidden="true">
              <!-- 이미지 자리: 확정 메인 문법(창 + 발행 목록)으로 '고객 서비스 화면' 임시 구성 -->
              <div class="absolute right-[6%] top-[8%] w-[58%] max-sm:w-[80%]">
                <LabGWindow tab="w.concept · 정산">
                  <div class="space-y-2.5 p-4">
                    <div v-for="n in 4" :key="n" class="flex items-center gap-3 border-b border-[var(--g-win-line)] pb-2.5 last:border-b-0">
                      <span class="g-bar g-c w-14" /><span class="g-bar g-v flex-1" /><span class="g-ok !h-5 !px-2 !text-[10px]">발행</span>
                    </div>
                  </div>
                </LabGWindow>
              </div>
              <span class="l-tbd absolute left-5 top-5">실제 고객 이미지 자리 · 1920×1234</span>
            </div>
            <div class="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(6,10,24,.92)_10%,rgba(6,10,24,.55)_45%,transparent_75%)]" aria-hidden="true" />
            <blockquote class="px-7 pt-10 text-[20px] font-semibold leading-[1.6] tracking-[-0.02em] text-white lg:px-10 lg:text-[24px]">{{ main.cases.feature.quote }}</blockquote>
            <figcaption class="flex flex-wrap items-end justify-between gap-4 px-7 pb-7 pt-6 lg:px-10 lg:pb-9">
              <span><span class="block text-[15px] font-bold text-white">{{ main.cases.feature.company }} · {{ main.cases.feature.industry }}</span><span class="mt-1 block text-[13px] text-white/60">도입 시기 {{ main.cases.feature.since }}</span></span>
              <ConfirmTag :label="main.cases.confirm" />
            </figcaption>
          </figure>
          <div class="grid gap-5 lg:col-span-5">
            <figure v-for="s in main.cases.smalls" :key="s.company" class="flex flex-col justify-between p-7" :class="c === 'b' ? 'border-t l-line-strong !px-0' : 'l-card'">
              <blockquote class="text-[16px] font-medium leading-[1.7] l-ink">{{ s.quote }}</blockquote>
              <figcaption class="mt-6 text-[14px] l-ink-3"><b class="l-ink">{{ s.company }}</b> · {{ s.industry }} · {{ s.since }}</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ FAQ ============ -->
    <section class="bb-section" :class="c === 'b' ? 'border-t l-line' : 'l-bg-alt'">
      <div class="bb-container grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-5"><LabHead :c="c" eyebrow="FAQ" :title="['시작하기 전에', '많이 묻는 것']" layout="stack" index="07" /></div>
        <div class="lg:col-span-7"><LabFaq :c="c" :items="main.faq.items" /></div>
      </div>
    </section>

    <!-- ============ CTA ============ -->
    <LabCta :c="c" :title="main.cta.h2" :sub="main.cta.sub" :secondary="'견적 문의'" />
  </div>
</template>
