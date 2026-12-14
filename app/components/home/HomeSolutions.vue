<script setup lang="ts">
/** 03 상황별 솔루션 — UPageGrid(묶음) × UPageCard 6장, 상품 칩 UBadge. 카드 전체가 링크 · 기본은 6장 동일한 평범한 카드(아이콘 없음) · hover에서만 하단 물결 글로우(BbWaveGlow, Figma Bb/SolutionCard Hover)가 0.5s 디졸브로 나타남 + '→' 밑줄·4px 이동. 하단 글로우 영역을 위해 카드 아래 여백을 넓힘(시안 328 첫 줄 기준) */
import { solutions as s } from '~/data/home'
</script>

<template>
  <section class="bb-section bg-default" aria-labelledby="m03-title" data-section="solutions">
    <div class="bb-container">
      <BbSectionHeader id="m03-title" :eyebrow="s.eyebrow" :title="s.title" />
      <div v-for="g in s.groups" :key="g.label" class="mt-12 first-of-type:mt-12 lg:mt-14">
        <h3 class="type-h3 text-highlighted">{{ g.label }}</h3>
        <UPageGrid class="mt-5 gap-4 lg:gap-6">
          <UPageCard
            v-for="c in g.items"
            :key="c.title"
            :to="c.to"
            :title="c.title"
            :description="c.description"
            class="group isolate overflow-hidden"
            :ui="{ container: 'p-6 pb-28 lg:p-8 lg:pb-38', footer: 'mt-5 pt-0' }"
          >
            <template #description>
              {{ c.description }}
              <span v-if="c.chips.length" class="mt-4 flex flex-wrap gap-1.5">
                <UBadge v-for="ch in c.chips" :key="ch" :label="ch" color="neutral" variant="outline" class="bg-default" />
              </span>
            </template>
            <template #footer>
              <BbWaveGlow class="-z-10 opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none" />
              <span class="type-small inline-flex items-center gap-1 font-semibold text-accent group-hover:underline">{{ c.link }}<UIcon name="i-lucide-arrow-right" class="size-4 transition-transform group-hover:translate-x-1" /></span>
            </template>
          </UPageCard>
        </UPageGrid>
      </div>
    </div>
  </section>
</template>
