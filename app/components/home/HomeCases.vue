<script setup lang="ts">
import type { Concept } from '~/composables/useReview'
import content from '~/data/content/main.json'
defineProps<{ concept: Concept }>()

// 문구 원본: app/data/content/main.json (cases)
const c = content.cases
// [재동의 필요] 고객사 실명·로고·인용 — 게재 동의(PM-D-12) 및 도입 연도 확인 전
const feature = c.feature
const smalls = c.a.smalls
// B 탭: 인터뷰가 있는 탭(W컨셉)은 피처 인용을 그대로 사용
const tabs = c.b.tabs.map(t => ({
  ...t,
  quote: t.interview ? feature.quote : '',
  industry: t.interview ? feature.industry : '',
  since: t.interview ? feature.since : ''
}))
const active = ref(0)
</script>

<template>
  <section class="bb-section bg-default" aria-labelledby="m04-title">
    <div class="bb-container">
      <div class="text-center">
        <p class="text-eyebrow text-accent">{{ c.eyebrow }}</p>
        <h2 id="m04-title" class="mt-4 text-h2">{{ c.title[0] }}<br>{{ c.title[1] }}<ConfirmTag label="H2 문구 확인: 2026-11-20 이력의 사용자 문장과 그림이 다름 · 고객사 게재 동의·도입 연도 확인" /></h2>
      </div>

      <!-- ===== A: 피처 카드 + 인터뷰 카드 2 ===== -->
      <div v-if="concept === 'a'" class="mt-12 grid gap-6 md:mt-16 lg:grid-cols-12 lg:gap-8">
        <NuxtLink to="/support/customers" class="group relative flex flex-col overflow-hidden rounded-xl bg-ink-900 lg:col-span-7 lg:min-h-[448px]">
          <div class="relative aspect-[16/9] overflow-hidden sm:absolute sm:inset-0 sm:aspect-auto" aria-hidden="true">
            <div class="absolute inset-0 bg-[linear-gradient(135deg,#1b2333,#0b1424)] transition-transform duration-500 ease-out-soft group-hover:scale-[1.03]" />
            <span class="absolute left-1/2 top-[30%] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[28px] font-black tracking-[.2em] text-white/80 sm:text-[40px]">{{ feature.mark }}</span>
            <span class="absolute left-3 top-3 rounded-xs bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-white/60">고객 이미지 자리 · 실제 사진 수급 필요</span>
          </div>
          <div class="relative mt-auto bg-brand-surface p-6 sm:bg-transparent sm:bg-[linear-gradient(to_top,rgba(11,20,36,.95)_40%,transparent)] sm:p-10 sm:pt-24">
            <p class="text-title text-white md:text-h3 md:font-bold">{{ feature.quote }}</p>
            <p class="mt-4 text-small text-white/80"><b class="font-bold text-white">{{ feature.company }}</b> · {{ feature.industry }}</p>
            <p class="mt-3 flex flex-wrap items-center gap-2 text-caption text-white/60">
              <span class="rounded-xs border border-white/25 px-2 py-0.5 font-semibold">{{ feature.tags[0] }}</span><span class="rounded-xs border border-white/25 px-2 py-0.5 font-semibold">{{ feature.tags[1] }}</span><span>{{ c.sinceLabel }} {{ feature.since }}</span>
            </p>
          </div>
        </NuxtLink>
        <div class="grid gap-6 lg:col-span-5 lg:gap-8">
          <NuxtLink v-for="s in smalls" :key="s.company" to="/support/customers" class="flex flex-col rounded-xl border border-default p-6 transition-[border-color,box-shadow] duration-200 hover:border-accented hover:shadow-[0_4px_16px_rgba(10,15,24,.06)] lg:p-8">
            <p class="text-body font-semibold text-highlighted">{{ s.quote }}</p>
            <p class="mt-auto pt-6 text-small"><b class="text-highlighted">{{ s.company }}</b> <span class="text-muted">· {{ s.industry }}</span></p>
            <p class="mt-1 text-caption text-muted">{{ c.sinceLabel }} {{ s.since }}<ConfirmTag label="도입 연도 미확정 · 게재 동의 확인" /></p>
          </NuxtLink>
        </div>
      </div>

      <!-- ===== B: 큰 인용 + 로고 탭 ===== -->
      <div v-else class="mt-12 md:mt-16">
        <div class="mx-auto grid min-h-[260px] max-w-[800px] content-center text-center" role="tabpanel" :aria-label="tabs[active]!.name">
          <span class="mx-auto grid size-12 place-items-center rounded-full bg-elevated text-caption font-black text-default">{{ tabs[active]!.short.slice(0, 2) }}</span>
          <template v-if="tabs[active]!.quote">
            <p class="mt-6 text-title md:text-h3 md:font-bold">{{ tabs[active]!.quote }}</p>
            <p class="mt-6 text-small"><b>{{ tabs[active]!.name }}</b> <span class="text-muted">· {{ tabs[active]!.industry }}</span></p>
            <p class="mt-1 text-caption text-muted">{{ c.sinceLabel }} {{ tabs[active]!.since }}</p>
          </template>
          <p v-else class="mt-6 text-body text-muted">{{ c.b.pending }}<ConfirmTag label="카카오·다이소·국가철도공단 인터뷰 인용 없음 · 탭 내용과 로고 사용 동의 확인" /></p>
          <div class="mt-6 h-6">
            <ULink v-if="tabs[active]!.interview" to="/support/customers" class="group inline-flex items-center gap-1 text-small font-bold text-accent">{{ c.b.interviewLink }} <UIcon name="i-tabler-arrow-right" class="size-4 transition-transform group-hover:translate-x-1" /></ULink>
          </div>
        </div>
        <div class="mt-10 grid grid-cols-2 border-t border-default md:grid-cols-4" role="tablist" :aria-label="c.b.tablistLabel">
          <button v-for="(t, i) in tabs" :key="t.name" type="button" role="tab" :aria-selected="active === i" class="-mt-px grid h-20 place-items-center border-t-2 text-[17px] font-extrabold transition-colors md:h-24" :class="active === i ? 'border-inverted text-highlighted' : 'border-transparent text-dimmed hover:text-muted'" @click="active = i">{{ t.short }}</button>
        </div>
      </div>

      <div class="mt-10 text-center">
        <ULink to="/support/customers" class="group inline-flex items-center gap-1 text-body font-bold text-default hover:text-accent">{{ c.moreLink }} <UIcon name="i-tabler-arrow-right" class="size-4 transition-transform group-hover:translate-x-1" /></ULink>
      </div>
    </div>
  </section>
</template>
