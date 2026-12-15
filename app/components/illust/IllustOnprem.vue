<script setup lang="ts">
/** 1-13 구축형 Hero · 구성도 축소판 — 고객사 내부망(자사 시스템 · 자사 서버 모듈) → 국세청 · 홈택스 직접 연계 */
const mods = [
  { t: '발행 모듈', i: 'i-tabler-file-invoice', on: true },
  { t: '전송엔진', i: 'i-tabler-send' },
  { t: '관리자 사이트', i: 'i-tabler-layout-dashboard' }
]
</script>

<template>
  <IllustStage label="자사 서버에 구축한 발행 모듈이 국세청·홈택스와 직접 연계되는 구성">
    <div class="absolute top-1/2 left-[6%] w-[58%] -translate-y-1/2 rounded-[1em] border border-dashed border-accent-line p-[1em]">
      <p class="flex items-center gap-[0.35em] text-[0.6875em] font-semibold text-accent"><UIcon name="i-tabler-lock" class="size-[1.15em]" />고객사 내부망</p>
      <div class="mt-[0.75em] grid grid-cols-[36%_1fr] gap-[0.75em]">
        <div class="flex flex-col items-center justify-center rounded-[0.75em] bg-default p-[0.75em] ring-1 ring-default">
          <span class="grid size-[2.2em] place-items-center rounded-[0.5em] bg-muted text-muted"><UIcon name="i-tabler-building-factory-2" class="size-[1.3em]" /></span>
          <p class="mt-[0.5em] text-[0.75em] font-bold text-highlighted">자사 시스템</p>
          <p class="text-[0.5625em] text-muted">ERP · 그룹웨어</p>
        </div>
        <div class="rounded-[0.75em] bg-default p-[0.75em] ring-1 ring-default">
          <p class="flex items-center gap-[0.35em] text-[0.6875em] font-bold text-highlighted"><UIcon name="i-tabler-server-2" class="size-[1.2em] text-muted" />자사 서버</p>
          <ul class="mt-[0.5em] space-y-[0.3em]">
            <li v-for="m in mods" :key="m.t" class="flex items-center gap-[0.4em] rounded-[0.4em] px-[0.55em] py-[0.35em] text-[0.625em] font-semibold" :class="m.on ? 'bg-primary text-inverted' : 'bg-accent-soft text-accent'">
              <UIcon :name="m.i" class="size-[1.15em]" />{{ m.t }}
            </li>
          </ul>
        </div>
      </div>
    </div>
    <svg viewBox="0 0 100 10" class="absolute top-1/2 left-[64%] w-[8%] -translate-y-1/2 overflow-visible text-accent-line" fill="none" aria-hidden="true">
      <path d="M0 5 H 100" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke" />
      <circle cx="0" cy="5" r="2.5" class="fill-current" /><circle cx="100" cy="5" r="2.5" class="fill-current" />
    </svg>
    <div class="absolute top-1/2 right-[6%] w-[22%] -translate-y-1/2 space-y-[0.6em]">
      <div class="flex flex-col items-center rounded-[0.875em] bg-default p-[0.9em] ring-1 ring-default">
        <IllustSeal class="w-[64%]" />
        <span class="mt-[0.5em] text-[0.625em] text-muted">발행 · 직접 전송</span>
      </div>
      <div class="flex items-center gap-[0.5em] rounded-[0.875em] bg-default px-[0.75em] py-[0.6em] ring-1 ring-default">
        <span class="grid size-[1.9em] place-items-center rounded-[0.5em] bg-accent-soft text-accent"><UIcon name="i-tabler-receipt-tax" class="size-[1.1em]" /></span>
        <div><p class="text-[0.75em] font-bold text-highlighted">홈택스</p><p class="text-[0.5625em] text-muted">매입·매출 수집</p></div>
      </div>
    </div>
  </IllustStage>
</template>
