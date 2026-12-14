<script setup lang="ts">
/** 03 상황별 솔루션 — UPageGrid(묶음) × UPageCard 6장, 상품 칩 UBadge. 카드 전체가 링크 · hover: 아래에서 올라오는 블루 그라데이션(아래 16%가 가장 진함, 링크 글자 아래로만 진해져 대비 유지, 0.5s) + '→' 밑줄·4px 이동 */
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
            :icon="c.icon"
            class="group isolate overflow-hidden before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:bg-[linear-gradient(to_bottom,transparent_55%,color-mix(in_oklab,var(--ui-primary)_14%,transparent)_84%,color-mix(in_oklab,var(--ui-primary)_75%,transparent)_100%)] before:opacity-0 before:transition-opacity before:duration-500 before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:before:opacity-100"
            :ui="{ leading: 'mb-4', leadingIcon: 'size-7 text-accent', container: 'p-6 lg:p-8', footer: 'mt-5 pt-0' }"
          >
            <template #description>
              {{ c.description }}
              <span v-if="c.chips.length" class="mt-4 flex flex-wrap gap-1.5">
                <UBadge v-for="ch in c.chips" :key="ch" :label="ch" color="neutral" variant="outline" class="bg-default" />
              </span>
            </template>
            <template #footer>
              <span class="type-small inline-flex items-center gap-1 font-semibold text-accent group-hover:underline">{{ c.link }}<UIcon name="i-lucide-arrow-right" class="size-4 transition-transform group-hover:translate-x-1" /></span>
            </template>
          </UPageCard>
        </UPageGrid>
      </div>
    </div>
  </section>
</template>
