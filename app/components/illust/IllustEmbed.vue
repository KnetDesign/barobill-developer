<script setup lang="ts">
/** 1-1 02 카드4 · 자사 서비스에 발행 기능 탑재 — 우리 서비스(ERP·SaaS) 화면 안에 '세금계산서' 모듈이 끼워지고 API로 이어짐 */
</script>

<template>
  <IllustStage label="우리 ERP·SaaS 서비스 화면에 세금계산서 발행 기능을 넣은 모습">
    <IllustWindow url="우리 서비스 (ERP · SaaS)" class="absolute top-[14%] left-[5%] h-[76%] w-[64%]">
      <div class="grid h-full grid-cols-[28%_1fr] gap-[0.75em] p-[0.9em]">
        <div class="space-y-[0.45em]">
          <i v-for="i in 4" :key="i" class="block h-[1.1em] rounded-[0.35em]" :class="i === 3 ? 'bg-accent-soft ring-1 ring-accent-line' : 'bg-muted'" />
        </div>
        <div class="grid grid-cols-2 gap-[0.5em]">
          <i v-for="i in 4" :key="i" class="block rounded-[0.5em] bg-muted" />
        </div>
      </div>
    </IllustWindow>
    <div class="illust-float absolute right-[8%] bottom-[12%] flex w-[40%] items-center gap-[0.6em] rounded-[0.875em] bg-default p-[0.9em] ring-2 ring-primary">
      <span class="grid size-[2.2em] shrink-0 place-items-center rounded-[0.5em] bg-primary text-inverted"><UIcon name="i-tabler-file-invoice" class="size-[1.3em]" /></span>
      <div class="min-w-0 flex-1"><p class="text-[0.875em] font-bold text-highlighted">세금계산서 발행</p><IllustLines :widths="[70]" class="mt-[0.4em]" /></div>
    </div>
    <svg viewBox="0 0 40 60" class="absolute top-[14%] right-[21%] h-[32%] overflow-visible text-primary" fill="none">
      <path d="M20 2 V 58" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 7" />
    </svg>
    <IllustChip label="API" icon="i-tabler-code" class="absolute top-[5%] right-[12%]" />
  </IllustStage>
</template>
