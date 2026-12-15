<script setup lang="ts">
/** 04 고객 사례 — 시안 00 메인(328): 왼쪽 정렬 머리말 · 블루 피처 카드 1 + 인터뷰 카드 2 · 가운데 '레퍼런스 더보기' 버튼.
 * 카드 3장 모두 카드 전체 링크. hover: 피처 카드 배경 1.03배 확대(카드 밖 자름) · 작은 카드 테두리 한 단계 진하게 + 그림자 · 0.25초.
 * 로고는 고객사 게재 재동의 전이라 워드마크(PM-D-12). */
import { cases as s } from '~/data/home'
</script>

<template>
  <section class="bb-section bg-default" aria-labelledby="m04-title" data-section="cases">
    <div class="bb-container">
      <BbSectionHeader id="m04-title" scale="main" :eyebrow="s.eyebrow" :title="s.title" />
      <p class="mt-2"><ConfirmTag :label="s.review" /></p>
      <div class="mt-10 grid gap-6 lg:mt-[84px] lg:grid-cols-[696fr_488fr] lg:gap-8">
        <NuxtLink :to="s.link.to" class="group relative isolate flex min-h-[420px] flex-col overflow-hidden rounded-[20px] p-7 text-white sm:p-10 lg:min-h-[502px] lg:px-[50px] lg:pt-[110px] lg:pb-[58px]" data-component="BbCaseFeature">
          <span class="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#05306f_0%,#0e4fad_45%,#0f4fae_60%,#0a2f5e_100%)] transition-transform duration-250 ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100" aria-hidden="true" />
          <span class="block text-center text-[30px] font-extrabold tracking-[.22em] sm:text-[42px]" role="img" :aria-label="`${s.feature.company} 로고 자리`">{{ s.feature.mark }}</span>
          <p class="mt-auto pt-12 text-[18px]/[30px] font-bold tracking-[-0.01em] sm:text-[22px]/[38px]">{{ s.feature.quote }}</p>
          <div class="mt-8 flex flex-wrap items-center gap-5">
            <span class="grid h-[50px] place-items-center rounded-[10px] bg-white/10 px-5 text-[17px] font-extrabold tracking-[.18em]" aria-hidden="true">{{ s.feature.mark }}</span>
            <div>
              <p class="text-[14px]/[20px] text-white/80"><b class="font-bold text-white">{{ s.feature.company.split(' · ')[0] }}</b> · {{ s.feature.company.split(' · ').slice(1).join(' · ') }}</p>
              <p class="mt-2 flex flex-wrap items-center gap-2 text-[13px]/[20px] text-white/80">
                <span v-for="c in s.feature.chips" :key="c" class="rounded-[3px] px-2 py-0.5 ring-1 ring-white/30">{{ c }}</span>
                <span>{{ s.feature.since }}</span>
              </p>
            </div>
          </div>
        </NuxtLink>
        <div class="grid gap-6 lg:gap-8">
          <NuxtLink v-for="c in s.items" :key="c.company" :to="s.link.to" class="flex flex-col rounded-[20px] bg-muted p-6 ring ring-transparent transition-[box-shadow] duration-250 hover:shadow-[0_8px_24px_-12px_rgb(0_0_0/0.15)] hover:ring-accented sm:p-8" data-component="BbCaseCard">
            <p class="text-[15px]/[24px] font-semibold text-highlighted lg:mt-4 lg:text-[16px]/[24px]">{{ c.quote }}</p>
            <div class="mt-auto flex items-center gap-6 pt-8 lg:gap-2.5 lg:pt-6">
              <span class="flex h-[50px] w-[92px] shrink-0 items-center text-[13px] lg:w-[127px] font-extrabold tracking-tight text-toned" aria-hidden="true">{{ c.company.split(' · ')[0] }}</span>
              <p>
                <b class="block text-[14px]/[20px] font-bold text-highlighted">{{ c.company }}</b>
                <span class="block text-[12px]/[18px] text-muted">{{ c.since }}</span>
              </p>
            </div>
          </NuxtLink>
        </div>
      </div>
      <div class="mt-10 text-center lg:mt-[50px] lg:-mb-4">
        <UButton :to="s.link.to" :label="s.link.label" trailing-icon="i-lucide-arrow-right" variant="outline" color="neutral" size="xl" class="rounded-[10px] px-8 py-3.5 text-[16px]/[24px]" />
      </div>
    </div>
  </section>
</template>
