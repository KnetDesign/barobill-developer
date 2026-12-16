<script setup lang="ts">
import { hero } from '~/data/home'
// 메인 — Figma type1(261208 디자인시안) 고도화본 · 와이어프레임 p-main 구조
definePageMeta({ headerTransparent: true })
useHead({ title: '바로빌 개발자센터 · 기업 업무·데이터 연동 API' })
</script>

<template>
  <div>
    <HomeHero />
    <HomeWhy />
    <HomeStability />
    <HomeIntegration />
    <HomeCost />
    <BbStartSection />
    <HomeSolutions />
    <HomeCases />
    <HomeFaq />
    <HomeCta />
    <BbStickyCta :label="hero.primary.label" :to="hero.primary.to" />
  </div>
</template>
