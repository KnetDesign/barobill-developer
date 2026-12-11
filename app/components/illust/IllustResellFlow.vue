<script setup lang="ts">
/** 재판매 솔루션 Hero · 수익 구조 — 바로빌 API → 우리 회사(판매가 결정 · 마진) → 고객사. 금액·요율 숫자 없음(단가 비공개) */
</script>

<template>
  <IllustStage label="바로빌 API를 우리 고객에게 판매하고 차액을 수익으로 받는 구조">
    <IllustCodePanel title="BAROBILL API" :rows="3" class="absolute top-[12%] left-[5%] w-[34%]" />
    <svg viewBox="0 0 100 100" class="absolute top-[38%] left-[22%] w-[16%] overflow-visible text-primary" fill="none">
      <path d="M6 4 C 6 60, 40 80, 94 82" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 10" />
    </svg>
    <div class="illust-float absolute top-[46%] left-[38%] w-[30%] rounded-[0.875em] bg-default p-[0.9em] ring-2 ring-primary">
      <div class="flex items-center gap-[0.5em]"><span class="grid size-[1.8em] place-items-center rounded-[0.5em] bg-primary text-inverted"><UIcon name="i-tabler-building" class="size-[1.1em]" /></span><span class="text-[0.875em] font-bold text-highlighted">우리 회사</span></div>
      <div class="mt-[0.6em] flex items-center gap-[0.5em]"><UIcon name="i-tabler-tag" class="size-[1em] text-accent" /><span class="text-[0.625em] font-semibold text-toned">판매가 직접 결정</span></div>
      <IllustChip label="+ 수익" tone="soft" size="sm" class="absolute -top-[0.9em] -right-[0.9em]" />
    </div>
    <div class="absolute top-[14%] right-[5%] w-[24%] space-y-[0.45em]">
      <div v-for="i in 3" :key="i" class="illust-float flex items-center gap-[0.5em] rounded-[0.65em] bg-default px-[0.7em] py-[0.5em] ring-1 ring-default">
        <span class="grid size-[1.5em] place-items-center rounded-full bg-muted text-muted"><UIcon name="i-tabler-user" class="size-[0.9em]" /></span>
        <span class="text-[0.625em] font-semibold text-toned">고객사</span>
      </div>
    </div>
    <svg viewBox="0 0 100 100" class="absolute top-[36%] left-[66%] w-[12%] overflow-visible text-primary" fill="none">
      <path d="M4 70 C 40 70, 60 40, 92 10" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 10" />
    </svg>
  </IllustStage>
</template>
