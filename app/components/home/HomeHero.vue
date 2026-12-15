<script setup lang="ts">
/** 01 Hero · DARK — 와이어프레임 B판(6:6 + 연결 도식) + 흰 면 로고 띠(시안 A 흐름 / B 정지 2줄 비교) */
import { hero } from '~/data/home'
const route = useRoute()
const logoLayout = computed(() => route.query.logos === 'b' ? 'grid' : 'marquee')
</script>

<template>
  <section aria-labelledby="hero-title" data-section="hero">
    <div class="bg-brand-surface bb-surface-dark pt-16" data-header-solid-after>
      <div class="bb-container grid items-center gap-12 py-16 lg:min-h-[576px] lg:grid-cols-2 lg:gap-8 lg:py-20">
        <div>
          <UBadge :label="hero.eyebrow" color="neutral" variant="outline" size="lg" class="rounded-full" />
          <h1 id="hero-title" class="type-hero mt-6 text-highlighted">
            {{ hero.title[0] }}<br>{{ hero.title[1] }}
          </h1>
          <p class="type-lead mt-6 max-w-[560px] text-toned">
            <template v-for="(l, i) in hero.lead" :key="i">{{ l }}<br v-if="i < hero.lead.length - 1" class="max-sm:hidden"> </template>
          </p>
          <div class="mt-10 flex flex-col gap-3 sm:flex-row">
            <UButton :to="hero.primary.to" :label="hero.primary.label" size="xl" class="justify-center sm:w-44" />
            <UButton :to="hero.secondary.to" :label="hero.secondary.label" size="xl" color="secondary" class="justify-center  sm:w-32" />
          </div>
        </div>
        <GraphicHeroConnect :left="hero.diagram.left" :right="hero.diagram.right" :caption="hero.diagram.caption" />
      </div>
    </div>
    <!-- 로고 띠: 시안 A 흐르는 한 줄(기본) · 시안 B 정지 2줄(?logos=b) [재동의 필요] -->
    <div class="border-b border-default bg-default">
      <div class="bb-container py-8 lg:py-10">
        <BbLogoMarquee :items="hero.logos" :layout="logoLayout" />
        <p class="mt-2 text-center"><ConfirmTag label="고객사 로고 사용 동의(PM-D-12) 전 — 워드마크로 대체" /></p>
      </div>
    </div>
  </section>
</template>
