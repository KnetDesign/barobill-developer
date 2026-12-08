<script setup lang="ts">
/**
 * 1-1 활용 사례 그래픽 (시안 v2 REF-088~092) — Sky 레시피(그라디언트 면 + 흰 반투명 카드 + 파란 막대).
 * 숫자·고객명·금액은 그리지 않는다(지어내지 않음). 스크롤 진입 시 카드가 순서대로 떠오르고 막대가 채워진다.
 */
import type { ScenarioScreen } from '~/data/lab/products'
withDefaults(defineProps<{ kind: ScenarioScreen; wide?: boolean; module?: string }>(), { module: '세금계산서 발행' })
const days = Array.from({ length: 35 }, (_, i) => i)
</script>

<template>
  <div v-reveal class="g-panel relative grid overflow-hidden px-6" :class="wide ? 'aspect-[355/222] md:aspect-[562/246]' : 'aspect-[355/222]'" aria-hidden="true">
    <!-- REF-088 주문·청구 화면에서 바로 발행 -->
    <div v-if="kind === 'order'" class="relative m-auto w-full max-w-[270px]">
      <LabGWindow tab="주문 관리" data-pop style="--pd: 100ms">
        <div class="space-y-2 p-3">
          <div v-for="n in 3" :key="n" class="flex items-center gap-2 rounded-[6px] px-2 py-1.5" :class="n === 2 ? 'bg-[#e3edff]' : ''">
            <span class="g-bar g-c w-8" /><span class="g-bar flex-1" :class="n === 2 ? 'g-k' : 'g-v'" />
            <span v-if="n === 2" class="g-hi rounded-[5px] px-2 py-1 text-[12px] font-bold text-white">세금계산서 발행</span>
            <span v-else class="g-bar g-c w-12" />
          </div>
        </div>
      </LabGWindow>
      <span class="g-node absolute -bottom-4 -right-3 !gap-1.5 !px-2.5 !py-1.5 text-[11px] font-bold l-ink" data-pop style="--pd: 550ms"><UIcon name="i-tabler-circle-check-filled" class="size-3.5 text-[#16a34a]" />국세청 전송 · 승인번호 확인</span>
    </div>

    <!-- REF-089 달력 + 세금계산서 일괄 발행 -->
    <div v-else-if="kind === 'monthly'" class="relative m-auto flex w-full max-w-[290px] items-center gap-4">
      <div class="g-win w-[48%] p-3" data-pop style="--pd: 100ms">
        <p class="text-[11px] font-bold l-ink">월 마감</p>
        <div class="mt-2 grid grid-cols-7 gap-[3px]">
          <span v-for="d in days" :key="d" class="aspect-square rounded-[3px]" :class="d === 30 ? 'g-hi' : d > 30 ? 'bg-transparent' : 'bg-[var(--g-bar-c)]'" />
        </div>
      </div>
      <div class="relative h-[110px] flex-1">
        <div v-for="k in 3" :key="k" class="g-win absolute left-0 right-0 p-2.5" :style="{ top: `${(3 - k) * 14}px`, '--pd': `${300 + k * 140}ms`, transform: `scale(${1 - (3 - k) * 0.05})` }" data-pop>
          <p class="flex items-center gap-1.5"><span class="size-2.5 rounded-[2px] bg-[#3d8bff]" /><span class="text-[11px] font-bold l-ink">세금계산서</span></p>
          <p class="mt-2 space-y-1.5"><span class="g-bar g-c w-4/5" /><span class="g-bar g-v w-1/2" /></p>
        </div>
        <span class="absolute -bottom-3 right-0 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-extrabold text-[#2f6df0] shadow" data-pop style="--pd: 800ms">일괄 발행</span>
      </div>
    </div>

    <!-- REF-090 플랫폼 작성 → 공급자 승인 -->
    <div v-else-if="kind === 'reverse'" class="relative m-auto flex w-full max-w-[290px] items-center">
      <div class="g-win w-[44%] p-3" data-pop style="--pd: 100ms">
        <p class="text-[11px] l-ink-3">플랫폼</p>
        <p class="text-[12px] font-bold l-ink">작성</p>
        <p class="mt-2 space-y-1.5"><span class="g-bar g-k w-4/5" /><span class="g-bar g-c w-3/5" /><span class="g-bar g-c w-2/3" /></p>
      </div>
      <div class="relative mx-1 h-px flex-1 bg-white" data-pop style="--pd: 350ms"><span class="absolute -right-0.5 top-1/2 size-2 -translate-y-1/2 rotate-45 border-r-2 border-t-2 border-white" /></div>
      <div class="g-win w-[40%] p-3 text-center" data-pop style="--pd: 550ms">
        <p class="text-[11px] l-ink-3">공급자</p>
        <span class="g-hi mt-2 inline-flex items-center gap-1 rounded-[6px] px-2.5 py-1.5 text-[12px] font-bold text-white"><UIcon name="i-tabler-check" class="size-3.5" />승인</span>
      </div>
    </div>

    <!-- REF-091 자사 서비스에 발행 기능 탑재 -->
    <div v-else-if="kind === 'embed'" class="relative m-auto w-full max-w-[400px]">
      <LabGWindow tab="우리 서비스" data-pop style="--pd: 100ms">
        <div class="flex">
          <div class="w-[26%] shrink-0 space-y-2 border-r border-[var(--g-win-line)] p-2 sm:p-3">
            <span v-for="t in ['고객사 A', '고객사 B', '고객사 C']" :key="t" class="block whitespace-nowrap rounded-[5px] px-1.5 py-1 text-[11px] font-semibold sm:px-2" :class="t === '고객사 A' ? 'bg-[#e3edff] text-[#2f6df0]' : 'l-ink-3'">{{ t }}</span>
          </div>
          <div class="flex-1 space-y-2 p-3">
            <span class="g-bar g-c w-1/2" />
            <div class="rounded-[8px] border-2 border-dashed border-[#7fb0ff] bg-[#f3f7ff]/80 p-2.5" data-pop style="--pd: 500ms">
              <p class="flex items-center justify-between"><span class="text-[12px] font-bold l-ink">{{ module }}</span><span class="rounded-full bg-white px-1.5 text-[11px] font-bold text-[#2f6df0]">바로빌 API</span></p>
              <p class="mt-2 flex gap-1.5"><span class="g-bar g-v flex-1" /><span class="g-hi h-[14px] w-12 rounded-[4px]" /></p>
            </div>
            <span class="g-bar g-c w-2/3" />
          </div>
        </div>
      </LabGWindow>
    </div>

    <!-- REF-092 재판매 태그 + 수익 상승 -->
    <div v-else class="relative m-auto flex w-full max-w-[400px] items-end gap-4">
      <div class="g-win w-[50%] p-4" data-pop style="--pd: 100ms">
        <p class="flex items-center gap-1.5 text-[12px] font-bold l-ink"><UIcon name="i-tabler-tag" class="size-4 text-[#2f6df0]" />파트너 판매가</p>
        <div class="mt-3 flex h-4 overflow-hidden rounded-[4px]">
          <span class="h-full w-[62%] bg-[var(--g-bar-v)]" data-grow style="--gd: 350ms" />
          <span class="g-hi h-full w-[38%]" data-grow style="--gd: 650ms" />
        </div>
        <p class="mt-2 flex justify-between text-[11px]"><span class="l-ink-3">공급단가</span><span class="font-bold text-[#2f6df0]">+ 판매마진</span></p>
      </div>
      <div class="g-win flex-1 p-4" data-pop style="--pd: 400ms">
        <p class="text-[11px] l-ink-3">매월 정산</p>
        <div class="mt-2 flex h-[56px] items-end gap-1.5">
          <span v-for="(h, i) in [30, 42, 50, 64, 78, 92]" :key="i" class="flex-1 rounded-t-[3px]" :class="i === 5 ? 'g-hi' : 'bg-[var(--g-bar-v)]'" :style="{ height: `${h}%`, '--gd': `${500 + i * 90}ms` }" data-grow-y />
        </div>
      </div>
    </div>
  </div>
</template>
