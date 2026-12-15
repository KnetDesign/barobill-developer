<script setup lang="ts">
/** 1-1 02 카드4 · 자사 서비스에 발행 기능 탑재 — 우리 ERP·SaaS 메뉴에 '세금계산서'가 생기고 그 화면이 바로빌 API로 연결(REF-091 점선 연결) */
const props = withDefaults(defineProps<{ item?: string, icon?: string, title?: string, fields?: [string, string][], button?: string }>(), {
  item: '세금계산서', icon: 'i-tabler-file-invoice', title: '세금계산서 발행', fields: () => [['거래처', '(주)한빛유통'], ['공급가액', '1,000,000원']], button: '발행하기'
})
const menu = computed(() => [['i-tabler-layout-dashboard', '대시보드'], ['i-tabler-chart-line', '매출 관리'], [props.icon, props.item], ['i-tabler-users', '거래처']])
</script>

<template>
  <IllustStage :label="`우리 ERP·SaaS 서비스 화면에 ${item} 기능을 넣은 모습`">
    <IllustWindow title="우리 서비스 (ERP · SaaS)" class="absolute top-[30%] left-[6%] w-[66%]">
      <div class="grid grid-cols-[34%_1fr]">
        <ul class="space-y-[0.125em] border-r border-default p-[0.75em]">
          <li v-for="m in menu" :key="m[1]" class="flex items-center gap-[0.4em] rounded-[0.4em] px-[0.5em] py-[0.4em] text-[0.6875em]" :class="m[1] === item ? 'bg-accent-soft font-semibold text-accent' : 'text-muted'">
            <UIcon :name="m[0]!" class="size-[1.15em]" />{{ m[1] }}
          </li>
        </ul>
        <div class="p-[1em]">
          <p class="text-[0.75em] font-bold text-highlighted">{{ title }}</p>
          <dl class="mt-[0.625em] space-y-[0.5em]">
            <div v-for="f in fields" :key="f[0]"><dt class="text-[0.5625em] text-muted">{{ f[0] }}</dt><dd class="mt-[0.2em] rounded-[0.4em] px-[0.6em] py-[0.35em] text-[0.6875em] text-highlighted ring-1 ring-default">{{ f[1] }}</dd></div>
          </dl>
          <span class="mt-[0.75em] block rounded-[0.5em] bg-primary py-[0.45em] text-center text-[0.6875em] font-semibold text-inverted">{{ button }}</span>
        </div>
      </div>
    </IllustWindow>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute inset-0 size-full text-accent-line" fill="none" aria-hidden="true">
      <path d="M 64 14 H 46 V 30" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3" vector-effect="non-scaling-stroke" />
    </svg>
    <span class="absolute top-[30%] left-[46%] size-[0.5em] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary" />
    <div class="illust-float absolute top-[6%] right-[6%] flex w-[30%] items-center gap-[0.6em] rounded-[0.875em] bg-default px-[1em] py-[0.7em] ring-1 ring-default">
      <span class="grid size-[2em] place-items-center rounded-[0.5em] bg-accent-soft text-accent"><UIcon name="i-tabler-code" class="size-[1.15em]" /></span>
      <div><p class="text-[0.75em] font-bold text-highlighted">BAROBILL API</p><p class="text-[0.625em] text-accent">연결됨</p></div>
    </div>
  </IllustStage>
</template>
