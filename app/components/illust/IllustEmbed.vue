<script setup lang="ts">
/**
 * 02 카드 · 자사 서비스에 기능 탑재 — REF-136(설계서 v64): 회원사 A~D → 우리 SaaS·ERP 화면 → BAROBILL API.
 * 우리 서비스 메뉴에 상품 기능이 생기고, 회원사들이 그 화면을 쓰며, 뒤에서 바로빌 API가 처리한다. 상품별로 props만 바꾼다.
 */
const props = withDefaults(defineProps<{ item?: string, icon?: string, title?: string, fields?: [string, string][], button?: string }>(), {
  item: '세금계산서', icon: 'i-tabler-file-invoice', title: '세금계산서 발행', fields: () => [['거래처', '(주)한빛유통'], ['공급가액', '1,000,000원']], button: '발행하기'
})
const menu = computed(() => [['i-tabler-layout-dashboard', '대시보드'], [props.icon, props.item], ['i-tabler-users', '거래처']])
// 작은 카드(264px 안팎)에서도 읽히도록 회원사 3곳 · 입력칸 1개로 줄이고 units를 낮춰 글자를 키운다
const members = ['A', 'B', 'C']
// 회원사 칩 중심(세로 %) → 창 왼쪽 가운데로 모이는 선
const ys = [27, 50, 73]
const shown = computed(() => props.fields.slice(0, 1))
</script>

<template>
  <IllustStage :units="27" :label="`회원사들이 쓰는 우리 ERP·SaaS 서비스에 ${item} 기능을 넣고 바로빌 API로 처리하는 모습`">
    <!-- 회원사 A~D -->
    <ul class="absolute top-[14%] left-[3%] flex h-[72%] w-[19%] flex-col justify-around">
      <li v-for="m in members" :key="m" class="flex items-center gap-[0.4em] rounded-[0.6em] bg-default px-[0.5em] py-[0.4em] ring-1 ring-default">
        <span class="grid size-[1.5em] shrink-0 place-items-center rounded-full bg-muted text-muted"><UIcon name="i-tabler-building-store" class="size-[0.95em]" /></span>
        <span class="text-[0.5625em] font-semibold whitespace-nowrap text-toned">회원사 {{ m }}</span>
      </li>
    </ul>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute inset-0 size-full" fill="none" aria-hidden="true">
      <path v-for="y in ys" :key="y" :d="`M 22 ${y} C 25 ${y} 24 50 27 50`" stroke="currentColor" class="text-(--ui-border-accented)" stroke-width="1.5" vector-effect="non-scaling-stroke" />
      <path d="M 74 50 H 78" stroke="currentColor" class="text-accent-line" stroke-width="1.5" stroke-dasharray="4 3" vector-effect="non-scaling-stroke" />
    </svg>
    <IllustWindow title="우리 서비스 (SaaS · ERP)" class="absolute top-1/2 left-[27%] w-[47%] -translate-y-1/2">
      <div class="grid grid-cols-[36%_1fr]">
        <ul class="space-y-[0.125em] border-r border-default p-[0.5em]">
          <li v-for="m in menu.slice(1)" :key="m[1]" class="flex items-center gap-[0.35em] rounded-[0.4em] px-[0.45em] py-[0.4em] text-[0.625em] whitespace-nowrap" :class="m[1] === item ? 'bg-accent-soft font-semibold text-accent' : 'text-muted'">
            <UIcon :name="m[0]!" class="size-[1.15em] shrink-0" />{{ m[1] }}
          </li>
        </ul>
        <div class="min-w-0 p-[0.8em]">
          <p class="truncate text-[0.6875em] font-bold text-highlighted">{{ title }}</p>
          <dl class="mt-[0.5em] space-y-[0.45em]">
            <div v-for="f in shown" :key="f[0]"><dt class="text-[0.5625em] text-muted">{{ f[0] }}</dt><dd class="mt-[0.2em] truncate rounded-[0.4em] px-[0.6em] py-[0.35em] text-[0.625em] text-highlighted ring-1 ring-default">{{ f[1] }}</dd></div>
          </dl>
          <span class="mt-[0.7em] block rounded-[0.5em] bg-primary py-[0.45em] text-center text-[0.625em] font-semibold text-inverted">{{ button }}</span>
        </div>
      </div>
    </IllustWindow>
    <span class="absolute top-1/2 left-[78%] size-[0.5em] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary" />
    <!-- BAROBILL API -->
    <div class="illust-float absolute top-1/2 right-[3%] w-[20%] -translate-y-1/2 rounded-[0.875em] bg-default px-[0.7em] py-[0.8em] text-center ring-1 ring-accent-line">
      <span class="mx-auto grid size-[2em] place-items-center rounded-[0.5em] bg-primary text-inverted"><UIcon name="i-tabler-code" class="size-[1.15em]" /></span>
      <p class="mt-[0.5em] text-[0.625em] font-bold whitespace-nowrap text-highlighted">BAROBILL API</p>
      <p class="mt-[0.15em] text-[0.5625em] text-accent">{{ item }} 처리</p>
    </div>
  </IllustStage>
</template>
