<script setup lang="ts">
/** 컨셉 보드 — 레퍼런스 근거 · 측정 가능한 제작 기준 · 같은 그래픽 subject를 3개 레시피로 렌더링한 비교 */
import { concepts } from '~/data/lab/concepts'
import { pins } from '~/data/lab/pins'
import { products } from '~/data/lab/products'

definePageMeta({ layout: 'lab', colorMode: 'light' })
useHead({ title: '컨셉 보드 · 바로빌 개발자센터 Design Lab' })
const subject = products['tax-invoice']!.graphic
</script>

<template>
  <div class="bg-[#f4f5f8] text-[#0b1020] dark:bg-[#07090f] dark:text-white">
    <section class="bb-container pb-10 pt-16">
      <p class="font-mono text-[13px] font-semibold tracking-[.06em] text-[#3369e7]">DESIGN LAB · 2026-12-08 · 시안 비교용</p>
      <h1 class="mt-4 text-[40px] font-extrabold leading-[1.15] tracking-[-0.03em] md:text-[56px]">하나의 정보 구조,<br>세 가지 시각 언어</h1>
      <p class="mt-6 max-w-[760px] text-[17px] leading-[1.7] text-[#3a4256] dark:text-white/70">화면설계서의 정보 구조·카피·기능은 그대로 두고, 표면·재질·타이포·그래픽 레시피만 바꾼 세 가지 컨셉입니다. 근거는 Pinterest 보드에서 비로그인으로 볼 수 있었던 29개 핀(전체 525개)입니다. 나머지 핀은 아직 보지 못했습니다.</p>
      <div class="mt-8 flex flex-wrap gap-2">
        <span v-for="pg in [['메인', ''], ['1-1 전자세금계산서', '/api/tax-invoice'], ['1-4 카드 통합 조회', '/api/card']]" :key="pg[0]" class="text-[14px] font-semibold text-[#6a7287]">
          {{ pg[0] }}:
          <NuxtLink v-for="x in concepts" :key="x.id" :to="`/lab/${x.id}${pg[1]}`" class="ml-1 inline-grid size-7 place-items-center rounded-full bg-white text-[#0b1020] ring-1 ring-black/10 hover:bg-[#3369e7] hover:text-white dark:bg-white/10 dark:text-white">{{ x.code }}</NuxtLink>
        </span>
      </div>
    </section>

    <section v-for="x in concepts" :key="x.id" class="bb-container pb-10">
      <div class="lab overflow-hidden rounded-[24px] ring-1 ring-black/10 dark:ring-white/10" :data-c="x.id">
        <div class="grid lg:grid-cols-12">
          <div class="p-8 lg:col-span-5 lg:p-10">
            <p class="l-eyebrow">Concept {{ x.code }}</p>
            <h2 class="l-h2 mt-3">{{ x.name }}</h2>
            <p class="l-body mt-4">{{ x.oneLine }}</p>
            <dl class="mt-8 divide-y border-y l-line [&>*]:border-[var(--l-line)]">
              <div v-for="s in x.spec" :key="s.k" class="grid grid-cols-[88px_1fr] gap-4 py-3 text-[14px]">
                <dt class="font-bold l-ink">{{ s.k }}</dt><dd class="l-ink-2">{{ s.v }}</dd>
              </div>
            </dl>
            <div class="mt-6 space-y-2 text-[14px] leading-[1.6]">
              <p><b class="l-ink">그래픽</b> <span class="l-ink-2">{{ x.graphic }}</span></p>
              <p><b class="l-ink">모션</b> <span class="l-ink-2">{{ x.motion }}</span></p>
              <p><b class="l-ink">적합</b> <span class="l-ink-2">{{ x.fit }}</span></p>
              <p><b class="text-[#c2410c]">위험</b> <span class="l-ink-2">{{ x.risk }}</span></p>
            </div>
            <div class="mt-8 flex flex-wrap gap-2">
              <NuxtLink :to="`/lab/${x.id}`" class="l-btn l-btn-primary !h-11">메인 시안</NuxtLink>
              <NuxtLink :to="`/lab/${x.id}/api/tax-invoice`" class="l-btn l-btn-ghost !h-11">상품 상세 시안</NuxtLink>
            </div>
          </div>
          <div class="flex flex-col gap-6 border-t p-8 l-line lg:col-span-7 lg:border-l lg:border-t-0 lg:p-10">
            <!-- 같은 subject, 다른 레시피 -->
            <div class="relative overflow-hidden p-6" :class="x.id === 'a' ? 'l-grain rounded-[16px] bg-[var(--l-hero)]' : x.id === 'b' ? 'border l-line' : 'l-grain rounded-[24px] bg-[linear-gradient(160deg,var(--l-hero),var(--l-hero-2))]'">
              <p class="mb-4 text-[12px] font-semibold" :class="x.id === 'a' ? 'text-white/50' : 'l-ink-3'">상품 그래픽 · 전자세금계산서 (변동 요소만 데이터)</p>
              <LabFlowGraphic :c="x.id" :subject="subject" compact />
            </div>
            <div>
              <p class="text-[12px] font-semibold l-ink-3">레퍼런스 · {{ x.refs.take }}</p>
              <div class="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
                <a v-for="n in x.refs.pins" :key="n" :href="pins[n]" target="_blank" rel="noopener" class="block aspect-square overflow-hidden rounded-[8px] ring-1 ring-black/10">
                  <img :src="pins[n]" :alt="`Pinterest 핀 ${n}`" class="size-full object-cover" loading="lazy" referrerpolicy="no-referrer">
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="bb-container pb-28">
      <h2 class="text-[22px] font-extrabold tracking-[-0.02em]">공개 핀 전체 (29/525)</h2>
      <p class="mt-2 text-[14px] text-[#6a7287]">번호 = 컨셉 근거 표기 번호. 어느 핀의 어떤 점이 좋은지 알려 주시면 그 피드백을 기준 문서(VISUAL_DIRECTION)에 반영합니다.</p>
      <div class="mt-6 columns-2 gap-3 sm:columns-4 lg:columns-6">
        <figure v-for="(u, i) in pins" :key="u" class="mb-3 break-inside-avoid">
          <img :src="u" :alt="`핀 ${i}`" class="w-full rounded-[10px]" loading="lazy" referrerpolicy="no-referrer">
          <figcaption class="mt-1 font-mono text-[11px] text-[#6a7287]">#{{ i }}</figcaption>
        </figure>
      </div>
    </section>
  </div>
</template>
