<script setup lang="ts">
/**
 * 시작 절차(공통) — 메인 · 상품 상세가 같은 컴포넌트(와이어프레임: 메인을 고치면 상품도 같이).
 * Figma 「00 메인」 첫 번째 시안(328) 기준: 브랜드 다크 면(#061226) · 머리말 좌(라벨+제목)/우(리드) ·
 * 단계 패널(흰 5% 면 r24) 3열 — 번호 원(primary-800) + 회색 연결선, 제목·설명 가운데 · 아래 가운데 버튼 2개.
 */
import { start } from '~/data/home'
const props = withDefaults(defineProps<{ data?: typeof start }>(), { data: () => start })
const s = computed(() => props.data)
</script>

<template>
  <section :id="s.id" class="bb-section bb-surface-dark bg-[#061226] lg:pb-[113px]" :aria-labelledby="`${s.id}-title`" data-section="start" data-component="BbStartSection">
    <div class="bb-container">
      <div class="grid gap-6 lg:grid-cols-[592fr_488fr] lg:items-end lg:gap-[136px]">
        <header>
          <p class="text-[16px] font-bold leading-6 text-[#2962ff] lg:text-[18px] lg:leading-7">{{ s.eyebrow }}</p>
          <h2 :id="`${s.id}-title`" class="mt-3 text-[30px] font-bold leading-10 tracking-[-0.02em] text-white lg:text-[40px] lg:leading-[52px]">
            <template v-for="(line, i) in s.title" :key="i">{{ line }}<br v-if="i < s.title.length - 1"></template>
          </h2>
        </header>
        <p class="text-[16px] font-medium leading-[26px] text-white/90 lg:text-right lg:text-[18px] lg:leading-7">{{ s.lead }}</p>
      </div>
      <ol class="mt-12 grid gap-10 rounded-[24px] bg-white/5 px-6 py-10 sm:px-10 md:grid-cols-3 md:gap-[30px] md:pt-[71px] md:pb-[79px]">
        <li v-for="(st, i) in s.steps" :key="st.title" class="relative flex flex-col items-center text-center">
          <span v-if="i < s.steps.length - 1" class="absolute top-[22px] left-[calc(50%+12px)] h-0.5 w-[calc(100%+30px)] rounded-full bg-[#d7d9de] max-md:hidden" aria-hidden="true" />
          <span class="relative grid size-12 place-items-center rounded-full bg-[#17378f] text-[18px] font-bold text-white">{{ i + 1 }}</span>
          <b class="mt-[46px] text-[20px] font-bold leading-8 text-white lg:text-[22px]">{{ st.title }}</b>
          <span class="mt-4 text-[16px] leading-7 font-medium text-white lg:-mx-2.5 lg:text-[18px]">{{ st.description }}</span>
        </li>
      </ol>
      <div class="mt-9 flex flex-col lg:mt-[55px] justify-center gap-4 sm:flex-row">
        <UButton :to="s.primary.to" :label="s.primary.label" size="xl" class="justify-center rounded-[12px] px-8 py-3.5 text-[16px]/[24px] font-medium" />
        <UButton :to="s.secondary.to" :label="s.secondary.label" trailing-icon="i-lucide-arrow-right" size="xl" color="neutral" variant="solid" class="justify-center rounded-[12px] bg-white px-8 py-3.5 text-[16px]/[24px] font-medium text-[#101828] ring-1 ring-[#d1d5dc] ring-inset hover:bg-[#f3f4f6] active:bg-[#e5e7eb]" :ui="{ trailingIcon: 'size-6' }" />
      </div>
    </div>
  </section>
</template>
