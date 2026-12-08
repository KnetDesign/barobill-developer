<script setup lang="ts">
/** T2 · 도식형 페이지 템플릿 — solutions.ts 한 항목 = 한 페이지(상황별 솔루션 · 재판매 · 문서 기본구조 · 요금 · 구축형). */
import { solutions, type Block } from '~/data/lab/solutions'
import { isConcept, type LabConcept } from '~/data/lab/concepts'

definePageMeta({ layout: 'lab', colorMode: 'light', validate: route => isConcept(route.params.c) && typeof route.params.slug === 'string' && route.params.slug in solutions })
const route = useRoute()
const c = computed(() => route.params.c as LabConcept)
const p = computed(() => solutions[route.params.slug as string]!)
useHead({ title: () => `[시안 ${c.value.toUpperCase()}] ${p.value.name} | 바로빌 개발자센터` })

const pending = (v: string) => /^(미확정|확인 필요)/.test(v)
const isTbd = (v: string) => v.startsWith('TBD')
const cols = (b: Extract<Block, { t: 'cards' }>) => ({ 2: 'md:grid-cols-2', 3: 'md:grid-cols-3', 4: 'md:grid-cols-2 lg:grid-cols-4' })[b.cols ?? 3]
const faqItems = (items: [string, string][]): [string, string][] => items.map(([q, a]) => [q, isTbd(a) ? (a === 'TBD' ? 'TBD' : 'TBD · ' + a.replace(/^TBD\s*·\s*/, '')) : a])
const pad = (n: number) => String(n).padStart(2, '0')
const flowIcon = (api: string) => api.includes('계좌') ? 'i-tabler-building-bank' : api.includes('카드') ? 'i-tabler-credit-card' : 'i-tabler-building-community'
</script>

<template>
  <div :key="p.slug" :class="p.docs && 'bb-container lg:grid lg:grid-cols-[232px_1fr] lg:gap-14'">
    <!-- 문서 LNB -->
    <aside v-if="p.docsNav" class="hidden border-r l-line py-12 pr-6 lg:block" aria-label="가이드 목차">
      <div v-for="g in p.docsNav.lnb" :key="g.group" class="mb-7">
        <p class="text-[13px] font-bold l-ink-3">{{ g.group }}</p>
        <ul class="mt-2 space-y-0.5">
          <li v-for="it in g.items" :key="it">
            <NuxtLink to="#" class="block rounded-[8px] px-3 py-2 text-[14px]" :class="it === p.docsNav.active ? 'bg-[var(--l-accent-soft)] font-bold l-accent' : 'l-ink-2 hover:bg-[var(--l-bg-alt)]'" :aria-current="it === p.docsNav.active ? 'page' : undefined">{{ it }}</NuxtLink>
          </li>
        </ul>
      </div>
    </aside>

    <div :class="p.docs && 'min-w-0 max-w-[960px] py-12'">
      <!-- ============ HERO ============ -->
      <section aria-labelledby="s-title" class="relative isolate overflow-hidden" :class="!p.docs && 'border-b l-line'">
        <div v-if="!p.docs" class="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,#f5f8ff_0%,var(--l-bg)_100%)]" aria-hidden="true">
          <div class="absolute -right-[8%] -top-[30%] h-[640px] w-[640px] rounded-full bg-[radial-gradient(closest-side,rgba(114,193,246,.35),transparent)]" />
        </div>
        <div :class="!p.docs && 'bb-container pb-16 pt-10 lg:pb-20 lg:pt-12'">
          <nav class="text-[13px] l-ink-3" aria-label="현재 위치">{{ p.hero.crumb }}</nav>
          <div class="mt-10 grid items-center gap-12" :class="p.hero.diagram && 'lg:grid-cols-12 lg:gap-10'">
            <div :class="p.hero.diagram && 'lg:col-span-6'">
              <p class="l-eyebrow">{{ p.hero.eyebrow }}</p>
              <h1 id="s-title" class="mt-5 text-[32px] font-bold leading-[1.25] tracking-[-0.03em] l-ink md:text-[42px]" :class="p.docs && 'md:text-[38px]'">
                <template v-for="(t, i) in p.hero.h1" :key="i">{{ t }}<br v-if="i < p.hero.h1.length - 1" class="max-md:hidden"><span v-if="i < p.hero.h1.length - 1" class="md:hidden">{{ ' ' }}</span></template>
              </h1>
              <p class="mt-6 max-w-[620px] text-[17px] leading-[1.7] l-ink-2">{{ p.hero.lead }}</p>
              <ul v-if="p.hero.chips" class="mt-6 flex flex-wrap gap-2">
                <li v-for="ch in p.hero.chips" :key="ch" class="g-pill !h-9 !px-4 !text-[14px]">{{ ch }}</li>
              </ul>
              <div v-if="p.hero.actions" class="mt-7 flex flex-wrap gap-2">
                <NuxtLink v-for="a in p.hero.actions" :key="a" to="#" class="rounded-[8px] border l-line px-3 py-2 text-[13px] font-semibold l-ink-2 hover:border-[var(--l-line-strong)]">{{ a }}</NuxtLink>
              </div>
              <div v-if="p.hero.ctas[0]" class="mt-9 flex flex-wrap items-center gap-3">
                <NuxtLink to="#" class="l-btn l-btn-primary">{{ p.hero.ctas[0] }}</NuxtLink>
                <NuxtLink v-if="p.hero.ctas[1]" to="#" class="l-btn l-btn-ghost">{{ p.hero.ctas[1] }}</NuxtLink>
              </div>
            </div>
            <div v-if="p.hero.diagram" class="lg:col-span-6">
              <LabDiagram :kind="p.hero.diagram" />
            </div>
          </div>
          <ul v-if="p.hero.facts || p.hero.logosTbd" class="mt-14 grid gap-px overflow-hidden rounded-[var(--l-r-md)] bg-[var(--l-line)] sm:grid-cols-3">
            <li v-for="f in p.hero.facts" :key="f" class="flex items-center gap-3 bg-[var(--l-bg)] px-5 py-4 text-[14px] font-semibold l-ink-2">
              <UIcon name="i-tabler-circle-check" class="size-4 shrink-0 l-accent" />{{ f }}
            </li>
            <li v-if="p.hero.logosTbd" class="col-span-full grid place-items-center bg-[var(--l-bg)] px-5 py-4"><span class="l-tbd">고객사 로고 자리 · 공개 동의 후</span></li>
          </ul>
        </div>
      </section>

      <!-- ============ BLOCKS ============ -->
      <section v-for="(b, bi) in p.blocks" :key="bi" :class="p.docs ? 'pt-16' : ['bb-section', bi % 2 === 1 && 'l-bg-alt']" :aria-label="b.title">
        <div :class="!p.docs && 'bb-container'">
          <div v-reveal :class="['max-w-[760px]', b.t === 'faq' && !p.docs && 'mx-auto text-center']">
            <p v-if="'eyebrow' in b && b.eyebrow && !p.docs" class="l-eyebrow">{{ b.eyebrow }}</p>
            <h2 :class="p.docs ? 'text-[24px] font-bold tracking-[-0.02em] l-ink' : 'l-h2 mt-4'">{{ b.title }}</h2>
            <p v-if="'lead' in b && b.lead" class="l-body mt-4">{{ b.lead }}</p>
          </div>

          <!-- 상황 인용 -->
          <ul v-if="b.t === 'quotes'" class="mt-10 grid gap-4 md:grid-cols-2">
            <li v-for="(q, i) in b.items" :key="q" v-reveal class="l-card flex gap-4 p-6" :style="{ '--rd': `${i * 60}ms` }">
              <UIcon name="i-tabler-quote" class="mt-0.5 size-5 shrink-0 l-accent" />
              <p class="text-[16px] leading-[1.65] l-ink">{{ q }}</p>
            </li>
          </ul>

          <!-- 카드 -->
          <template v-else-if="b.t === 'cards'">
            <div :class="b.diagram ? 'mt-10 grid gap-8 lg:grid-cols-12 lg:items-start' : ''">
              <ul class="grid gap-4" :class="[b.diagram ? 'lg:col-span-5' : ['mt-10', cols(b)]]">
                <li v-for="(it, i) in b.items" :key="it.title" v-reveal class="l-card flex flex-col p-6 sm:p-7" :style="{ '--rd': `${i * 60}ms` }">
                  <span v-if="it.tag" class="mb-3 inline-flex w-fit rounded-full bg-[var(--l-accent-soft)] px-2.5 py-1 text-[12px] font-bold l-accent">{{ it.tag }}</span>
                  <p class="text-[18px] font-bold leading-[1.45] tracking-[-0.02em] l-ink">{{ it.title }}</p>
                  <p v-if="it.desc" class="mt-2 text-[15px] leading-[1.65] l-ink-2">{{ it.desc }}</p>
                  <ul v-if="it.chips" class="mt-4 flex flex-wrap gap-1.5">
                    <li v-for="ch in it.chips" :key="ch" class="rounded-[8px] bg-[var(--l-bg-alt)] px-2.5 py-1 text-[13px] font-semibold l-ink-2">{{ ch }}</li>
                  </ul>
                  <ul v-if="it.list" class="mt-4 space-y-2">
                    <li v-for="x in it.list" :key="x" class="flex items-center gap-2 text-[15px] font-semibold l-ink-2"><UIcon name="i-tabler-arrow-right" class="size-4 l-accent" />{{ x }}</li>
                  </ul>
                  <NuxtLink v-if="it.link" to="#" class="l-link mt-auto pt-5 text-[14px]">{{ it.link }}</NuxtLink>
                </li>
              </ul>
              <div v-if="b.diagram" class="lg:col-span-7"><LabDiagram :kind="b.diagram" /></div>
            </div>
            <p v-if="b.note || b.noteLink" class="mt-6 text-[15px] l-ink-3">{{ b.note }} <NuxtLink v-if="b.noteLink" to="#" class="l-link ml-1">{{ b.noteLink }}</NuxtLink></p>
          </template>

          <!-- 업무 흐름 -->
          <div v-else-if="b.t === 'flow'" class="mt-10 grid gap-6 lg:grid-cols-[1fr_auto_280px] lg:items-center">
            <ol class="space-y-3">
              <li v-for="(f, i) in b.items" :key="f.api" v-reveal class="l-card grid gap-3 p-5 sm:grid-cols-[180px_auto_1fr] sm:items-center" :style="{ '--rd': `${i * 80}ms` }">
                <span class="text-[14px] font-semibold l-ink-3">{{ f.from }}</span>
                <UIcon name="i-tabler-arrow-right" class="size-4 l-accent max-sm:rotate-90" aria-hidden="true" />
                <span>
                  <span class="flex items-center gap-2 text-[16px] font-bold l-ink"><span class="g-icon !size-7 !rounded-[7px]"><UIcon :name="flowIcon(f.api)" class="size-4" /></span>{{ f.api }}</span>
                  <span class="mt-1 block text-[14px] leading-[1.6] l-ink-2">{{ f.desc }}</span>
                </span>
              </li>
            </ol>
            <span class="d-arrow d-arrow-col mx-auto hidden w-14 lg:block" aria-hidden="true" />
            <div v-reveal class="g-panel g-tone-deep p-6 text-white" style="--rd: 240ms">
              <p class="text-[13px] font-semibold text-white/80">→</p>
              <p class="mt-1 text-[22px] font-bold tracking-[-0.02em]">{{ b.target }}</p>
              <ul class="mt-5 grid gap-2">
                <li v-for="ch in b.targetChips" :key="ch" class="rounded-[10px] bg-white/14 px-3 py-2.5 text-[14px] font-semibold backdrop-blur">{{ ch }}</li>
              </ul>
            </div>
          </div>

          <!-- 표 -->
          <template v-else-if="b.t === 'table'">
            <div class="mt-10 overflow-x-auto rounded-[var(--l-r-md)] border l-line bg-[var(--l-bg)]">
              <table class="w-full min-w-[640px] border-collapse text-left text-[15px]">
                <caption class="sr-only">{{ b.title }}</caption>
                <thead class="bg-[var(--l-bg-alt)]">
                  <tr>
                    <th v-for="(h, hi) in b.head" :key="h" scope="col" class="border-b l-line px-5 py-3.5 text-[13px] font-bold l-ink-2" :class="hi === 0 && 'w-[22%]'">
                      {{ h }}<span v-if="b.headNote && hi === b.head.length - 1" class="mt-0.5 block text-[12px] font-semibold l-accent">{{ b.headNote }}</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(r, ri) in b.rows" :key="ri" class="border-b l-line last:border-b-0">
                    <component :is="ci === 0 ? 'th' : 'td'" v-for="(cell, ci) in r" :key="ci" :scope="ci === 0 ? 'row' : undefined" class="px-5 py-4 align-top leading-[1.6]" :class="ci === 0 ? 'font-bold l-ink' : 'l-ink-2'">
                      <span v-if="pending(cell)" class="l-tbd">{{ cell.split(' · ')[0] }}</span><template v-if="pending(cell) && cell.includes(' · ')"> <span class="text-[14px] l-ink-3">{{ cell.split(' · ').slice(1).join(' · ') }}</span></template>
                      <template v-else-if="!pending(cell)">{{ cell }}</template>
                    </component>
                    <td v-if="b.headNote && r.length < b.head.length" class="px-5 py-4 align-top"><span class="inline-flex h-6 w-16 rounded-[6px] border border-dashed border-[var(--l-line-strong)]" aria-label="단가 비공개 · 콘솔에서 확인" /></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <ul v-if="b.notes" class="mt-5 grid gap-2 md:grid-cols-3">
              <li v-for="n in b.notes" :key="n" class="flex gap-2 text-[14px] leading-[1.6] l-ink-2"><UIcon name="i-tabler-info-circle" class="mt-0.5 size-4 shrink-0 l-accent" />{{ n }}</li>
            </ul>
            <div v-if="b.links" class="mt-6 flex flex-wrap gap-x-6 gap-y-2"><NuxtLink v-for="l in b.links" :key="l" to="#" class="l-link text-[15px]">{{ l }}</NuxtLink></div>
          </template>

          <!-- 구조 도식 + 설명 -->
          <div v-else-if="b.t === 'diagram'" class="mt-10 grid gap-8" :class="(b.qa || b.billing) && 'lg:grid-cols-12 lg:items-start'">
            <div :class="(b.qa || b.billing) && 'lg:col-span-7'"><LabDiagram :kind="b.kind" /></div>
            <div v-if="b.qa" class="space-y-3 lg:col-span-5">
              <div v-for="([q, a], i) in b.qa" :key="q" v-reveal class="l-card p-5" :style="{ '--rd': `${i * 80}ms` }">
                <p class="text-[16px] font-bold l-ink">{{ q }}</p>
                <p class="mt-1.5 text-[15px] leading-[1.6] l-ink-2">{{ a }}</p>
              </div>
            </div>
            <div v-if="b.billing" v-reveal class="lg:col-span-5">
              <p class="text-[13px] font-bold l-accent">과금</p>
              <p class="mt-2 text-[16px] font-semibold leading-[1.6] l-ink">{{ b.billing }}</p>
              <ul class="mt-4 space-y-2">
                <li v-for="x in b.bullets" :key="x" class="flex gap-2 text-[15px] l-ink-2"><UIcon name="i-tabler-check" class="mt-1 size-4 shrink-0 l-accent" />{{ x }}</li>
              </ul>
              <div v-if="b.example" class="g-panel g-tone-mist mt-6 p-5">
                <p class="text-[15px] font-bold text-[#0b1f5c]">{{ b.example[0] }}</p>
                <p class="mt-2 text-[14px] leading-[1.65] text-[#26386e]">{{ b.example[1] }}</p>
              </div>
              <div class="mt-6 flex flex-col gap-2"><NuxtLink v-for="l in b.links" :key="l" to="#" class="l-link text-[15px]">{{ l }}</NuxtLink></div>
            </div>
            <ul v-if="b.dots" class="flex flex-wrap gap-x-6 gap-y-2 text-[14px] l-ink-2">
              <li v-for="d in b.dots" :key="d" class="flex items-center gap-2"><span class="size-1.5 rounded-full bg-[var(--l-accent)]" />
                <template v-if="d.endsWith('미확정')">{{ d.replace(' 미확정', '') }} <span class="l-tbd">미확정</span></template><template v-else>{{ d }}</template>
              </li>
            </ul>
          </div>

          <!-- 두 방식 -->
          <template v-else-if="b.t === 'pair'">
            <div class="mt-10 grid gap-6 lg:grid-cols-2">
              <article v-for="(it, i) in b.items" :key="it.tag" v-reveal class="l-card overflow-hidden" :style="{ '--rd': `${i * 80}ms` }">
                <div class="p-4 pb-0"><LabDiagram :kind="it.kind" /></div>
                <div class="p-6 sm:p-7">
                  <span class="inline-flex rounded-full bg-[var(--l-accent-soft)] px-2.5 py-1 text-[12px] font-bold l-accent">{{ it.tag }}</span>
                  <h3 class="mt-3 text-[20px] font-bold tracking-[-0.02em] l-ink">{{ it.title }}</h3>
                  <p class="mt-2 text-[15px] leading-[1.65] l-ink-2">{{ it.desc }}</p>
                </div>
              </article>
            </div>
            <NuxtLink v-if="b.link" to="#" class="l-link mt-6 inline-block text-[15px]">{{ b.link }}</NuxtLink>
          </template>

          <!-- 단계 -->
          <template v-else-if="b.t === 'steps'">
            <ol class="mt-10 grid gap-4 md:grid-cols-3">
              <li v-for="(s, i) in b.items" :key="s.title" v-reveal class="relative l-card p-6 sm:p-7" :style="{ '--rd': `${i * 80}ms` }">
                <span class="l-num grid size-9 place-items-center rounded-full text-[14px] font-bold text-white" style="background: var(--g-hi)">{{ i + 1 }}</span>
                <p class="mt-5 text-[18px] font-bold tracking-[-0.02em] l-ink">{{ s.title }}</p>
                <p class="mt-2 text-[15px] leading-[1.65] l-ink-2">{{ s.desc }}</p>
                <UIcon v-if="i < b.items.length - 1" name="i-tabler-chevron-right" class="absolute -right-3.5 top-1/2 z-10 hidden size-7 -translate-y-1/2 rounded-full border l-line bg-[var(--l-bg)] p-1 l-accent md:block" aria-hidden="true" />
              </li>
            </ol>
            <p v-if="b.note" class="mt-6 text-[14px] l-ink-3">{{ b.note }}</p>
          </template>

          <!-- 비용 방식 -->
          <template v-else-if="b.t === 'options'">
            <div class="mt-10 grid gap-6 md:grid-cols-2">
              <article v-for="(o, i) in b.items" :key="o.name" v-reveal class="g-panel p-7 sm:p-8" :class="i === 0 ? 'g-tone-sky' : 'g-tone-mist'" :style="{ '--rd': `${i * 80}ms` }">
                <h3 class="text-[24px] font-bold tracking-[-0.02em] text-[#0b1020]">{{ o.name }}</h3>
                <p class="mt-1 text-[15px] text-[#26386e]">{{ o.sub }}</p>
                <p class="mt-5 rounded-[12px] bg-white/70 px-4 py-3 text-[14px] text-[#0b1f5c] backdrop-blur"><b>이럴 때 고르세요</b> · {{ o.when }}</p>
                <dl class="mt-5 divide-y divide-[rgba(11,31,92,.12)] rounded-[14px] bg-white px-5">
                  <div v-for="[k, v] in o.rows" :key="k" class="grid grid-cols-[88px_1fr] gap-3 py-3.5 text-[15px]">
                    <dt class="font-semibold text-[#475467]">{{ k }}</dt><dd class="font-semibold text-[#101828]">{{ v }}</dd>
                  </div>
                </dl>
              </article>
            </div>
            <p v-if="b.note" class="mt-6 text-[15px] l-ink-3">{{ b.note }} <NuxtLink v-if="b.noteLink" to="#" class="l-link ml-1">{{ b.noteLink }}</NuxtLink></p>
          </template>

          <!-- 고객사 -->
          <div v-else-if="b.t === 'cases'" class="mt-10 grid gap-4 md:grid-cols-2">
            <figure v-for="(q, i) in b.items" :key="q.quote" v-reveal class="l-card flex flex-col p-7" :style="{ '--rd': `${i * 80}ms` }">
              <blockquote class="text-[18px] font-semibold leading-[1.6] tracking-[-0.01em] l-ink">「{{ q.quote }}」</blockquote>
              <figcaption class="mt-auto flex items-center justify-between pt-6">
                <span class="l-tbd">{{ b.tbd }}</span>
                <span class="rounded-full bg-[var(--l-bg-alt)] px-2.5 py-1 text-[12px] font-bold l-ink-2">{{ q.tag }}</span>
              </figcaption>
            </figure>
            <div v-if="!b.items.length" class="col-span-full grid gap-4 md:grid-cols-3">
              <div v-for="k in 3" :key="k" class="grid h-40 place-items-center rounded-[var(--l-r-lg)] border border-dashed border-[var(--l-line-strong)]"><span class="l-tbd">{{ b.tbd }}</span></div>
            </div>
          </div>

          <!-- FAQ -->
          <div v-else-if="b.t === 'faq'" class="mt-10" :class="!p.docs && 'mx-auto max-w-[880px]'">
            <LabFaq :c="c" :items="faqItems(b.items)" />
          </div>
        </div>
      </section>

      <!-- 문서 하단 내비 -->
      <template v-if="p.docsNav">
        <nav class="mt-16 grid grid-cols-2 gap-4 border-t l-line pt-8" aria-label="이전·다음 문서">
          <span class="text-[15px] l-ink-3">{{ p.docsNav.prev }}</span>
          <NuxtLink to="#" class="l-link text-right text-[15px]">{{ p.docsNav.next }}</NuxtLink>
        </nav>
        <div class="g-panel g-tone-deep mt-10 flex flex-col items-start justify-between gap-4 p-7 text-white sm:flex-row sm:items-center">
          <p class="text-[18px] font-bold">{{ p.docsNav.banner[0] }}</p>
          <NuxtLink to="#" class="l-btn bg-white !text-[#1d4fd8] hover:bg-white/90">{{ p.docsNav.banner[1] }}</NuxtLink>
        </div>
      </template>
    </div>

    <!-- ============ CTA ============ -->
    <section v-if="!p.docs" class="bb-section">
      <div class="bb-container">
        <div class="g-panel g-tone-deep relative overflow-hidden px-7 py-14 text-center text-white sm:px-14 lg:py-20">
          <div class="pointer-events-none absolute left-1/2 top-full -z-0 h-[420px] w-[1100px] -translate-x-1/2 -translate-y-[45%] rounded-[50%] border-t-2 border-white/50 bg-[radial-gradient(closest-side,rgba(170,209,253,.45),transparent)] blur-[1px]" aria-hidden="true" />
          <div class="relative">
            <h2 class="mx-auto max-w-[760px] text-[28px] font-bold leading-[1.3] tracking-[-0.03em] md:text-[38px]">{{ p.cta.title ?? p.cta.sub }}</h2>
            <p v-if="p.cta.desc" class="mx-auto mt-4 max-w-[640px] text-[16px] leading-[1.7] text-white/85">{{ p.cta.desc }}</p>
            <div class="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <NuxtLink to="#" class="l-btn bg-white !text-[#1d4fd8] hover:bg-white/90 sm:min-w-44">{{ p.cta.primary }}</NuxtLink>
              <NuxtLink v-if="p.cta.secondary" to="#" class="l-btn border border-white/50 text-white hover:bg-white/10 sm:min-w-40">{{ p.cta.secondary }}</NuxtLink>
            </div>
            <p v-if="p.cta.sub && p.cta.title" class="mt-5 text-[14px] text-white/80">{{ p.cta.sub }}</p>
            <div v-if="p.cta.links" class="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2">
              <NuxtLink v-for="l in p.cta.links" :key="l" to="#" class="text-[15px] font-bold text-white underline-offset-4 hover:underline">{{ l }}</NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
