<script setup lang="ts">
/** 상품 03 기능 카드 상단 '기능 화면'(168) — 확정 메인 그래픽 문법(노드 · 창 · 색 막대 · 1px 연결선)으로 기능마다 한 장면 */
import type { FeatureScreen } from '~/data/lab/products'
defineProps<{ kind: FeatureScreen }>()
const flows: Record<string, { t: string; i: string; p?: boolean }[]> = {
  issue: [{ t: '공급자', i: 'i-tabler-building-store', p: true }, { t: '공급받는 자', i: 'i-tabler-building' }],
  reverse: [{ t: '공급자', i: 'i-tabler-building-store' }, { t: '공급받는 자', i: 'i-tabler-building', p: true }],
  consign: [{ t: '위탁자', i: 'i-tabler-building-store' }, { t: '수탁자', i: 'i-tabler-briefcase', p: true }, { t: '공급받는 자', i: 'i-tabler-building' }]
}
</script>

<template>
  <div class="g-panel !rounded-none !border-0 !border-b grid h-[168px] place-items-center !border-solid border-[var(--g-panel-line)] px-5" aria-hidden="true">
    <!-- 발행 3종: 주체 노드 + 방향 -->
    <div v-if="kind in flows" class="flex w-full max-w-[320px] items-center justify-between">
      <template v-for="(n, i) in flows[kind]" :key="n.t">
        <div class="flex flex-col items-center gap-2">
          <span class="g-icon" :class="!n.p && '!bg-[var(--g-node)] !text-[var(--l-ink-3)] ring-1 ring-[var(--g-node-line)]'"><UIcon :name="n.i" class="size-[18px]" /></span>
          <span class="whitespace-nowrap text-[12px] font-semibold" :class="n.p ? 'l-ink' : 'l-ink-3'">{{ n.t }}</span>
        </div>
        <div v-if="i < flows[kind]!.length - 1" class="relative mx-2 -mt-5 flex-1">
          <span class="g-conn block h-px w-full" />
          <!-- 역발행: 요청(←) 위, 발행(→) 아래 -->
          <template v-if="kind === 'reverse'">
            <span class="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-bold text-[var(--l-accent)]">← 요청</span>
            <span class="absolute left-1/2 top-2 -translate-x-1/2 whitespace-nowrap text-[11px] l-ink-3">발행 →</span>
          </template>
          <span v-else class="g-win absolute left-1/2 top-1/2 grid h-7 w-6 -translate-x-1/2 -translate-y-1/2 place-items-center !rounded-[4px] !shadow-none">
            <span class="space-y-[3px]"><span class="g-bar !h-[2px] w-3 bg-[var(--l-accent)]" /><span class="g-bar g-c !h-[2px] w-3" /><span class="g-bar g-c !h-[2px] w-2" /></span>
          </span>
          <UIcon name="i-tabler-chevron-right" class="absolute -right-1.5 top-1/2 size-3.5 -translate-y-1/2 l-ink-3" />
        </div>
      </template>
    </div>

    <!-- 승인·매입 선택 -->
    <div v-else-if="kind === 'approval'" class="w-full max-w-[280px]">
      <div class="g-win">
        <div class="flex items-center gap-1 border-b border-[var(--g-win-line)] p-2">
          <span class="rounded-[6px] bg-[var(--l-accent)] px-3 py-1 text-[12px] font-bold text-white">승인</span>
          <span class="rounded-[6px] px-3 py-1 text-[12px] font-semibold l-ink-3">매입</span>
        </div>
        <div class="space-y-2.5 p-3">
          <p v-for="n in 3" :key="n" class="flex items-center gap-2"><span class="g-bar g-c w-10" /><span class="g-bar g-v flex-1" /><span class="g-bar g-k w-8" /></p>
        </div>
      </div>
    </div>

    <!-- 카드 대량 등록 -->
    <div v-else-if="kind === 'bulk'" class="relative w-full max-w-[280px]">
      <div class="g-win absolute -top-2 left-3 right-3 h-10 opacity-60" />
      <div class="g-win relative">
        <div class="flex items-center justify-between border-b border-[var(--g-win-line)] px-3 py-2">
          <span class="text-[12px] font-bold l-ink">카드 등록</span><span class="text-[11px] l-ink-3">1회 최대 100장</span>
        </div>
        <div class="space-y-2 p-3">
          <p v-for="n in 3" :key="n" class="flex items-center gap-2.5">
            <span class="grid size-3.5 place-items-center rounded-[3px] bg-[var(--l-accent)] text-white"><UIcon name="i-tabler-check" class="size-2.5" /></span>
            <span class="h-3.5 w-5 rounded-[3px] bg-[var(--l-line-strong)]" /><span class="g-bar g-v flex-1" />
          </p>
        </div>
      </div>
    </div>

    <!-- 국내·해외 -->
    <div v-else class="w-full max-w-[280px] space-y-2.5">
      <div v-for="r in [{ t: '국내', u: 'KRW' }, { t: '해외', u: 'USD' }]" :key="r.t" class="g-node !py-2.5">
        <span class="g-icon !size-8" :class="r.t === '해외' && '!bg-[var(--g-node)] !text-[var(--l-accent)] ring-1 ring-[var(--g-node-line)]'"><UIcon :name="r.t === '국내' ? 'i-tabler-credit-card' : 'i-tabler-world'" class="size-4" /></span>
        <span class="text-[12px] font-bold l-ink">{{ r.t }} 승인</span>
        <span class="g-bar g-c ml-auto w-12" />
        <span class="g-chip !h-5 !px-2 !text-[11px]">{{ r.u }}</span>
      </div>
    </div>
  </div>
</template>
