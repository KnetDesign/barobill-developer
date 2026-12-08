<script setup lang="ts">
/** WHY 카드 '화면 조각' — Sky 레시피: 그라디언트 면 위 ① 유지율 큰 수치+눈금 링 ② 코드 창+API 칩 ③ 흰 비교 카드 */
const props = defineProps<{ kind: string; metric?: string; label?: string; note?: string }>()
const ticks = Array.from({ length: 36 }, (_, i) => i)
const on = (i: number) => i < Math.round(36 * 0.933)
void props
</script>

<template>
  <div v-reveal class="g-panel relative grid aspect-[2/1] place-items-center overflow-hidden px-6 md:aspect-[6/5]" aria-hidden="true">
    <!-- ① 유지율 -->
    <div v-if="kind === 'stability'" class="relative grid size-[200px] place-items-center md:size-[220px]">
      <svg viewBox="0 0 200 200" class="absolute inset-0 -rotate-90">
        <g v-for="i in ticks" :key="i" :transform="`rotate(${i * 10} 100 100)`"><line x1="100" y1="8" x2="100" y2="26" stroke="white" stroke-width="5" stroke-linecap="round" :stroke-opacity="on(i) ? 0.95 : 0.25" data-pop :style="{ '--pd': `${200 + i * 18}ms` }" /></g>
      </svg>
      <div class="text-center text-white" data-pop style="--pd: 500ms">
        <p class="l-num text-[48px] font-extrabold leading-none tracking-[-0.04em] drop-shadow-[0_4px_16px_rgba(20,60,180,.35)]">{{ metric }}</p>
        <p class="mt-2 text-[12px] font-semibold opacity-90">{{ label }}</p>
        <p class="mt-1 text-[10px] opacity-70">{{ note }}</p>
      </div>
    </div>
    <!-- ② 코드 창 + API 칩 -->
    <div v-else-if="kind === 'integration'" class="relative w-[78%] max-w-[260px] translate-y-[10%]">
      <span class="g-node absolute -top-12 right-2 z-10 !gap-1.5 !px-2.5 !py-1.5 text-[11px] font-bold l-ink" data-pop style="--pd: 450ms"><span class="g-icon !size-5 !rounded-[5px]"><UIcon name="i-tabler-api" class="size-3" /></span>REST API</span>
      <span class="g-node absolute -left-8 top-6 z-10 !gap-1.5 !px-2.5 !py-1.5 text-[11px] font-bold l-ink" data-pop style="--pd: 600ms"><span class="g-icon !size-5 !rounded-[5px]"><UIcon name="i-tabler-file-text" class="size-3" /></span>Docs</span>
      <span class="g-node absolute -bottom-3 -left-4 z-10 !gap-1.5 !px-2.5 !py-1.5 text-[11px] font-bold l-ink" data-pop style="--pd: 750ms"><span class="g-icon !size-5 !rounded-[5px] !bg-[#8fa3c7]"><UIcon name="i-tabler-brackets" class="size-3" /></span>SOAP API</span>
      <LabGWindow tab="tax_invoice.py" data-pop style="--pd: 200ms">
        <div class="space-y-2.5 px-4 py-4">
          <p class="flex gap-2"><span class="g-bar g-c w-24" /></p>
          <p class="flex gap-2"><span class="g-bar g-k w-9" /><span class="g-bar g-v w-20" /></p>
          <p class="flex gap-2"><span class="g-bar g-v w-12" /><span class="g-bar g-f w-24" /></p>
          <p class="flex gap-2 pl-3"><span class="g-bar g-s w-28" /></p>
          <p class="flex gap-2"><span class="g-bar g-k w-9" /><span class="g-bar g-v w-16" /></p>
        </div>
      </LabGWindow>
    </div>
    <!-- ③ 비용 비교 카드 -->
    <div v-else class="g-win w-[82%] max-w-[270px] p-5" data-pop style="--pd: 150ms">
      <p class="text-[11px] l-ink-3">기본료 · 도입비 · 유지보수비</p>
      <div class="mt-4 space-y-3.5">
        <div v-for="(b, j) in [{ t: '바로빌', w: 22 }, { t: 'A사', w: 74 }, { t: 'B사', w: 96 }]" :key="b.t" class="flex items-center gap-3">
          <span class="w-10 text-[11px] font-bold" :class="j === 0 ? 'text-[#2f6df0]' : 'l-ink-3'">{{ b.t }}</span>
          <span class="flex h-5 flex-1 items-center gap-2"><span class="block h-full rounded-[5px]" :class="j === 0 ? 'g-hi' : 'bg-[var(--g-bar-c)]'" :style="{ width: `${b.w}%`, '--gd': `${300 + j * 120}ms` }" data-grow /><span v-if="j === 0" class="text-[11px] font-extrabold text-[#2f6df0]">0원</span></span>
        </div>
      </div>
    </div>
  </div>
</template>
