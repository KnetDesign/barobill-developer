<script setup lang="ts">
/** 1-1 02 카드4 · 자사 서비스에 발행 기능 탑재 — 우리 ERP·SaaS 메뉴에 '세금계산서'가 생기고 발행 화면이 바로빌 API로 연결 */
const menu = [['i-tabler-layout-dashboard', '대시보드'], ['i-tabler-chart-line', '매출 관리'], ['i-tabler-file-invoice', '세금계산서'], ['i-tabler-users', '거래처']]
const fields = [['거래처', '(주)한빛유통'], ['작성일자', '2026-12-11'], ['공급가액', '1,000,000원']]
</script>

<template>
  <IllustStage label="우리 ERP·SaaS 서비스 화면에 세금계산서 발행 기능을 넣은 모습">
    <IllustWindow url="우리 서비스 (ERP · SaaS)" class="absolute top-[22%] left-[4%] w-[70%]">
      <div class="grid grid-cols-[30%_1fr] gap-[0.7em] p-[0.8em]">
        <ul class="space-y-[0.25em]">
          <li v-for="m in menu" :key="m[1]" class="flex items-center gap-[0.4em] rounded-[0.4em] px-[0.45em] py-[0.35em] text-[0.5625em] font-semibold" :class="m[1] === '세금계산서' ? 'bg-accent-soft text-accent' : 'text-muted'">
            <UIcon :name="m[0]!" class="size-[1.2em]" />{{ m[1] }}
            <span v-if="m[1] === '세금계산서'" class="ml-auto rounded-full bg-primary px-[0.4em] text-[0.8em] text-inverted">NEW</span>
          </li>
        </ul>
        <div class="rounded-[0.6em] ring-1 ring-default p-[0.7em]">
          <p class="text-[0.6875em] font-bold text-highlighted">세금계산서 발행</p>
          <div class="mt-[0.5em] space-y-[0.35em]">
            <div v-for="f in fields" :key="f[0]" class="grid grid-cols-[38%_1fr] items-center text-[0.5em]"><span class="text-muted">{{ f[0] }}</span><span class="rounded-[0.35em] bg-muted px-[0.5em] py-[0.3em] font-semibold text-highlighted">{{ f[1] }}</span></div>
          </div>
          <span class="mt-[0.6em] block rounded-[0.4em] bg-primary py-[0.35em] text-center text-[0.5625em] font-bold text-inverted">발행하기</span>
        </div>
      </div>
    </IllustWindow>
    <svg viewBox="0 0 60 60" class="absolute top-[13%] right-[14%] w-[9%] overflow-visible text-primary" fill="none">
      <path d="M50 4 C 50 40, 30 52, 4 56" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 7" />
    </svg>
    <div class="illust-float absolute top-[6%] right-[4%] flex items-center gap-[0.5em] rounded-[0.75em] bg-default px-[0.8em] py-[0.55em] ring-1 ring-default">
      <span class="grid size-[1.8em] place-items-center rounded-[0.5em] bg-primary text-inverted"><UIcon name="i-tabler-code" class="size-[1.1em]" /></span>
      <div><p class="text-[0.6875em] font-bold text-highlighted">BAROBILL API</p><p class="flex items-center gap-[0.3em] text-[0.5em] font-semibold text-emerald-600"><i class="size-[0.6em] rounded-full bg-emerald-500" />연결됨</p></div>
    </div>
  </IllustStage>
</template>
