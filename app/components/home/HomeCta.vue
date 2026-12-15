<script setup lang="ts">
/** 06 하단 CTA · 브랜드 다크 — 시안 00 메인(328): 짙은 남색 면 + 아래쪽 블루 글로우, 버튼 3개(primary + 흰 버튼 2), 아래 문서 링크 */
import { cta } from '~/data/home'
</script>

<template>
  <section class="bb-surface-dark relative isolate overflow-hidden bg-[#000b20] py-20 lg:pt-[95px] lg:pb-[108px]" aria-labelledby="m06-title" data-section="cta">
    <div class="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_90%_at_50%_110%,#00286e_0%,rgb(0_40_110/0)_70%),radial-gradient(40%_60%_at_15%_30%,rgb(0_28_80/0.7)_0%,transparent_70%),radial-gradient(12%_30%_at_81%_76%,rgb(0_45_120/0.6)_0%,transparent_70%),radial-gradient(4%_10%_at_11%_90%,rgb(0_45_120/0.6)_0%,transparent_70%)]" aria-hidden="true" />
    <div class="bb-container text-center">
      <h2 id="m06-title" class="text-[30px]/[40px] font-bold tracking-[-0.02em] text-white lg:text-[48px]/[60px]">{{ cta.title[0] }}<br>{{ cta.title[1] }}</h2>
      <div class="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:mt-[28px]">
        <UButton
          v-for="b in cta.buttons"
          :key="b.label"
          :to="b.to"
          :label="b.label"
          size="xl"
          :color="b.primary ? 'primary' : 'neutral'"
          variant="solid"
          class="w-full justify-center rounded-xl px-8 py-3.5 text-[16px]/[24px] sm:w-auto"
          :class="!b.primary && 'bg-white text-[#0f1729] hover:bg-[#e8eef9] active:bg-[#dde4ef] focus-visible:outline-white'"
        />
      </div>
      <p class="mt-8 text-[14px]/[20px] text-white/85 lg:mt-[32px]">
        {{ cta.docs.prefix }} <a :href="cta.docs.to" target="_blank" class="font-bold text-white underline underline-offset-4 hover:text-white/80">{{ cta.docs.label }}</a>
      </p>
    </div>
  </section>
</template>
