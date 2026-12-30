<script setup lang="ts">
/** 01 Hero · DARK — Figma 「00 메인」 첫 번째 시안(328:13393) 기준: 가운데 정렬 + 블루 글로우 배경(시안 배경 그대로 이미지) + 흰 면 로고 띠(72px)
 * 배경 이미지: public/images/home/hero-bg.jpg (시안 328:13396 배경 레이어만 내보냄) */
import { hero } from '~/data/home'
const route = useRoute()
const logoLayout = computed(() => route.query.logos === 'b' ? 'grid' : 'marquee')
</script>

<template>
  <section aria-labelledby="hero-title" data-section="hero">
    <div class="bb-surface-dark relative overflow-hidden bg-[#000c26] bg-[url('/images/home/hero-bg.jpg')] bg-cover bg-bottom pt-16" data-header-solid-after>
      <div class="bb-container flex flex-col items-center py-20 text-center lg:h-[780px] lg:pt-[138px] lg:pb-0">
        <span class="inline-flex items-center rounded-[10px] bg-white/10 px-5 py-2.5 text-[14px] font-medium leading-5 text-[#e5e7eb]">{{ hero.eyebrow }}</span>
        <h1 id="hero-title" class="mt-2.5 lg:mt-[26px] text-[36px] font-bold leading-[48px] tracking-[-0.02em] text-white sm:text-[48px] sm:leading-[62px] lg:text-[58px] lg:leading-[75px] lg:tracking-[-0.96px]">
          {{ hero.title[0] }}<br>{{ hero.title[1] }}
        </h1>
        <p class="mt-2.5 lg:mt-[19px] text-[16px] font-medium leading-[26px] text-[#f9fafb] sm:text-[18px] sm:leading-7">
          <template v-for="(l, i) in hero.lead" :key="i">{{ l }}<br v-if="i < hero.lead.length - 1" class="max-sm:hidden"> </template>
        </p>
        <div class="mt-10 lg:mt-[77px] flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <UButton :to="hero.primary.to" :label="hero.primary.label" size="xl" class="justify-center rounded-xl px-8 py-3.5 text-[16px]/[24px]" />
          <UButton :to="hero.secondary.to" :label="hero.secondary.label" size="xl" color="secondary" class="justify-center rounded-xl px-8 py-3.5 text-[16px]/[24px]" />
        </div>
      </div>
    </div>
    <!-- 로고 띠 72px: 시안 A 흐르는 한 줄(기본) · 시안 B 정지 2줄(?logos=b). 로고 파일은 PM-D-12 동의 전이라 워드마크 -->
    <div class="relative border-b border-default bg-default">
      <div class="flex h-[71px] items-center">
        <BbLogoMarquee class="w-full" :items="hero.logos" :layout="logoLayout" />
      </div>
      <ConfirmTag label="고객사 로고 사용 동의(PM-D-12) 전 — 워드마크로 대체" class="absolute right-4 bottom-1" />
    </div>
  </section>
</template>
