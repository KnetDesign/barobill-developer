<script setup lang="ts">
/** 03 상황별 솔루션 — 시안 00 메인(328) 카드형: 묶음별 3열 카드, 아이콘 없음, 옅은 세로 그라데이션 면(내부=블루, 확장=그레이),
 * 상품 칩(흰 면) · 링크 오른쪽 아래. 카드 전체가 링크 · hover: 아래에서 올라오는 블루 그라데이션(0.5s) + '→' 4px 이동 */
import { solutions as s } from '~/data/home'

const surface = [
  'bg-[linear-gradient(180deg,#f0f3fa_0%,#dbe4fb_100%)] dark:bg-[linear-gradient(180deg,rgb(255_255_255/0.05)_0%,rgb(51_102_255/0.14)_100%)]',
  'bg-[linear-gradient(180deg,#f3f5f8_0%,#e3e7ed_100%)] dark:bg-[linear-gradient(180deg,rgb(255_255_255/0.05)_0%,rgb(255_255_255/0.09)_100%)]'
]
</script>

<template>
  <section class="bb-section bg-default" aria-labelledby="m03-title" data-section="solutions">
    <div class="bb-container">
      <BbSectionHeader id="m03-title" scale="main" class="lg:[&>div>p:first-child]:leading-[26px]" :eyebrow="s.eyebrow" :title="['우리 회사에 필요한 API,', '업무 목적에 맞게 선택하세요']" />
      <div v-for="(g, gi) in s.groups" :key="g.label" :class="gi === 0 ? 'mt-10 lg:mt-12' : 'mt-14 lg:mt-20'">
        <h3 class="text-[20px]/[28px] font-bold text-highlighted lg:text-[24px]/[32px]">{{ g.label }}</h3>
        <ul class="mt-5 grid gap-4 sm:grid-cols-2 lg:mt-[30px] lg:grid-cols-3 lg:gap-6">
          <li v-for="c in g.items" :key="c.title">
            <NuxtLink
              :to="c.to"
              class="group relative isolate flex h-full min-h-[240px] flex-col overflow-hidden rounded-[20px] p-6 transition-shadow duration-500 before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:bg-[linear-gradient(to_bottom,transparent_55%,color-mix(in_oklab,var(--ui-primary)_15%,transparent)_84%,color-mix(in_oklab,var(--ui-primary)_75%,transparent)_100%)] before:opacity-0 before:transition-opacity before:duration-500 before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:before:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:min-h-[272px] lg:p-8"
              :class="surface[gi % 2]"
              data-component="BbSolutionCard"
            >
              <span class="text-[20px]/[28px] font-bold text-highlighted lg:text-[22px]/[32px]">{{ c.title }}</span>
              <span class="mt-1 text-[15px]/[24px] text-toned lg:text-[16px]/[24px]">{{ c.description }}</span>
              <span v-if="c.chips.length" class="mt-4 flex flex-wrap gap-2.5">
                <span v-for="ch in c.chips" :key="ch" class="rounded-md bg-default px-2 py-0.5 text-[13px]/[20px] text-default">{{ ch }}</span>
              </span>
              <span class="mt-auto inline-flex items-center gap-2 self-end pt-6 text-[14px]/[20px] font-medium text-highlighted group-hover:underline group-hover:underline-offset-4">
                {{ c.link }}<UIcon name="i-lucide-arrow-right" class="size-5 transition-transform duration-500 group-hover:translate-x-1" />
              </span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
