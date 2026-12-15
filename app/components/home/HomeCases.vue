<script setup lang="ts">
/** 04 고객 사례 — A판(안 D): 피처 카드 1 + 인터뷰 카드 2. [재동의 필요]
 * 카드 3장 모두 카드 전체 링크(블로그 고객 인터뷰). hover: 피처 시각물 1.03배 확대(카드 밖 자름) ·
 * 작은 카드 테두리 한 단계 진하게 + 그림자 살짝 · 0.25초. 동작 줄이기면 확대 없이 테두리만.
 * 피처 카드는 흰 면(bg-default)+테두리, 로고는 원색(승인 전이라 지금은 워드마크) — 2026-12-15 UX 검토로 브랜드 다크 면에서 변경 */
import { cases as s } from '~/data/home'
</script>

<template>
  <section class="bb-section-compact bg-default" aria-labelledby="m04-title" data-section="cases">
    <div class="bb-container">
      <BbSectionHeader id="m04-title" :eyebrow="s.eyebrow" :title="s.title" layout="center" />
      <p class="mt-2 text-center"><ConfirmTag :label="s.review" /></p>
      <div class="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-12 lg:gap-8">
        <NuxtLink :to="s.link.to" class="group flex flex-col overflow-hidden rounded-2xl bg-default ring ring-default transition-shadow duration-250 hover:ring-accented lg:col-span-7" data-component="BbCaseFeature">
          <div class="overflow-hidden">
          <div class="grid aspect-[16/9] place-items-center border-b border-default bg-default transition-transform duration-250 ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100 sm:aspect-[14/6]" data-slot="image" role="img" :aria-label="`${s.feature.company} 이미지 자리`">
            <span class="text-[28px] font-extrabold tracking-[.2em] text-highlighted sm:text-[36px]">{{ s.feature.mark }}</span>
          </div>
          </div>
          <div class="flex flex-1 flex-col p-6 sm:p-10">
            <p class="type-h3 text-highlighted">{{ s.feature.quote }}</p>
            <div class="mt-auto flex flex-wrap items-end justify-between gap-4 pt-6">
              <p><b class="type-small block font-bold text-highlighted">{{ s.feature.company }}</b><span class="type-caption block text-muted">{{ s.feature.since }}</span></p>
              <span class="flex flex-wrap gap-1.5"><UBadge v-for="c in s.feature.chips" :key="c" :label="c" color="neutral" variant="outline" /></span>
            </div>
          </div>
        </NuxtLink>
        <div class="grid gap-6 lg:col-span-5 lg:gap-8">
          <NuxtLink v-for="c in s.items" :key="c.company" :to="s.link.to" class="flex flex-col rounded-2xl bg-muted p-6 ring ring-transparent transition-[box-shadow] duration-250 hover:shadow-[0_8px_24px_-12px_rgb(0_0_0/0.15)] hover:ring-accented sm:p-8" data-component="BbCaseCard">
            <UIcon name="i-lucide-quote" class="size-6 text-accent" />
            <p class="type-body mt-4 font-semibold text-highlighted">{{ c.quote }}</p>
            <div class="mt-auto flex flex-wrap items-end justify-between gap-3 pt-6">
              <p><b class="type-small block font-bold text-highlighted">{{ c.company }}</b><span class="type-caption block text-muted">{{ c.since }}</span></p>
              <span v-if="c.chips.length" class="flex gap-1.5"><UBadge v-for="ch in c.chips" :key="ch" :label="ch" color="neutral" variant="outline" /></span>
            </div>
          </NuxtLink>
        </div>
      </div>
      <div class="mt-10 text-center">
        <UButton :to="s.link.to" :label="s.link.label" trailing-icon="i-lucide-arrow-right" variant="link" color="neutral" />
      </div>
    </div>
  </section>
</template>
