<script setup lang="ts">
/** 06 하단 CTA · DARK(와이어프레임 11) — H2 2줄 · 같은 크기 버튼 3개(바로 시작하기 채움 / 문의하기·소개자료 요청하기 외곽선) · 아래 문서 안내 한 줄 */
import type { LabConcept } from '~/data/lab/concepts'
import { main } from '~/data/lab/content'
defineProps<{ c: LabConcept }>()
const cta = main.cta
</script>

<template>
  <section class="l-on-dark relative isolate overflow-hidden bg-[var(--l-night)] text-white" :class="c !== 'b' && 'l-grain'">
    <div v-if="c !== 'b'" class="pointer-events-none absolute left-1/2 top-full -z-10 h-[600px] w-[1200px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(59,114,255,.55),transparent)]" aria-hidden="true" />
    <!-- 컨셉 B판만 배경 연결 선 패턴(명도 차 1단계) -->
    <div v-else class="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,.05)_1px,transparent_1px)] bg-[size:25%_100%]" aria-hidden="true" />
    <div class="bb-container py-24 text-center lg:py-32">
      <h2 class="l-display mx-auto max-w-[900px] text-white">{{ cta.h2[0] }}<br>{{ cta.h2[1] }}</h2>
      <div class="mx-auto mt-10 flex max-w-[600px] flex-col gap-3 md:flex-row md:justify-center">
        <NuxtLink
          v-for="(b, i) in cta.buttons" :key="b.label" to="#"
          class="l-btn md:w-48" :class="i === 0 ? 'l-btn-primary' : 'l-btn-ghost'"
        >{{ b.label }}</NuxtLink>
      </div>
      <p class="mt-6 text-[15px] text-white/70">{{ cta.docs.lead }} <a href="#" class="ml-1 font-bold text-white underline-offset-4 hover:underline">{{ cta.docs.label }} →</a></p>
    </div>
  </section>
</template>
