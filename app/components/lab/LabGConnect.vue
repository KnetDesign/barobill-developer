<script setup lang="ts">
/**
 * 히어로 '연결 개념 도식'(MAIN 1-3, 592×440) — 우리 시스템(ERP·SaaS) ↔ 바로빌 API ↔ 국세청·은행·카드사·통신사.
 * 여러 연동처가 바로빌 한곳으로 모이는 방향, 선형, 3D·글래스 없음. 확정 메인 노드 문법.
 */
const ends = [
  { t: '국세청', i: 'i-tabler-building-community' },
  { t: '은행', i: 'i-tabler-building-bank' },
  { t: '카드사', i: 'i-tabler-credit-card' },
  { t: '통신사', i: 'i-tabler-antenna-bars-5' }
]
</script>

<template>
  <figure class="g-panel relative w-full p-6 sm:p-8" role="img" aria-label="우리 시스템(ERP·SaaS)이 바로빌 API 한곳을 거쳐 국세청·은행·카드사·통신사와 연결되는 개념 도식">
    <div class="relative grid grid-cols-[1fr_28px_1fr_28px_1fr] items-center sm:grid-cols-[1fr_40px_1fr_40px_1fr]">
      <!-- 우리 시스템 -->
      <div class="g-node !flex-col !items-start !gap-3 !p-4">
        <span class="g-icon !bg-[var(--g-node)] !text-[var(--l-ink-2)] ring-1 ring-[var(--g-node-line)]"><UIcon name="i-tabler-layout-dashboard" class="size-[18px]" /></span>
        <span><span class="block text-[13px] font-bold l-ink">우리 시스템</span><span class="mt-0.5 block text-[11px] l-ink-3">ERP · SaaS</span></span>
      </div>
      <!-- ↔ -->
      <div class="relative h-px" aria-hidden="true"><span class="g-conn absolute inset-0" /><span class="absolute -left-0.5 top-1/2 size-1.5 -translate-y-1/2 rotate-45 border-b border-l border-[var(--g-conn)]" /><span class="absolute -right-0.5 top-1/2 size-1.5 -translate-y-1/2 rotate-45 border-r border-t border-[var(--g-conn)]" /></div>
      <!-- 바로빌 -->
      <div class="g-node g-node-primary !flex-col !items-start !gap-3 !p-4">
        <span class="g-icon"><UIcon name="i-tabler-api" class="size-[18px]" /></span>
        <span><span class="block text-[13px] font-bold l-ink">바로빌 API</span><span class="mt-0.5 block text-[11px] l-ink-3">한 번의 연동</span></span>
      </div>
      <!-- 모이는 선 -->
      <svg class="h-[216px] w-full overflow-visible" viewBox="0 0 40 216" preserveAspectRatio="none" aria-hidden="true">
        <path v-for="y in [27, 81, 135, 189]" :key="y" :d="`M0 108 C 20 108, 20 ${y}, 40 ${y}`" fill="none" stroke="var(--g-conn)" stroke-width="1" vector-effect="non-scaling-stroke" />
      </svg>
      <!-- 연동처 4 -->
      <ul class="grid h-[216px] grid-rows-4 gap-2">
        <li v-for="e in ends" :key="e.t" class="g-node !gap-2.5 !px-3 !py-0">
          <UIcon :name="e.i" class="size-4 shrink-0 text-[var(--l-accent)]" /><span class="text-[13px] font-bold l-ink">{{ e.t }}</span>
        </li>
      </ul>
    </div>
    <figcaption class="mt-6 text-center text-[11px] l-ink-3">연동처마다 따로 붙지 않고, 바로빌 API 한곳으로 연결합니다</figcaption>
  </figure>
</template>
