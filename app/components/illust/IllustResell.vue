<script setup lang="ts">
/**
 * 02 카드 · 재판매(리셀) — REF-137(설계서 v64): API 판매 정산 화면의 월별 추이 선그래프 + 월별 마진 정산 카드.
 * 리셀 단가·비율은 비공개 정책이라 금액·퍼센트 숫자를 넣지 않는다. 상품별로 product만 바꾼다.
 */
withDefaults(defineProps<{ product?: string }>(), { product: '세금계산서' })
const months = ['8월', '9월', '10월', '11월', '12월']
// 선그래프 점(가로 %, 세로 %) — 숫자 없이 상승 흐름만
const pts: [number, number][] = [[4, 78], [27, 64], [50, 58], [73, 38], [96, 18]]
const line = pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0]} ${p[1]}`).join(' ')
const area = `${line} L 96 100 L 4 100 Z`
// 작은 카드에서도 읽히도록 units를 낮추고 정산 행은 2개만
const settle = [{ m: '12월', st: '정산 예정', now: true }, { m: '11월', st: '정산 완료' }]
</script>

<template>
  <IllustStage :units="27" :label="`${product} API를 재판매하고 월별 마진을 정산받는 모습`">
    <IllustWindow title="API 판매 정산" icon="i-tabler-chart-line" class="absolute top-[6%] left-[4%] w-[64%]">
      <div class="p-[1em]">
        <div class="flex items-center justify-between">
          <div><p class="text-[0.5625em] text-muted">{{ product }} API</p><p class="text-[0.75em] font-bold text-highlighted">월별 판매 추이</p></div>
          <IllustChip label="매월 정산" tone="soft" size="sm" />
        </div>
        <div class="relative mt-[0.6em] h-[4.6em]">
          <div class="absolute inset-0 flex flex-col justify-between">
            <i v-for="n in 4" :key="n" class="block border-t border-dashed border-default" />
          </div>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute inset-0 size-full text-primary" fill="none" aria-hidden="true">
            <path :d="area" fill="currentColor" fill-opacity="0.08" />
            <path :d="line" stroke="currentColor" stroke-width="2" stroke-linejoin="round" vector-effect="non-scaling-stroke" />
          </svg>
          <span v-for="(p, i) in pts" :key="i" class="absolute size-[0.55em] -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-(--ui-bg)" :class="i === pts.length - 1 ? 'bg-primary' : 'bg-(--ui-border-accented)'" :style="{ left: `${p[0]}%`, top: `${p[1]}%` }" />
        </div>
        <div class="mt-[0.4em] flex justify-between px-[1%] text-[0.5625em] text-muted"><span v-for="m in months" :key="m">{{ m }}</span></div>
      </div>
    </IllustWindow>
    <!-- 월별 마진 카드 -->
    <div class="illust-float absolute right-[4%] bottom-[7%] w-[44%] rounded-[0.875em] bg-default p-[0.9em] ring-1 ring-default">
      <div class="flex items-center gap-[0.5em]">
        <span class="grid size-[1.9em] place-items-center rounded-[0.5em] bg-accent-soft text-accent"><UIcon name="i-tabler-coins" class="size-[1.1em]" /></span>
        <div><p class="text-[0.75em] font-bold text-highlighted">월별 마진</p><p class="text-[0.5625em] text-muted">재판매 수익 정산</p></div>
      </div>
      <ul class="mt-[0.6em] space-y-[0.3em]">
        <li v-for="r in settle" :key="r.m" class="flex items-center justify-between rounded-[0.45em] px-[0.6em] py-[0.35em] text-[0.625em]" :class="r.now ? 'bg-accent-soft' : 'bg-muted'">
          <span class="font-semibold" :class="r.now ? 'text-accent' : 'text-toned'">{{ r.m }}</span>
          <span class="inline-flex items-center gap-[0.3em]" :class="r.now ? 'text-accent' : 'text-muted'"><UIcon :name="r.now ? 'i-tabler-clock' : 'i-tabler-circle-check'" class="size-[1.1em]" />{{ r.st }}</span>
        </li>
      </ul>
    </div>
  </IllustStage>
</template>
