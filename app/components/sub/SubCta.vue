<script setup lang="ts">
/** 서브 페이지 하단 CTA(솔루션 공통) — 테스트 시작하기 · 견적 문의(등록 없이) · 안내 문구 · 다음 페이지 링크 */
defineProps<{ title?: string[], note?: string, primaryLabel?: string, next?: { label: string, to: string }[] }>()
</script>

<template>
  <section class="bb-section bg-brand-surface" aria-label="시작하기" data-section="sub-cta" data-component="SubCta">
    <div class="bb-container text-center">
      <h2 v-if="title" class="type-h1 text-white">{{ title[0] }}<br v-if="title[1]">{{ title[1] }}</h2>
      <div class="flex flex-col justify-center gap-3 sm:flex-row" :class="title && 'mt-10'">
        <UButton to="/signup" :label="primaryLabel ?? '테스트 시작하기'" size="xl" class="justify-center" />
        <UButton to="/support/contact?type=quote" label="견적 문의 (등록 없이)" size="xl" color="neutral" variant="outline" class="justify-center bg-transparent text-white ring-white/30 hover:bg-white/10" />
      </div>
      <p class="type-small mt-6 text-neutral-400">{{ note ?? '가입과 파트너 등록은 무료입니다' }}</p>
      <div v-if="next?.length" class="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2">
        <UButton v-for="n in next" :key="n.to" :to="n.to" :label="n.label" trailing-icon="i-lucide-arrow-right" variant="link" color="neutral" class="text-neutral-300 hover:text-white" />
      </div>
    </div>
  </section>
</template>
