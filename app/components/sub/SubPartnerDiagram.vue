<script setup lang="ts">
/** 파트너 · 회원사 구조 도식(공통) — 우리 서비스 = 파트너(인증키) → 고객사 A·B·C = 회원사 · 지불 방식 2가지 */
withDefaults(defineProps<{ partner?: string, members?: string[], memberNote?: string, payment?: string[] }>(), {
  partner: '우리 서비스 = 파트너 (인증키)',
  members: () => ['고객사 A', '고객사 B', '고객사 C'],
  memberNote: '회원사 · 사업자번호 · 인증서 · 각자 명의로 발행',
  payment: () => ['파트너가 한꺼번에', '회원사가 각자']
})
</script>

<template>
  <figure class="rounded-2xl bg-muted p-6 sm:p-8" data-component="SubPartnerDiagram" aria-label="파트너·회원사 구조 도식">
    <div class="flex items-center justify-between gap-3 rounded-xl bg-inverted px-5 py-4 dark:bg-elevated dark:ring dark:ring-default">
      <span class="type-title text-inverted dark:text-highlighted">{{ partner }}</span>
      <span class="rounded-md bg-white/15 px-2 py-1 type-caption font-semibold text-inverted dark:bg-accented dark:text-default">바로빌 연결</span>
    </div>
    <div class="ml-6 border-l-2 border-accented pt-3">
      <div v-for="m in members" :key="m" class="relative mt-3 ml-6 rounded-xl bg-default px-5 py-3 ring ring-default before:absolute before:top-1/2 before:-left-6 before:h-0.5 before:w-6 before:bg-accented">
        <p class="type-body font-semibold text-highlighted">{{ m }} <span class="type-small font-normal text-muted">= 회원사</span></p>
        <p class="type-caption text-muted">{{ memberNote }}</p>
      </div>
    </div>
    <div class="mt-6 flex flex-wrap items-center gap-2 type-small text-toned">
      <span class="font-semibold text-highlighted">지불</span>
      <UBadge v-for="p in payment" :key="p" :label="p" color="primary" variant="soft" />
    </div>
  </figure>
</template>
