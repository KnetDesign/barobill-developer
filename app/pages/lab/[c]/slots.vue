<script setup lang="ts">
/**
 * 검토 전용 — 시안 v2 '제작 · 이미지 박스' 슬롯(상품 1-2~1-12 활용 사례)을 한 화면에서 비교한다.
 * 상품 상세 페이지가 생기면 같은 카드(slots.ts)가 그대로 들어간다. 운영 코드 아님.
 */
import { slots } from '~/data/lab/slots'
import { isConcept, type LabConcept } from '~/data/lab/concepts'

definePageMeta({ layout: 'lab', colorMode: 'light', validate: route => isConcept(route.params.c) })
const route = useRoute()
const c = computed(() => route.params.c as LabConcept)
useHead({ title: () => `[시안 ${c.value.toUpperCase()}] 활용 사례 슬롯 검토 · 바로빌 개발자센터` })
const list = Object.entries(slots)
/** 3장: 한 줄 3칸 · 4장: 2×2 · 5장: 3 + 2 */
const wideAt = (i: number, n: number) => n === 4 || (n === 5 && i >= 3)
const diagrams = [
  { k: 'erp', page: '솔루션 · 회계·경비 데이터 수집 (히어로)', id: '562:72', w: 'max-w-[584px]' },
  { k: 'partner', page: '솔루션 · 회계·경비 데이터 수집 (구조)', id: '562:253', w: 'max-w-[576px]' },
  { k: 'onprem', page: '구축형 · 전자세금계산서 구축형 (구성)', id: '596:228', w: 'max-w-[576px]' },
  { k: 'billing', page: '요금 · 결제 흐름', id: '574:266', w: 'max-w-[596px]' },
  { k: 'saas', page: 'SaaS·플랫폼 / 재판매 · 누가 가입하고 누가 내나요 (공통)', id: '566:126 · 569:96', w: 'lg:col-span-2' },
  { k: 'margin', page: '재판매 · 차액형', id: '569:112', w: 'max-w-[538px]' },
  { k: 'rate', page: '재판매 · 요율형', id: '569:128', w: 'max-w-[538px]' },
  { k: 'docsmap', page: '문서 · 시작하기 › 기본구조', id: '573:104', w: 'lg:col-span-2' }
] as const
const total = list.reduce((n, [, v]) => n + v.cards.length, 0)
</script>

<template>
  <div>
    <header class="border-b l-line">
      <div class="bb-container py-14 lg:py-20">
        <p class="l-eyebrow">검토 전용 · 시안 v2 슬롯</p>
        <h1 class="l-h2 mt-4">상품 1-2~1-12 활용 사례 그래픽</h1>
        <p class="l-lead mt-5 max-w-[720px]">시안 v2의 '제작 · 이미지 박스' {{ total }}칸을 8가지 장면 원형으로 그렸습니다. 카드 문구는 시안 v2 원문 그대로이고, 그래픽에는 고객명·금액 같은 구체 값을 넣지 않았습니다.</p>
        <ul class="mt-8 flex flex-wrap gap-2">
          <li><a href="#s-diagrams" class="inline-flex h-9 items-center rounded-full bg-[var(--l-accent-soft)] px-3.5 text-[14px] font-semibold l-accent">구조 도식 8종</a></li>
          <li v-for="[slug, v] in list" :key="slug"><a :href="`#s-${slug}`" class="inline-flex h-9 items-center rounded-full border px-3.5 text-[14px] font-semibold l-line-strong l-ink-2 hover:border-[var(--l-accent)] hover:text-[var(--l-accent)]">{{ v.no }} {{ v.name }}</a></li>
        </ul>
      </div>
    </header>

    <section v-for="([slug, v], si) in list" :id="`s-${slug}`" :key="slug" class="bb-section scroll-mt-20" :class="si % 2 === 1 && 'l-bg-alt'" :aria-labelledby="`h-${slug}`">
      <div class="bb-container">
        <p class="text-[13px] font-bold l-ink-3">{{ v.no }} · Figma {{ v.figma }} · 활용 유형</p>
        <h2 :id="`h-${slug}`" class="mt-2 text-[28px] font-bold tracking-[-0.03em] l-ink md:text-[32px]">{{ v.name }}</h2>
        <div class="mt-10 grid gap-5 md:grid-cols-6">
          <component
            :is="s.to ? 'a' : 'article'" v-for="(s, i) in v.cards" :key="s.title" v-reveal="(i % 3) * 90" :href="s.to ? '#' : undefined"
            class="group flex flex-col overflow-hidden p-3 transition"
            :class="[wideAt(i, v.cards.length) ? 'md:col-span-3' : 'md:col-span-2', c === 'b' ? 'border l-line-strong rounded-[var(--l-r-lg)] bg-[var(--l-bg)]' : 'l-card', s.to && 'hover:-translate-y-0.5 hover:border-[var(--l-accent)]']"
          >
            <LabScenarioScreen v-if="s.screen" :kind="s.screen" :module="s.module" :wide="wideAt(i, v.cards.length)" class="rounded-[calc(var(--l-r-lg)-6px)]" />
            <LabSlotScene v-else-if="s.scene" :scene="s.scene" :wide="wideAt(i, v.cards.length)" class="rounded-[calc(var(--l-r-lg)-6px)]" />
            <div class="px-3 pb-3 pt-5">
              <p class="flex items-center gap-1.5 text-[13px] font-bold l-accent"><UIcon v-if="s.to" name="i-tabler-arrow-up-right" class="size-4" />{{ s.label }}</p>
              <p class="mt-2 text-[19px] font-bold tracking-[-0.02em] l-ink">{{ s.title }}</p>
              <p class="mt-2 text-[15px] leading-[1.65] l-ink-2">{{ s.desc }}</p>
            </div>
          </component>
        </div>
      </div>
    </section>

    <section id="s-diagrams" class="bb-section scroll-mt-20 border-t l-line" aria-labelledby="h-diagrams">
      <div class="bb-container">
        <p class="text-[13px] font-bold l-ink-3">솔루션 · 재판매 · 문서 · 요금 · 구축형</p>
        <h2 id="h-diagrams" class="mt-2 text-[28px] font-bold tracking-[-0.03em] l-ink md:text-[32px]">구조 도식</h2>
        <p class="l-body mt-3 max-w-[720px]">시안 v2의 '제작 · 구조 도식 / 막대 도식 / 그림 한 장 / 구성도' 칸입니다. 원문 라벨만 썼고, 단가·요율 숫자는 넣지 않았습니다.</p>
        <div class="mt-10 grid gap-x-8 gap-y-12 lg:grid-cols-2">
          <div v-for="d in diagrams" :key="d.k" v-reveal :class="d.w.startsWith('lg') ? d.w : ''">
            <p class="mb-3 flex flex-wrap items-baseline gap-x-2 text-[14px] font-bold l-ink">{{ d.page }}<span class="text-[12px] font-semibold l-ink-3">Figma {{ d.id }}</span></p>
            <div :class="d.w.startsWith('max') ? d.w : ''"><LabDiagram :kind="d.k" /></div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
