<script setup lang="ts">
/**
 * WHY 카드 그래픽 — 사용자 레퍼런스(2026-12-08): 제목이 패널 안 왼쪽 위, 그래픽은 패널 가장자리로 흘러넘친다.
 * ① 운영 안정성: deep 톤 · 큰 수치 + 오른쪽 아래로 잘린 굵은 도넛 링(93.3%)
 * ② 연동 편의성: sky 톤 · 문서/형식 알약 묶음 → 괄호 연결선 → 오른쪽 아래로 잘린 코드 창
 * ③ 비용 경쟁력: mist 톤 · 오른쪽 아래로 잘린 흰 비교 카드(세로 기준선 + 막대)
 * 가독성: 흰 글자는 deep 톤에만(대비 4.6:1↑), 나머지는 네이비. 그래픽에만 있는 수치는 aria-label로 전달.
 */
const props = defineProps<{ kind: string; title?: string; metric?: string; label?: string; note?: string }>()
const aria = computed(() => props.kind === 'stability' ? `${props.label} ${props.metric}${props.note ? ` (${props.note})` : ''}`
  : props.kind === 'cost' ? '월 이용 비용 비교 막대(바로빌 · A사 · B사, 금액 없음) — 바로빌 도입비·기본료·유지보수비 0원' : '문서·OpenAPI·SDK·REST API·SOAP API·테스트 환경으로 연동 코드 작성')
const pct = 0.933
const R = 92
const circ = 2 * Math.PI * R
</script>

<template>
  <div v-reveal class="g-panel relative aspect-[4/3] overflow-hidden md:aspect-[6/5]"
    :class="kind === 'stability' ? 'g-tone-deep' : kind === 'integration' ? 'g-tone-sky' : 'g-tone-mist'"
    role="img" :aria-label="`${title ?? ''} — ${aria}`"
  >
    <p v-if="title" class="absolute left-6 top-5 z-10 text-[20px] font-bold tracking-[-0.02em] md:left-7 md:top-6" :class="kind === 'stability' ? 'text-white' : 'text-[#0b1020]'" aria-hidden="true">{{ title }}</p>

    <!-- ① 운영 안정성 -->
    <template v-if="kind === 'stability'">
      <div class="absolute left-6 top-[30%] z-10 text-white md:left-7" aria-hidden="true" data-pop style="--pd: 300ms">
        <p class="l-num text-[48px] font-extrabold leading-none tracking-[-0.04em] md:text-[56px]">{{ metric?.replace('%', '') }}<span class="ml-0.5 text-[26px] md:text-[30px]">%</span></p>
        <p class="mt-2 text-[14px] font-semibold">{{ label }}</p>
      </div>
      <svg viewBox="0 0 240 240" class="absolute -bottom-[34%] -right-[22%] w-[78%] -rotate-90" aria-hidden="true">
        <circle cx="120" cy="120" :r="R" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="44" />
        <circle cx="120" cy="120" :r="R" fill="none" stroke="#e6efff" stroke-width="44" :style="{ '--dash': `${circ * pct} ${circ}` }" class="l-ring" />
      </svg>
      <p class="absolute bottom-5 left-6 z-10 text-[12px] font-medium text-white md:left-7" aria-hidden="true">{{ note }}</p>
    </template>

    <!-- ② 연동 편의성 -->
    <template v-else-if="kind === 'integration'">
      <div class="absolute left-6 top-[24%] z-10 flex flex-col items-start gap-2 md:left-7" aria-hidden="true">
        <span v-for="(p, k) in ['Docs', 'OpenAPI', 'SDK', 'REST API']" :key="p" class="g-pill w-[104px]" :class="p === 'SDK' && 'g-pill-hi'" data-pop :style="{ '--pd': `${150 + k * 90}ms` }">{{ p }}</span>
        <span class="mt-0.5 flex gap-1.5" data-pop style="--pd: 520ms"><span class="g-pill g-pill-sm">Sandbox</span><span class="g-pill g-pill-sm">SOAP API</span></span>
      </div>
      <!-- 괄호 연결선 -->
      <svg class="absolute left-[calc(1.5rem+104px)] top-[24%] h-[150px] w-6 md:left-[calc(1.75rem+104px)]" viewBox="0 0 24 150" preserveAspectRatio="none" aria-hidden="true" data-pop style="--pd: 600ms">
        <path d="M0 17 H12 M0 59 H12 M0 101 H12 M0 143 H12 M12 17 V143 M12 80 H24" fill="none" stroke="#2563eb" stroke-opacity=".55" stroke-width="1.5" vector-effect="non-scaling-stroke" />
      </svg>
      <div class="g-win absolute -bottom-6 -right-6 left-[calc(1.5rem+128px)] top-[30%] !rounded-[12px] p-4 pr-10 md:left-[calc(1.75rem+128px)]" aria-hidden="true" data-pop style="--pd: 350ms">
        <p class="mb-3 flex gap-1"><span class="size-1.5 rounded-full bg-[#c7d2e6]" /><span class="size-1.5 rounded-full bg-[#c7d2e6]" /><span class="size-1.5 rounded-full bg-[#c7d2e6]" /></p>
        <div class="space-y-2.5">
          <p class="flex gap-2"><span class="g-bar g-k w-14" /><span class="g-bar g-c w-10" /></p>
          <p class="flex gap-2 pl-3"><span class="g-bar g-c w-24" /></p>
          <p class="flex gap-2 pl-3"><span class="g-bar g-v w-9" /><span class="g-bar g-c w-16" /></p>
          <p class="flex gap-2 pl-3"><span class="g-bar g-c w-20" /></p>
          <p class="flex gap-2 pl-6"><span class="g-bar g-k w-12" /><span class="g-bar g-c w-10" /></p>
          <p class="flex gap-2 pl-6"><span class="g-bar g-c w-16" /></p>
          <p class="flex gap-2"><span class="g-bar g-v w-8" /></p>
        </div>
      </div>
    </template>

    <!-- ③ 비용 경쟁력 -->
    <div v-else class="g-win absolute -bottom-6 -right-6 left-[16%] top-[30%] !rounded-[14px] p-5 pr-10" aria-hidden="true" data-pop style="--pd: 150ms">
      <!-- 와이어프레임 3-1: 제목 '월 이용 비용 비교' · 막대 3행(금액 없음, 바로빌만 강조) · 바로빌 막대 아래 0원 3항목. 연출 비율 28.7 : 57 : 100(실제 요금 비율 아님) -->
      <p class="text-[13px] font-medium text-[#475467]">{{ label || '월 이용 비용 비교' }}</p>
      <div class="relative mt-4 space-y-3 pl-12">
        <span class="absolute bottom-0 left-11 top-0 w-px bg-[#d5dceb]" />
        <div v-for="(b, j) in [{ t: '바로빌', w: 28.7 }, { t: 'A사', w: 57 }, { t: 'B사', w: 100 }]" :key="b.t" class="relative">
          <div class="flex h-7 items-center">
            <span class="absolute -left-12 w-10 text-[12px] font-bold" :class="j === 0 ? 'text-[#1d4fd8]' : 'text-[#667085]'">{{ b.t }}</span>
            <span class="block h-full rounded-r-[6px]" :class="j === 0 ? 'g-hi' : 'bg-[#dde3f0]'" :style="{ width: `${b.w}%`, '--gd': `${300 + j * 120}ms` }" data-grow />
          </div>
          <p v-if="j === 0" class="mt-1.5 flex flex-wrap gap-1"><span v-for="z in ['도입비 0원', '기본료 0원', '유지보수비 0원']" :key="z" class="rounded-[4px] bg-[#e3edff] px-1.5 py-0.5 text-[11px] font-bold text-[#1d4fd8]">{{ z }}</span></p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.l-ring { stroke-dasharray: var(--dash); transition: stroke-dasharray 1.4s cubic-bezier(.2,.7,.2,1) .3s; }
@media (prefers-reduced-motion: no-preference) { [data-reveal]:not(.is-in) .l-ring { stroke-dasharray: 0 999; } }
@media (prefers-reduced-motion: reduce) { .l-ring { transition: none; } }
</style>
