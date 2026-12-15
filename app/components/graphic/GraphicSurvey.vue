<script setup lang="ts">
/**
 * 02-3 비용 경쟁력 — 설문 결과 카드 (화면설계서 2026-12-11 사용자 시안)
 * 머리(제목 | 고객 설문) → 순위 행 3(원형 배지 + 제목 + 설명, 1위 행만 주색 면) → 구분선 아래 출처.
 * ratio는 이전 막대형의 6:3:1 기록용(화면에 쓰지 않음).
 */
defineProps<{
  title: string
  badge?: string
  rows: { rank: number, name: string, desc?: string, ratio?: number }[]
  source: string
}>()
</script>

<template>
  <div data-component="GraphicSurvey" class="flex aspect-[4/3] w-full items-center justify-center rounded-2xl bg-muted p-6 sm:p-10 lg:aspect-[696/640]">
    <figure class="m-0 w-full max-w-[520px] rounded-xl bg-default p-6 ring-1 ring-default sm:p-10">
      <div class="flex items-center justify-between gap-3">
        <p class="type-title font-bold text-highlighted">{{ title }}</p>
        <span v-if="badge" class="type-caption text-muted">{{ badge }}</span>
      </div>
      <ol class="mt-4 space-y-2">
        <li
          v-for="r in rows"
          :key="r.rank"
          class="flex items-center gap-4 rounded-xl px-4 py-3"
          :class="r.rank === 1 ? 'bg-accent-soft' : ''"
        >
          <span
            class="grid size-10 shrink-0 place-items-center rounded-full text-[13px] font-bold"
            :class="r.rank === 1 ? 'bg-primary text-white' : 'bg-elevated text-toned'"
          >{{ r.rank }}위</span>
          <span class="min-w-0">
            <span class="block text-[18px]/[28px] font-bold" :class="r.rank === 1 ? 'text-highlighted' : 'text-default'">{{ r.name }}</span>
            <span v-if="r.desc" class="type-small block text-muted">{{ r.desc }}</span>
          </span>
        </li>
      </ol>
      <figcaption class="type-caption mt-4 border-t border-default pt-4 text-muted">{{ source }}</figcaption>
    </figure>
  </div>
</template>
