<script setup lang="ts">
/**
 * 02-3 비용 경쟁력 — 비용 명세 카드. 아코디언 3항목과 1:1(월 기본료 · 부대 비용 · 종량제)로 대응하고
 * active(열린 항목) 줄을 강조한다(탭형 연동, 2026-12-15 UX 검토). 구체 단가는 그리지 않는다(리셀 정책).
 */
withDefaults(defineProps<{ title: string, rows: { name: string, value: string }[], note: string, active?: number }>(), { active: 0 })
</script>

<template>
  <div data-component="GraphicFeeSheet" class="flex aspect-[4/3] w-full items-center justify-center rounded-2xl bg-muted p-6 sm:p-10 lg:aspect-[696/640]">
    <div class="w-full max-w-[440px] rounded-xl bg-default p-6 ring-1 ring-default sm:p-8">
      <p class="type-title text-highlighted">{{ title }}</p>
      <ul class="mt-6 space-y-2">
        <li
          v-for="(r, i) in rows"
          :key="r.name"
          class="flex items-center justify-between gap-4 rounded-lg px-4 py-3 ring-inset transition-[background-color,box-shadow,opacity] duration-300"
          :class="active === i ? 'bg-accent-soft opacity-100 ring-2 ring-primary' : 'opacity-60 ring-1 ring-default'"
        >
          <span class="type-small" :class="active === i ? 'font-bold text-highlighted' : 'text-toned'">{{ r.name }}</span>
          <b class="shrink-0 text-[18px] leading-7 font-bold" :class="active === i ? 'text-accent' : 'text-highlighted'">{{ r.value }}</b>
        </li>
      </ul>
      <p class="mt-6 text-[13px] leading-5 text-muted">{{ note }}</p>
    </div>
  </div>
</template>
