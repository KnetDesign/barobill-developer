<script setup lang="ts">
const concept = useConcept()
</script>

<template>
  <!-- Light: 밝은 면 위 블루 패널 -->
  <section v-if="concept === 'b'" class="bg-default py-20 md:py-28" aria-labelledby="m06-title">
    <div class="bb-container">
      <div class="relative isolate overflow-hidden rounded-2xl bg-[radial-gradient(at_85%_0%,#ffffff,transparent_45%),radial-gradient(at_10%_100%,#ccd9ff,transparent_50%),linear-gradient(135deg,#f2f6ff,#e5ecff)] px-6 py-16 text-center text-[#0b1b47] ring-1 ring-[#ccd9ff] md:py-20 dark:bg-none dark:bg-[#0f1d3a] dark:text-white dark:ring-[#1d45b2]">
        <div class="pointer-events-none absolute -right-10 -top-16 -z-10 opacity-[.10]"><CapsuleSymbol :size="320" :glow="false" /></div>
        <h2 id="m06-title" data-reveal="words" class="text-h1">바로빌 API<br>지금 무료로 시작하세요</h2>
        <div class="mx-auto mt-10 flex max-w-[640px] flex-col gap-3 md:flex-row md:justify-center">
          <UButton to="/signup" size="xl" class="h-12 justify-center rounded-lg text-[16px] font-semibold shadow-[0_10px_24px_-10px_rgba(41,98,255,.6)] md:w-48">바로 시작하기</UButton>
          <UButton to="/support/contact" size="xl" color="neutral" variant="outline" class="h-12 justify-center rounded-lg bg-white text-[16px] font-semibold md:w-48 dark:bg-transparent">문의하기</UButton>
          <UButton to="/support/proposal" size="xl" color="neutral" variant="outline" class="h-12 justify-center rounded-lg bg-white text-[16px] font-semibold md:w-48 dark:bg-transparent">소개자료 요청하기</UButton>
        </div>
        <p class="mt-8 text-[14px] text-toned">문서부터 보고 싶다면 <NuxtLink to="/docs" class="font-semibold text-accent underline underline-offset-4">API 개발 문서</NuxtLink></p>
      </div>
    </div>
  </section>
  <section v-else class="relative isolate overflow-hidden bg-[#050d2e] py-24 text-center text-white md:py-32" aria-labelledby="m06-title">
    <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      <div class="absolute left-1/2 top-[30%] h-full w-[120%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_50%_70%,rgba(41,98,255,.65),transparent_60%)]" />
      <div class="cta-arc absolute left-1/2 aspect-square w-[220%] -translate-x-1/2 rounded-full md:w-[160%]" />
      <div class="absolute left-1/2 top-12 -translate-x-1/2 opacity-[.08]"><CapsuleSymbol :size="300" mono :glow="false" /></div>
    </div>
    <div class="bb-container">
      <h2 id="m06-title" data-reveal="words" class="text-h1 text-white">바로빌 API<br>지금 무료로 시작하세요</h2>
      <div class="mx-auto mt-10 flex max-w-[640px] flex-col gap-3 md:flex-row md:justify-center">
        <UButton to="/signup" size="xl" color="neutral" class="h-12 justify-center rounded-lg bg-white text-[16px] font-semibold text-[#0b1b47] hover:bg-white/90 md:w-48">바로 시작하기</UButton>
        <UButton to="/support/contact" size="xl" color="neutral" variant="outline" class="h-12 justify-center rounded-lg bg-white/5 text-[16px] font-semibold text-white ring-white/30 hover:bg-white/10 md:w-48">문의하기</UButton>
        <UButton to="/support/proposal" size="xl" color="neutral" variant="outline" class="h-12 justify-center rounded-lg bg-white/5 text-[16px] font-semibold text-white ring-white/30 hover:bg-white/10 md:w-48">소개자료 요청하기</UButton>
      </div>
      <p class="mt-8 text-[14px] text-white/60">문서부터 보고 싶다면 <NuxtLink to="/docs" class="font-semibold text-white underline underline-offset-4">API 개발 문서</NuxtLink></p>
    </div>
  </section>
</template>

<style scoped>
.cta-arc { top: calc(100% - 90px); background: #050d2e; box-shadow: 0 -2px 0 rgba(200, 225, 255, .9), 0 -16px 50px rgba(120, 170, 255, .85), 0 -60px 140px rgba(41, 98, 255, .8); }
</style>
