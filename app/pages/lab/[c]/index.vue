<script setup lang="ts">
import { main } from '~/data/lab/content'
import { isConcept, type LabConcept } from '~/data/lab/concepts'

definePageMeta({ layout: 'lab', validate: route => isConcept(route.params.c) })
const route = useRoute()
const c = computed(() => route.params.c as LabConcept)
useHead({ title: () => `[시안 ${c.value.toUpperCase()}] 메인 · 바로빌 개발자센터` })

const R = 52
const C = 2 * Math.PI * R
const dark = computed(() => c.value === 'a')
const codeCaption = '/' + '/ REST · JSON 요청 예시 자리'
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
            <!-- 시각물 -->
            <div class="relative mt-6 grid place-items-center" :class="[c === 'c' && i === 0 ? 'min-h-[300px] flex-1 rounded-[var(--l-r-md)] bg-[radial-gradient(circle_at_50%_50%,var(--l-accent-soft),transparent_70%)]' : 'h-[200px]', c === 'a' && 'rounded-[var(--l-r-md)] bg-[var(--l-bg-alt)]', c === 'b' && 'place-items-start']">
              <template v-if="p.key === 'stability'">
                <div v-if="c !== 'b'" class="relative grid place-items-center" :class="c === 'c' ? 'size-[260px]' : 'size-[184px]'">
                  <svg viewBox="0 0 120 120" class="absolute inset-0 -rotate-90" aria-hidden="true">
                    <circle cx="60" cy="60" :r="R" fill="none" stroke="var(--l-line)" stroke-width="8" />
                    <circle cx="60" cy="60" :r="R" fill="none" stroke="var(--l-accent)" stroke-width="8" stroke-linecap="round" :stroke-dasharray="`${C * 0.933} ${C}`" />
                  </svg>
                  <span class="text-center"><span class="l-num block font-extrabold tracking-[-0.04em] l-ink" :class="c === 'c' ? 'text-[52px]' : 'text-[36px]'">{{ p.metric }}</span><span class="mx-auto block max-w-[96px] text-[12px] leading-[1.4] l-ink-3">{{ p.metricLabel }}</span></span>
                </div>
                <div v-else class="w-full">
                  <p class="l-num text-[88px] font-semibold leading-none tracking-[-0.06em] l-ink">93.3<span class="text-[32px] tracking-normal l-ink-3">%</span></p>
                  <div class="mt-5 flex gap-[3px]" aria-hidden="true"><span v-for="n in 30" :key="n" class="h-2 flex-1" :class="n <= 28 ? 'bg-[var(--l-accent)]' : 'bg-[var(--l-line)]'" /></div>
                  <p class="mt-3 l-small">{{ p.metricLabel }}</p>
                </div>
              </template>
              <template v-else-if="p.key === 'integration'">
                <div class="w-full max-w-[300px] overflow-hidden" :class="c === 'b' ? 'border l-line-strong' : 'rounded-[var(--l-r-md)] bg-[#070d1f] shadow-[0_20px_40px_-20px_rgba(4,10,31,.6)]'">
                  <div class="flex items-center gap-1.5 px-3 py-2.5" :class="c === 'b' ? 'border-b l-line' : 'border-b border-white/10'"><span v-for="n in 3" :key="n" class="size-2 rounded-full" :class="c === 'b' ? 'bg-[var(--l-line-strong)]' : 'bg-white/15'" /></div>
                  <div class="space-y-2 p-4 font-mono text-[13px]">
                    <p><span class="rounded-[4px] bg-[#3369e7] px-1.5 py-0.5 text-[11px] font-bold text-white">POST</span> <span :class="c === 'b' ? 'l-ink-2' : 'text-white/70'">/…/tax-invoice</span></p>
                    <p v-for="w in [80, 60, 70]" :key="w" class="h-2 rounded-full" :class="c === 'b' ? 'bg-[var(--l-line)]' : 'bg-white/15'" :style="{ width: `${w}%` }" />
                    <p class="pt-1 text-[12px] font-bold text-[#22a06b]">200 OK</p>
                  </div>
                </div>
              </template>
              <template v-else>
                <div class="w-full max-w-[300px] space-y-4">
                  <div v-for="(b, j) in [{ t: '바로빌', w: 38 }, { t: 'A사', w: 72 }, { t: 'B사', w: 92 }]" :key="b.t" class="flex items-center gap-3">
                    <span class="w-12 text-[13px] font-semibold" :class="j === 0 ? 'l-accent' : 'l-ink-3'">{{ b.t }}</span>
                    <span class="h-3 flex-1 overflow-hidden" :class="c === 'c' ? 'rounded-full bg-[var(--l-accent-soft)]' : 'bg-[var(--l-line)]'"><span class="block h-full" :class="[j === 0 ? 'bg-[var(--l-accent)]' : 'bg-[var(--l-ink-3)] opacity-40', c === 'c' && 'rounded-full']" :style="{ width: `${b.w}%` }" /></span>
                  </div>
                  <p class="l-small">{{ p.metricLabel }}</p>
                </div>
              </template>
            </div>
            <h3 class="l-h3 mt-6">{{ p.title }}</h3>
            <p class="l-body mt-2">{{ p.body }}</p>
            <p v-if="p.note" class="mt-3 text-[12px] l-ink-3">{{ p.note }}</p>
            <span v-if="p.confirm" class="mt-3"><ConfirmTag :label="p.confirm" /></span>
          </article>
        </div>
      </div>
    </section>

    <!-- ============ 01 운영 안정성 ============ -->
    <section class="bb-section relative overflow-hidden" :class="dark ? 'l-on-dark l-grain bg-[var(--l-hero)] text-white' : c === 'b' ? 'l-bg-alt' : ''">
      <div v-if="dark" class="pointer-events-none absolute -left-40 top-0 h-[600px] w-[800px] rounded-full bg-[radial-gradient(closest-side,rgba(59,114,255,.35),transparent)]" aria-hidden="true" />
      <div class="bb-container relative">
        <LabHead :c="c" :eyebrow="main.stability.eyebrow" :title="main.stability.h2" :lead="main.stability.lead" :on-dark="dark" index="01" />
        <div class="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4" :class="c === 'b' && 'gap-0 border-t l-line-strong sm:gap-0'">
          <div
            v-for="(it, i) in main.stability.items" :key="it.t"
            :class="[
              dark && 'rounded-[var(--l-r-lg)] border border-white/[.12] bg-white/[.04] p-6 backdrop-blur-md',
              c === 'b' && 'border-b py-7 l-line sm:pr-6 lg:border-b-0 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0',
              c === 'c' && 'l-card p-6'
            ]"
          >
            <span class="grid size-11 place-items-center" :class="[dark ? 'rounded-[12px] bg-[#3369e7]/25 text-[#93b4ff]' : c === 'b' ? 'l-accent' : 'rounded-[14px] bg-[var(--l-accent-soft)] l-accent']"><UIcon :name="it.icon" class="size-6" /></span>
            <p v-if="c === 'b'" class="l-num mt-6 text-[13px] font-semibold l-ink-3">0{{ i + 1 }}</p>
            <h3 class="mt-5 text-[18px] font-bold tracking-[-0.02em]" :class="dark ? 'text-white' : 'l-ink'">{{ it.t }}</h3>
            <p class="mt-2 text-[15px] leading-[1.65]" :class="dark ? 'text-white/65' : 'l-ink-2'">{{ it.d }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ 02 연동 편의성 ============ -->
    <section class="bb-section">
      <div class="bb-container grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div class="lg:col-span-5">
          <LabHead :c="c" :eyebrow="main.integration.eyebrow" :title="main.integration.h2" :lead="main.integration.lead" layout="stack" index="02" />
          <ul class="mt-10" :class="c === 'c' ? 'space-y-3' : 'border-t l-line'">
            <li v-for="it in main.integration.items" :key="it.t" :class="c === 'c' ? 'l-card !rounded-[var(--l-r-md)] p-5' : 'border-b py-5 l-line'">
              <p class="text-[17px] font-bold tracking-[-0.02em] l-ink">{{ it.t }}</p>
              <p class="mt-1.5 text-[15px] leading-[1.65] l-ink-2">{{ it.d }}</p>
            </li>
          </ul>
          <p class="mt-4"><ConfirmTag :label="main.integration.confirm" /></p>
        </div>
        <div class="lg:col-span-7">
          <LabCode :c="c" :langs="main.integration.langs" :caption="codeCaption" />
        </div>
      </div>
    </section>

    <!-- ============ 03 비용 경제성 ============ -->
    <section class="bb-section" :class="c === 'b' ? 'border-t l-line' : 'l-bg-alt'">
      <div class="bb-container grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div class="lg:col-span-5">
          <LabHead :c="c" :eyebrow="main.cost.eyebrow" :title="main.cost.h2" :lead="main.cost.lead" layout="stack" index="03" />
          <p class="l-num mt-10 font-semibold leading-none tracking-[-0.06em]" :class="c === 'b' ? 'text-[120px] l-ink' : 'text-[96px] l-accent'">0<span class="text-[36px] tracking-normal">원</span></p>
          <p class="mt-3 l-small">월 기본료 · 연동비 · 도입비 · 유지보수비 · 기술지원비</p>
          <span class="mt-2 inline-block"><ConfirmTag label="0원 4항목 전 상품 적용(운영팀)" /></span>
        </div>
        <ul class="grid gap-4 self-end lg:col-span-7" :class="c === 'b' && 'gap-0 border-t l-line-strong'">
          <li v-for="(it, i) in main.cost.items" :key="it.t" class="flex gap-5" :class="c === 'b' ? 'border-b py-6 l-line' : 'l-card p-6'">
            <span class="l-num shrink-0 text-[14px] font-bold" :class="c === 'b' ? 'l-ink-3' : 'l-accent'">0{{ i + 1 }}</span>
            <span><span class="block text-[18px] font-bold tracking-[-0.02em] l-ink">{{ it.t }}</span><span class="mt-1.5 block text-[15px] leading-[1.65] l-ink-2">{{ it.d }}</span></span>
          </li>
        </ul>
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
          <figure class="relative flex flex-col justify-between overflow-hidden p-8 lg:col-span-7 lg:p-10" :class="[dark ? 'l-on-dark l-grain rounded-[var(--l-r-lg)] bg-[var(--l-hero)] text-white' : c === 'b' ? 'border-t-2 border-[var(--l-ink)] !px-0' : 'l-card']">
            <div v-if="dark" class="pointer-events-none absolute -right-20 -top-20 size-80 rounded-full bg-[radial-gradient(closest-side,rgba(59,114,255,.5),transparent)]" aria-hidden="true" />
            <blockquote class="relative text-[22px] font-semibold leading-[1.6] tracking-[-0.02em] lg:text-[26px]" :class="dark ? 'text-white' : 'l-ink'">{{ main.cases.feature.quote }}</blockquote>
            <figcaption class="relative mt-10 flex items-end justify-between gap-4">
              <span><span class="block text-[16px] font-bold" :class="dark ? 'text-white' : 'l-ink'">{{ main.cases.feature.company }}</span><span class="mt-1 block text-[14px]" :class="dark ? 'text-white/55' : 'l-ink-3'">{{ main.cases.feature.industry }} · {{ main.cases.feature.since }} 도입</span></span>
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
