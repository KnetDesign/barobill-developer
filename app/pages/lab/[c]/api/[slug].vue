<script setup lang="ts">
/** T1 · API 상품 상세 템플릿 — products.ts 한 항목 = 한 페이지. 13개 상품이 같은 골격을 쓴다. */
import { products, catalog, TBD } from '~/data/lab/products'
import { isConcept, type LabConcept } from '~/data/lab/concepts'

definePageMeta({ layout: 'lab', validate: route => isConcept(route.params.c) && typeof route.params.slug === 'string' && route.params.slug in products })
const route = useRoute()
const c = computed(() => route.params.c as LabConcept)
const p = computed(() => products[route.params.slug as string]!)
useHead({ title: () => `[시안 ${c.value.toUpperCase()}] ${p.value.name} | 바로빌 개발자센터` })

const dark = computed(() => c.value === 'a')
const capBase = '/' + '/ REST · JSON 요청 예시 자리'
const capIssue = capBase + ' — 발행 요청 → 상태 조회 2단'
const tab = ref(0)
watch(() => route.params.slug, () => { tab.value = 0 })
const securityFirst = computed(() => p.value.no === '1-1')
const flowIcon = (st: string) => st.startsWith('바로빌') ? 'i-tabler-api' : st.includes('국세청') ? 'i-tabler-building-community' : st.includes('승인번호') ? 'i-tabler-circle-check' : st.includes('인증서') ? 'i-tabler-certificate' : st.includes('고객') || st.includes('회원사') ? 'i-tabler-users' : st.includes('시스템') || st.includes('서비스') ? 'i-tabler-layout-dashboard' : 'i-tabler-file-text'
const relIcon = (slug: string) => catalog.find(x => x.slug === slug)?.icon ?? 'i-tabler-api'
</script>

<template>
  <div :key="p.slug">
    <!-- ============ HERO ============ -->
    <section aria-labelledby="p-title" class="relative isolate overflow-hidden" :class="dark ? 'l-on-dark l-grain -mt-16 bg-[var(--l-hero)] pt-16 text-white' : c === 'c' ? 'l-grain -mt-16 pt-16' : 'border-b l-line'">
      <template v-if="dark">
        <div class="pointer-events-none absolute -right-40 top-10 -z-10 h-[700px] w-[900px] rounded-full bg-[radial-gradient(closest-side,rgba(59,114,255,.45),transparent)]" aria-hidden="true" />
      </template>
      <template v-else-if="c === 'c'">
        <div class="pointer-events-none absolute inset-0 -z-10 bg-[var(--l-hero)]" aria-hidden="true">
          <div class="absolute -right-[5%] top-[-10%] h-[760px] w-[760px] rounded-full bg-[radial-gradient(closest-side,#a9c4ff,rgba(169,196,255,0))] opacity-90 dark:opacity-40" />
          <div class="absolute inset-x-0 bottom-0 h-32 bg-[linear-gradient(to_bottom,transparent,var(--l-bg))]" />
        </div>
      </template>
      <div class="bb-container pb-16 pt-10 lg:pb-20 lg:pt-12">
        <nav class="text-[13px]" :class="dark ? 'text-white/45' : 'l-ink-3'" aria-label="현재 위치">{{ p.breadcrumb }}</nav>
        <div class="mt-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div class="lg:col-span-7">
            <p class="l-eyebrow" :class="dark && '!text-[#93b4ff]'">{{ p.name }}</p>
            <h1 id="p-title" class="mt-5 font-[var(--l-h-weight)] text-[34px] leading-[1.2] tracking-[var(--l-h-track)] md:text-[42px] xl:whitespace-nowrap" :class="[dark ? 'text-white' : 'l-ink', c === 'b' && 'md:text-[46px] md:leading-[1.12]']" :style="{ fontWeight: 'var(--l-h-weight)' }">{{ p.hero.h1[0] }}<br>{{ p.hero.h1[1] }}</h1>
            <p class="mt-6 text-[17px] leading-[1.7]" :class="dark ? 'text-white/70' : 'l-ink-2'">{{ p.hero.lead }}</p>
            <p class="mt-6 max-w-[560px] border-l-2 pl-4 text-[14px] leading-[1.7]" :class="dark ? 'border-[#3369e7] text-white/55' : 'border-[var(--l-accent)] l-ink-3'">{{ p.hero.definition }}</p>
            <div class="mt-9 flex flex-wrap items-center gap-3">
              <NuxtLink to="#" class="l-btn l-btn-primary">테스트 시작하기</NuxtLink>
              <NuxtLink to="#" class="l-btn l-btn-ghost" :class="c === 'c' && 'border-white/80 bg-white/50 backdrop-blur dark:border-white/15 dark:bg-white/10'">API 개발 문서</NuxtLink>
              <a href="#p-code" class="l-link ml-2 text-[15px]" :class="dark && '!text-[#93b4ff]'">코드 바로 보기 ↓</a>
            </div>
          </div>
          <div class="lg:col-span-5" :class="c === 'b' && 'lg:pl-6'">
            <LabFlowGraphic :c="c" :subject="p.graphic" />
          </div>
        </div>
        <!-- 사실 띠 -->
        <ul class="mt-14 grid gap-px overflow-hidden sm:grid-cols-3" :class="[dark ? 'rounded-[var(--l-r-md)] border border-white/10 bg-white/10' : c === 'b' ? 'border-y l-line-strong' : 'rounded-[var(--l-r-md)] bg-[var(--l-line)]']">
          <li v-for="(f, i) in p.hero.facts" :key="f" class="flex items-center gap-3 px-5 py-4 text-[14px] font-semibold" :class="[dark ? 'bg-[#071029] text-white/80' : c === 'b' ? 'bg-[var(--l-bg)] l-ink-2 sm:border-r sm:last:border-r-0 l-line' : 'bg-[var(--l-surface)] l-ink-2 backdrop-blur']">
            <UIcon name="i-tabler-circle-check" class="size-4 shrink-0" :class="dark ? 'text-[#93b4ff]' : 'l-accent'" />{{ f }}
            <span v-if="i === 0 && p.no === '1-1'" class="ml-auto"><ConfirmTag label="'2009년 10월 표준인증'과 '41000022 시스템사업자'가 같은 등록인지" /></span>
          </li>
          <li v-if="p.hero.facts.length < 3" class="grid place-items-center px-5 py-4" :class="dark ? 'bg-[#071029]' : 'bg-[var(--l-bg)]'"><span class="l-tbd">고객사 로고 자리 3~4 · 공개 동의 후</span></li>
        </ul>
      </div>
    </section>

    <!-- ============ 01 왜 바로빌인가 ============ -->
    <section class="py-14 lg:py-16" :class="c === 'b' ? 'border-b l-line' : 'l-bg-alt'">
      <div class="bb-container grid gap-8 md:grid-cols-3" :class="c === 'b' && 'gap-0 md:gap-0'">
        <div v-for="(x, i) in p.pillars" :key="x.title" :class="[c === 'b' ? 'border-l py-2 pl-6 l-line first:border-l-0 first:pl-0' : 'border-t-2 pt-5', c !== 'b' && (i === 0 ? 'border-[var(--l-accent)]' : 'border-[var(--l-line-strong)]')]">
          <p class="text-[18px] font-bold tracking-[-0.02em] l-ink">{{ x.title }}</p>
          <p class="mt-2 text-[15px] leading-[1.65] l-ink-2">{{ x.body }}</p>
          <a v-if="x.link" href="#p-security" class="l-link mt-3 inline-block text-[14px]">{{ x.link }}</a>
        </div>
      </div>
    </section>

    <!-- ============ 02 이런 상황에 씁니다 ============ -->
    <section class="bb-section">
      <div class="bb-container">
        <LabHead :c="c" :title="['이런 상황에 씁니다']" eyebrow="02 · 활용 유형" index="02" layout="stack" />
        <div v-if="p.scenarioMode === 'tabs'" class="mt-12 grid gap-6 lg:grid-cols-12">
          <div class="grid gap-3 lg:col-span-4" role="tablist" aria-label="활용 유형">
            <button
              v-for="(s, i) in p.scenarios" :key="s.title" type="button" role="tab" :aria-selected="tab === i"
              class="p-5 text-left transition"
              :class="[c === 'b' ? 'border-l-2 l-line' : 'rounded-[var(--l-r-lg)] border', tab === i ? (c === 'b' ? '!border-[var(--l-accent)] bg-[var(--l-bg-alt)]' : 'border-[var(--l-accent)] bg-[var(--l-surface)] shadow-[0_0_0_3px_var(--l-accent-soft)]') : (c === 'b' ? '' : 'l-line bg-[var(--l-surface)] hover:border-[var(--l-line-strong)]')]"
              @click="tab = i"
            >
              <span class="text-[12px] font-bold l-accent">{{ s.label }}</span>
              <span class="mt-1 block text-[17px] font-bold tracking-[-0.02em] l-ink">{{ s.title }}</span>
              <span class="mt-1 block text-[14px] leading-[1.6] l-ink-3">{{ s.desc }}</span>
            </button>
          </div>
          <div class="relative overflow-hidden p-8 lg:col-span-8 lg:p-10" :class="[dark ? 'l-grain rounded-[var(--l-r-lg)] bg-[var(--l-hero)] text-white' : 'g-panel']" role="tabpanel">
            <div v-if="dark" class="pointer-events-none absolute -bottom-32 left-1/2 h-80 w-[600px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(59,114,255,.45),transparent)]" aria-hidden="true" />
            <p class="relative text-[13px] font-bold" :class="dark ? 'text-white/50' : 'l-ink-3'">{{ p.scenarios[tab]!.label }} · 업무 플로우</p>
            <Transition mode="out-in" enter-active-class="transition duration-300" enter-from-class="opacity-0 translate-y-2" leave-active-class="transition duration-150" leave-to-class="opacity-0">
              <ol :key="tab" class="relative mt-10 flex flex-wrap items-center gap-y-5">
                <template v-for="(st, i) in p.scenarios[tab]!.flow" :key="st">
                  <li><LabGNode small :title="st" :icon="flowIcon(st)" :primary="st.startsWith('바로빌')" :class="dark ? '!border-white/10 !bg-white/[.05] !shadow-none text-white' : 'l-ink'" /></li>
                  <li v-if="i < p.scenarios[tab]!.flow!.length - 1" class="relative mx-1 w-6 sm:w-8" aria-hidden="true">
                    <span class="block h-px w-full" :class="dark ? 'bg-white/25' : 'g-conn'" />
                    <span class="absolute right-0 top-1/2 size-1.5 -translate-y-1/2 rotate-45 border-r border-t" :class="dark ? 'border-white/40' : 'border-[var(--g-conn)]'" />
                  </li>
                </template>
              </ol>
            </Transition>
            <a href="#" class="l-link relative mt-12 inline-block text-[14px]" :class="dark && '!text-[#93b4ff]'">상황별 솔루션 보기 →</a>
          </div>
        </div>
        <div v-else-if="p.scenarioMode === 'gallery'" class="mt-12 grid gap-5 md:grid-cols-6">
          <component
            :is="s.to ? 'a' : 'article'" v-for="(s, i) in p.scenarios" :key="s.title" v-reveal="(i % 3) * 90" :href="s.to ? '#' : undefined"
            class="group flex flex-col overflow-hidden p-3 transition" :class="[i < 3 ? 'md:col-span-2' : 'md:col-span-3', c === 'b' ? 'border l-line-strong rounded-[var(--l-r-lg)]' : 'l-card', s.to && 'hover:-translate-y-0.5 hover:border-[var(--l-accent)]']"
          >
            <LabScenarioScreen v-if="s.screen" :kind="s.screen" :wide="i >= 3" class="rounded-[calc(var(--l-r-lg)-6px)]" />
            <div class="px-3 pb-3 pt-5">
              <p class="flex items-center gap-1.5 text-[13px] font-bold l-accent"><UIcon v-if="s.to" name="i-tabler-arrow-up-right" class="size-4" />{{ s.label }}</p>
              <p class="mt-2 text-[19px] font-bold tracking-[-0.02em] l-ink">{{ s.title }}</p>
              <p class="mt-2 text-[15px] leading-[1.65] l-ink-2">{{ s.desc }}</p>
            </div>
          </component>
        </div>
        <div v-else class="mt-12 grid gap-4 md:grid-cols-3" :class="c === 'b' && 'gap-0 border-t l-line-strong md:gap-0'">
          <component :is="s.to ? 'a' : 'div'" v-for="s in p.scenarios" :key="s.title" :href="s.to ? '#' : undefined" class="group flex min-h-[160px] flex-col justify-between p-6" :class="[c === 'b' ? 'border-b py-7 l-line md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0' : 'l-card', s.to && 'transition hover:border-[var(--l-accent)]']">
            <p class="text-[18px] font-bold tracking-[-0.02em] l-ink">{{ s.title }}</p>
            <p v-if="s.desc" class="l-link text-[14px]">{{ s.desc }}</p>
          </component>
        </div>
      </div>
    </section>

    <!-- ============ 03 주요 기능 ============ -->
    <section class="bb-section" :class="c === 'b' ? 'border-t l-line' : 'l-bg-alt'">
      <div class="bb-container">
        <LabHead :c="c" :title="['주요 기능']" eyebrow="03 · 기능과 사양" index="03" layout="stack" />
        <div class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" :class="c === 'b' && 'gap-0 border-l border-t l-line sm:gap-0'">
          <article v-for="(ft, i) in p.features" :key="ft.title" class="flex flex-col" :class="c === 'b' ? 'border-b border-r p-6 l-line' : 'l-card overflow-hidden'">
            <div v-if="ft.visual && ft.screen" :class="c === 'b' && 'mb-6 border l-line'"><LabFeatureScreen :kind="ft.screen" /></div>
            <div :class="c !== 'b' && 'p-6'">
              <p v-if="c === 'b'" class="l-num text-[12px] font-semibold l-ink-3">{{ String(i + 1).padStart(2, '0') }}</p>
              <h3 class="text-[18px] font-bold tracking-[-0.02em] l-ink" :class="c === 'b' && 'mt-2'">{{ ft.title }}</h3>
              <p v-if="ft.desc" class="mt-2 text-[15px] leading-[1.65] l-ink-2">{{ ft.desc.replace(' TBD', '') }} <span v-if="ft.desc.includes(TBD)" class="l-tbd">미확정</span></p>
            </div>
          </article>
        </div>
        <!-- 사양 표 -->
        <div class="mt-14">
          <h3 class="l-h3">사양</h3>
          <dl class="mt-5" :class="c === 'c' ? 'l-card !rounded-[var(--l-r-md)] px-6' : 'border-t-2 border-[var(--l-ink)]'">
            <div v-for="([k, v], i) in p.specs" :key="k" class="grid gap-1 py-4 md:grid-cols-[220px_1fr] md:gap-8" :class="i > 0 && 'border-t l-line'">
              <dt class="text-[15px] font-bold l-ink">{{ k }}</dt>
              <dd class="text-[15px] leading-[1.7] l-ink-2">
                <span v-if="v === TBD" class="l-tbd">미확정</span>
                <template v-else-if="v.includes('단가는 파트너 등록 후 확인 →')">{{ v.replace('단가는 파트너 등록 후 확인 →', '') }}<a href="#" class="l-link">단가는 파트너 등록 후 확인 →</a></template>
                <template v-else>{{ v }}</template>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <!-- 1-1: 보안 → 04 / 그 외: 04 → 보안 -->
    <div class="flex flex-col">
      <!-- ============ 보안 ============ -->
      <section id="p-security" class="bb-section scroll-mt-20" :class="[securityFirst ? 'order-1' : 'order-2', c === 'b' && 'border-t l-line']">
        <div class="bb-container">
          <LabHead :c="c" :title="['보안']" :eyebrow="securityFirst ? '03-2 · 전 상품 공통' : '04-2 · 공통 컴포넌트 (조회형)'" lead="맡긴 인증정보와 데이터를 어떻게 다루는지 밝힙니다." :index="securityFirst ? '03-2' : '04-2'" />
          <div class="mt-12 grid gap-4 sm:grid-cols-2" :class="[p.security.length > 4 ? 'lg:grid-cols-3' : 'lg:grid-cols-4']">
            <div v-for="s in p.security" :key="s.title" class="p-6" :class="[s.tbd ? 'rounded-[var(--l-r-lg)] border border-dashed l-line-strong' : (c === 'b' ? 'border l-line-strong' : 'l-card')]">
              <UIcon name="i-tabler-shield-lock" class="size-6" :class="s.tbd ? 'l-ink-3' : 'l-accent'" />
              <p class="mt-5 text-[17px] font-bold l-ink">{{ s.title }}</p>
              <p class="mt-1.5 text-[14px] leading-[1.65] l-ink-2">{{ s.desc }}</p>
              <span v-if="s.tbd" class="l-tbd mt-4">미확정 · 개발팀 확인</span>
            </div>
          </div>
          <a href="#" class="l-link mt-8 inline-block text-[14px]">API 개발 문서 › 인증·보안 자세히 보기 →</a>
        </div>
      </section>

      <!-- ============ 04 시작 절차 · 코드 ============ -->
      <section id="p-code" class="bb-section scroll-mt-20" :class="[securityFirst ? 'order-2' : 'order-1', dark ? 'l-on-dark l-grain relative bg-[var(--l-hero)] text-white' : c === 'b' ? 'border-t l-line' : 'l-bg-alt']">
        <div class="bb-container relative">
          <LabHead :c="c" :title="[p.stepsTitle]" eyebrow="04 · 시작 절차 · 코드" index="04" layout="stack" :on-dark="dark" />
          <ol class="mt-12 grid gap-4" :class="[p.steps.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3', c === 'b' && 'gap-0 border-t l-line-strong sm:gap-0 md:gap-0']">
            <li v-for="(s, i) in p.steps" :key="s.title" :class="[dark ? 'rounded-[var(--l-r-lg)] border border-white/[.12] bg-white/[.04] p-6' : c === 'b' ? 'border-b py-6 pr-6 l-line md:border-b-0' : 'l-card p-6']">
              <span class="l-num text-[13px] font-extrabold" :class="dark ? 'text-[#93b4ff]' : 'l-accent'">STEP {{ i + 1 }}</span>
              <p class="mt-3 text-[17px] font-bold tracking-[-0.02em]" :class="dark ? 'text-white' : 'l-ink'">{{ s.title }}</p>
              <p v-if="s.desc" class="mt-1.5 text-[14px] leading-[1.65]" :class="dark ? 'text-white/60' : 'l-ink-2'">{{ s.desc }}</p>
            </li>
          </ol>
          <div class="mt-10">
            <LabCode :c="c" :caption="p.no === '1-1' ? capIssue : capBase" />
          </div>
          <div v-if="p.stuck" class="mt-6 grid gap-4 md:grid-cols-3">
            <a v-for="s in p.stuck" :key="s.label" href="#" class="group p-5 transition" :class="dark ? 'rounded-[var(--l-r-lg)] border border-white/[.12] bg-white/[.04] hover:bg-white/[.08]' : c === 'b' ? 'border l-line-strong hover:bg-[var(--l-bg-alt)]' : 'l-card'">
              <span class="text-[12px] font-bold" :class="dark ? 'text-white/45' : 'l-ink-3'">{{ s.label }}</span>
              <span class="mt-1 block text-[15px] font-bold" :class="dark ? 'text-white' : 'l-ink'">{{ s.link }}</span>
            </a>
          </div>
          <p v-if="p.stuckNote" class="mt-4 text-[12px]" :class="dark ? 'text-white/45' : 'l-ink-3'">{{ p.stuckNote }}</p>
        </div>
      </section>
    </div>

    <!-- ============ 05 함께 쓰는 API ============ -->
    <section class="bb-section" :class="c === 'b' ? 'border-t l-line' : ''">
      <div class="bb-container">
        <LabHead :c="c" :title="['함께 쓰면 좋은 API']" eyebrow="05 · 함께 쓰는 API" index="05" layout="stack" />
        <div class="mt-10 grid gap-4 md:grid-cols-3" :class="c === 'b' && 'gap-0 border-t l-line-strong md:gap-0'">
          <NuxtLink
            v-for="r in p.related" :key="r.name" :to="(r.to in products) ? `/lab/${c}/api/${r.to}` : '#'"
            class="group flex items-center gap-4 p-5 transition" :class="c === 'b' ? 'border-b py-6 l-line hover:bg-[var(--l-bg-alt)] md:border-b-0 md:border-r md:last:border-r-0' : 'l-card hover:border-[var(--l-accent)]'"
          >
            <span class="grid size-12 shrink-0 place-items-center" :class="c === 'b' ? 'l-accent' : 'rounded-[var(--l-r-md)] bg-[var(--l-accent-soft)] l-accent'"><UIcon :name="relIcon(r.to)" class="size-6" /></span>
            <span class="flex-1"><span class="block text-[17px] font-bold tracking-[-0.02em] l-ink">{{ r.name }}</span><span class="mt-0.5 block text-[14px] l-ink-3">{{ r.desc }}</span></span>
            <UIcon name="i-tabler-arrow-right" class="size-5 l-ink-3 transition group-hover:translate-x-0.5 group-hover:text-[var(--l-accent)]" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- ============ 06 FAQ ============ -->
    <section class="bb-section" :class="c === 'b' ? 'border-t l-line' : 'l-bg-alt'">
      <div class="bb-container grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-4"><LabHead :c="c" :title="['자주 묻는 질문']" eyebrow="06 · FAQ" index="06" layout="stack" /></div>
        <div class="lg:col-span-8"><LabFaq :c="c" :items="p.faq" open /></div>
      </div>
    </section>

    <LabCta :c="c" :title="['바로빌 API', '지금 무료로 시작하세요']" sub="가입과 파트너 등록은 무료입니다" secondary="견적 문의 (등록 없이)" />
  </div>
</template>
