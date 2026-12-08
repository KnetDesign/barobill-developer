<script setup lang="ts">
/**
 * 01 운영 안정성 시각 패널 — 화면설계서 A판 구조(위 카드 1 → 회색 연결선 → 아래 카드 3, 아이콘+제목만, 상태 뱃지 없음)
 * × 확정 메인의 어두운 도식 문법(파란 사각 아이콘 노드 · 1px 선 · AWS 서울 리전 표지).
 * 내부 구성 이름(NLB·EKS·RDS·S3·APM 도구)은 쓰지 않는다(화면설계서 4-5).
 */
defineProps<{ items: { t: string; icon: string }[] }>()
</script>

<template>
  <div v-reveal class="g-dark relative flex aspect-[696/712] w-full flex-col justify-center overflow-hidden p-6 max-lg:aspect-auto max-lg:py-10 sm:p-10" role="img" aria-label="AWS 서울 리전 운영 아래로 트래픽 분산 처리, 실시간 모니터링, 자동 백업이 이어지는 운영 구조">
    
    <p class="relative flex items-center gap-2 text-[12px] font-semibold text-white"><span class="rounded-[4px] bg-[#ff9900] px-1.5 py-0.5 text-[10px] font-extrabold text-[#161d2e]">AWS</span>서울 리전 · 내부망 분리</p>
    <div class="relative mt-5 rounded-[calc(var(--g-r)+2px)] border border-white/70 bg-white/20 p-5 sm:p-8 sm:pb-10">
      <p class="inline-flex rounded-full bg-white/70 px-3 py-1 text-[11px] font-semibold l-ink-2">내부망 · 접근 통제</p>
      <div class="mx-auto mt-8 w-full max-w-[400px] l-ink" data-pop style="--pd: 200ms"><LabGNode :title="items[0]!.t" sub="분리된 내부망 운영" :icon="items[0]!.icon" primary /></div>
      <!-- 연결선 -->
      <div class="relative mx-auto hidden h-14 w-[66.666%] sm:block" aria-hidden="true">
        <span data-pop style="--pd: 350ms" class="g-conn absolute left-1/2 top-0 h-1/2 w-px" />
        <span data-pop style="--pd: 350ms" class="g-conn absolute inset-x-0 top-1/2 h-px" />
        <span data-pop style="--pd: 350ms" class="g-conn absolute left-0 top-1/2 h-1/2 w-px" /><span data-pop style="--pd: 350ms" class="g-conn absolute left-1/2 top-1/2 h-1/2 w-px" /><span data-pop style="--pd: 350ms" class="g-conn absolute right-0 top-1/2 h-1/2 w-px" />
      </div>
      <div class="grid gap-3 max-sm:mt-4 sm:grid-cols-3 sm:gap-4">
        <div v-for="(it, k) in items.slice(1)" :key="it.t" data-pop :style="{ '--pd': `${450 + k * 120}ms` }" class="l-ink g-node !flex-col !items-start !gap-4 !p-5">
          <span class="g-icon"><UIcon :name="it.icon" class="size-[18px]" /></span>
          <span class="text-[14px] font-bold leading-[1.35]">{{ it.t }}</span>
        </div>
      </div>
    </div>
    <p class="relative mt-5 text-center text-[11px] l-ink-3">AWS 서울 리전 운영 · 내부망 분리 · 트래픽 분산 · 실시간 모니터링 · 자동 백업</p>
  </div>
</template>
