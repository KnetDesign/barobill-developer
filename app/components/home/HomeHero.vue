<script setup lang="ts">
/** 01 Hero · DARK — 와이어프레임 B판(6:6 + 연결 도식) + 흰 면 로고 2줄(회색조, 정지) */
import { hero } from '~/data/home'
</script>

<template>
  <section aria-labelledby="hero-title" data-section="hero">
    <div class="bg-brand-surface">
      <div class="bb-container grid items-center gap-12 py-16 lg:min-h-[576px] lg:grid-cols-2 lg:gap-8 lg:py-20">
        <div>
          <UBadge :label="hero.eyebrow" color="neutral" variant="outline" size="lg" class="rounded-full bg-white/5 text-neutral-200 ring-white/15" />
          <h1 id="hero-title" class="type-display mt-6 text-white">
            {{ hero.title[0] }}<br>{{ hero.title[1] }}
          </h1>
          <p class="type-lead mt-6 max-w-[560px] text-neutral-300">
            <template v-for="(l, i) in hero.lead" :key="i">{{ l }}<br v-if="i < hero.lead.length - 1" class="max-sm:hidden"> </template>
          </p>
          <div class="mt-10 flex flex-col gap-3 sm:flex-row">
            <UButton :to="hero.primary.to" :label="hero.primary.label" size="xl" class="justify-center sm:w-44" />
            <UButton :to="hero.secondary.to" :label="hero.secondary.label" size="xl" color="neutral" variant="outline" class="justify-center bg-transparent text-white ring-white/30 hover:bg-white/10 sm:w-32" />
          </div>
        </div>
        <GraphicHeroConnect :left="hero.diagram.left" :right="hero.diagram.right" :caption="hero.diagram.caption" />
      </div>
    </div>
    <!-- 로고 띠: 흰 면 2×6 회색조 정지 [재동의 필요] -->
    <div class="border-b border-default bg-default">
      <div class="bb-container py-8 lg:py-10">
        <ul class="grid grid-cols-3 gap-x-6 gap-y-5 sm:grid-cols-4 lg:grid-cols-6" aria-label="이용 고객사">
          <li v-for="l in hero.logos" :key="l" class="flex h-10 items-center justify-center text-[15px] font-bold tracking-[-0.01em] text-neutral-400 dark:text-neutral-500">{{ l }}</li>
        </ul>
        <p class="mt-2 text-center"><ConfirmTag label="고객사 로고 사용 동의(PM-D-12) 전 — 워드마크로 대체" /></p>
      </div>
    </div>
  </section>
</template>
