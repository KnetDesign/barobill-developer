<script setup lang="ts">
/** 1-13 구축형 Hero · 구성도 축소판 — 고객사 내부망(자사 시스템 + 발행 모듈·전송엔진·관리자 사이트) → 국세청 · 홈택스 직접 연계 */
const mods = [
  { t: '발행 모듈', i: 'i-tabler-file-invoice', on: true },
  { t: '전송엔진', i: 'i-tabler-send' },
  { t: '관리자 사이트', i: 'i-tabler-layout-dashboard' },
  { t: '수집 모듈(선택)', i: 'i-tabler-download', opt: true }
]
</script>

<template>
  <IllustStage label="자사 서버에 구축한 발행 모듈이 국세청·홈택스와 직접 연계되는 구성">
    <div class="absolute top-1/2 left-[4%] w-[60%] -translate-y-1/2 rounded-[1em] border-[0.125em] border-dashed border-accent-line bg-default/50 p-[0.9em]">
      <p class="flex items-center gap-[0.35em] text-[0.6875em] font-bold text-accent"><UIcon name="i-tabler-lock" class="size-[1.1em]" />고객사 내부망</p>
      <div class="mt-[0.6em] grid grid-cols-[38%_1fr] gap-[0.6em]">
        <div class="illust-float flex flex-col items-center justify-center rounded-[0.75em] bg-default p-[0.7em] ring-1 ring-default">
          <UIcon name="i-tabler-building-factory-2" class="size-[1.8em] text-muted" />
          <p class="mt-[0.3em] text-[0.6875em] font-bold text-highlighted">자사 시스템</p>
          <p class="text-[0.5em] text-muted">ERP · 그룹웨어</p>
        </div>
        <div class="illust-float rounded-[0.75em] bg-default p-[0.7em] ring-1 ring-default">
          <p class="flex items-center gap-[0.35em] text-[0.625em] font-bold text-highlighted"><UIcon name="i-tabler-server-2" class="size-[1.2em] text-muted" />자사 서버</p>
          <div class="mt-[0.45em] space-y-[0.3em]">
            <div v-for="m in mods" :key="m.t" class="flex items-center gap-[0.4em] rounded-[0.4em] px-[0.5em] py-[0.3em] text-[0.5625em] font-bold" :class="m.on ? 'bg-primary text-inverted' : m.opt ? 'text-muted ring-1 ring-dashed ring-default' : 'bg-accent-soft text-accent'">
              <UIcon :name="m.i" class="size-[1.1em]" />{{ m.t }}
            </div>
          </div>
        </div>
      </div>
    </div>
    <svg viewBox="0 0 100 20" class="absolute top-[47%] left-[65%] w-[9%] overflow-visible text-primary" fill="none">
      <path d="M2 10 H 90" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 10" />
      <path d="M82 2 L94 10 L82 18" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    <div class="absolute top-1/2 right-[4%] w-[22%] -translate-y-1/2 space-y-[0.6em]">
      <div class="illust-float flex flex-col items-center rounded-[0.875em] bg-default p-[0.7em] ring-1 ring-default">
        <IllustSeal class="w-[62%] opacity-100" />
        <span class="mt-[0.4em] text-[0.5625em] font-semibold text-muted">발행 · 직접 전송</span>
      </div>
      <div class="illust-float flex items-center gap-[0.5em] rounded-[0.75em] bg-default px-[0.7em] py-[0.5em] ring-1 ring-default">
        <UIcon name="i-tabler-receipt-tax" class="size-[1.3em] text-accent" />
        <div><p class="text-[0.6875em] font-bold text-highlighted">홈택스</p><p class="text-[0.5em] text-muted">매입·매출 수집</p></div>
      </div>
    </div>
  </IllustStage>
</template>
