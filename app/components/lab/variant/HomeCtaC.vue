<script setup lang="ts">
/**
 * [Design Lab 제안 · C안] 06 하단 CTA — 스타일 DNA v0.1 적용
 * 문구·버튼 3개·문서 링크는 A/B와 동일. 재료: bb-r-field depth 2(코발트 면) · bb-r-grain · GraphicPlates — 근거 핀 p07·p16
 */
</script>

<template>
  <section class="bb-r-type-mix bb-r-field bb-r-grain relative overflow-hidden py-20 text-white md:py-28" data-depth="2" style="--fx: 50%; --fy: 110%; --glow: .7" aria-labelledby="m06-title">
    <div class="pointer-events-none absolute -right-24 -top-24 hidden w-[420px] opacity-70 lg:block" aria-hidden="true">
      <GraphicPlates :count="3" :glow="0.4" />
    </div>
    <div class="bb-container relative text-center">
      <h2 id="m06-title" class="text-h1 text-white">바로빌 API<br>지금 무료로 시작하세요</h2>
      <div class="mx-auto mt-10 flex max-w-[680px] flex-col gap-3 md:flex-row md:justify-center">
        <UButton to="/signup" size="xl" class="h-12 justify-center bg-white px-6 text-body text-[#0a2a9e] hover:bg-white/90 md:w-52">바로 시작하기</UButton>
        <UButton to="/support/contact" size="xl" color="neutral" variant="outline" class="h-12 justify-center bg-white/5 px-6 text-body text-white ring-white/35 hover:bg-white/12 md:w-52">문의하기</UButton>
        <UButton to="/support/proposal" size="xl" color="neutral" variant="outline" class="h-12 justify-center bg-white/5 px-6 text-body text-white ring-white/35 hover:bg-white/12 md:w-52">소개자료 요청하기</UButton>
      </div>
      <p class="mt-8 text-small text-white/65">문서부터 보고 싶다면 <NuxtLink to="/docs" class="font-semibold text-white underline underline-offset-4 hover:text-brand-100">API 개발 문서</NuxtLink></p>
    </div>
  </section>
</template>
