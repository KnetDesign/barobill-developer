<script setup lang="ts">
/** r22 · 02 카드 통일 스타일(사용자 시안 2026-12-23): 업무 시스템 창(사이드 메뉴 + 표) · 한 줄이 떠오름 · 처리 단계 카드(아이콘 2개 + 완료 체크). 1em ≈ 카드 폭/40. */
import type { R22FrontSpec } from './IllustR22Front.vue'
export interface R22Spec {
  app: string
  menu: string[]
  active: number
  title: string
  sub: string
  cols: [string, string, string, string]
  rows: [string, string, string, string?][]
  hi: number
  steps: [{ icon: string, label: string }, { icon: string, label: string }]
  front?: R22FrontSpec
  toast?: string
  calendar?: boolean
}
withDefaults(defineProps<{ spec: R22Spec, ratio?: number, units?: number, label?: string, w?: number }>(), { ratio: 310 / 194, units: 40, label: '', w: 310 })
</script>

<template>
  <div class="relative size-full overflow-hidden">
    <IllustStage :ratio="ratio" :units="units" :label="label || spec.title">
      <!-- 창 -->
      <div class="r22-win absolute top-[11%] left-[4%] h-[110%] w-[100%] overflow-hidden rounded-[1.6em] border border-[#e9edf3] bg-white">
        <div class="flex h-full">
          <!-- 사이드 메뉴 -->
          <div class="w-[22%] shrink-0 border-r border-[#eef1f5] bg-[#f8f9fb] px-[1em] pt-[1.3em]">
            <div class="flex items-center gap-[0.6em]"><i class="size-[1.6em] rounded-[0.45em] bg-[#2b3445]" /><span class="text-[0.8em] font-bold whitespace-nowrap text-[#1f2633]">{{ spec.app }}</span></div>
            <div class="mt-[1.3em] space-y-[0.45em]">
              <div v-for="(m, i) in spec.menu" :key="i" class="flex items-center gap-[0.6em] rounded-[0.7em] px-[0.7em] py-[0.55em]" :class="i === spec.active ? 'bg-white ring-1 ring-[#e3e8f0] shadow-[0_0.2em_0.6em_-0.2em_rgba(30,40,60,0.12)]' : ''">
                <i class="size-[0.75em] rounded-[0.2em]" :class="i === spec.active ? 'bg-primary' : 'bg-[#dfe3ea]'" />
                <span class="text-[0.7em] whitespace-nowrap" :class="i === spec.active ? 'font-semibold text-[#1f2633]' : 'text-[#9aa2b1]'">{{ m }}</span>
              </div>
            </div>
          </div>
          <!-- 본문 표 -->
          <div class="min-w-0 flex-1 px-[1.6em] pt-[1.2em]">
            <div class="text-[1.15em] font-bold whitespace-nowrap text-[#1f2633]">{{ spec.title }}</div>
            <div class="mt-[0.2em] text-[0.62em] whitespace-nowrap text-[#9aa2b1]">{{ spec.sub }}</div>
            <div v-if="spec.calendar" class="mt-[0.9em] grid grid-cols-7 gap-[0.45em]">
              <span v-for="d in ['일', '월', '화', '수', '목', '금', '토']" :key="d" class="text-center text-[0.6em] text-[#a3abb9]">{{ d }}</span>
              <div v-for="d in 21" :key="d" class="relative h-[2.6em] rounded-[0.55em]" :class="d === 11 ? 'bg-white ring-[0.14em] ring-primary shadow-[0_0.5em_1em_-0.4em_rgba(41,98,255,0.5)]' : 'bg-[#f6f7fa]'">
                <span class="absolute top-[0.3em] left-[0.45em] text-[0.6em] font-semibold" :class="d === 11 ? 'text-primary' : 'text-[#9aa2b1]'">{{ 13 + d }}</span>
                <span v-if="d === 11" class="r22-ic absolute right-[0.3em] bottom-[0.3em] left-[0.3em] rounded-[0.3em] text-center text-[0.5em] leading-[1.6em] font-semibold text-white">예약 확정</span>
                <i v-else-if="d % 5 === 2" class="absolute right-[0.4em] bottom-[0.45em] left-[0.4em] h-[0.35em] rounded-full bg-[#dfe5ee]" />
              </div>
            </div>
            <div v-else class="r22-tbl mt-[0.8em] text-[0.68em]">
              <div class="r22-row border-b border-[#eef1f5] pb-[0.6em] text-[0.92em] text-[#a3abb9]"><span>{{ spec.cols[0] }}</span><span>{{ spec.cols[1] }}</span><span class="text-right">{{ spec.cols[2] }}</span><span class="text-center">{{ spec.cols[3] }}</span></div>
              <template v-for="(r, i) in spec.rows" :key="i">
                <div v-if="i === spec.hi" class="r22-row r22-lift relative z-10 -mx-[2.4em] my-[-0.1em] rounded-[1.1em] border border-[#e6eaf1] bg-white px-[2.4em] py-[1.5em]">
                  <span class="font-mono font-medium text-[#1f2633]">{{ r[0] }}</span><span class="font-semibold text-[#1f2633]">{{ r[1] }}</span><span class="text-right font-mono text-[1.3em] leading-none font-bold text-[#111827]">{{ r[2] }}</span>
                  <span class="text-center"><span v-if="r[3]" class="rounded-[0.4em] bg-[#eaf0ff] px-[0.5em] py-[0.15em] text-[0.85em] font-semibold whitespace-nowrap text-primary">{{ r[3] }}</span></span>
                </div>
                <div v-else class="r22-row border-b border-[#eef1f5] py-[0.95em]" :style="{ opacity: i > spec.hi ? Math.max(0.35, 1 - (i - spec.hi) * 0.22) : 1 }">
                  <span class="font-mono text-[#5b6578]">{{ r[0] }}</span><span class="text-[#3a4252]">{{ r[1] }}</span><span class="text-right font-mono text-[#3a4252]">{{ r[2] }}</span>
                  <span class="text-center"><span v-if="r[3]" class="rounded-[0.4em] bg-[#eaf0ff] px-[0.5em] py-[0.15em] text-[0.85em] font-semibold whitespace-nowrap text-primary">{{ r[3] }}</span></span>
                </div>
              </template>
            </div>
          </div>
        </div>
      </div>
      <!-- 설계 레퍼런스의 앞 카드(형태는 화면설계서 그대로) -->
      <IllustR22Front v-if="spec.front" :f="spec.front" />
      <div v-if="spec.toast" class="absolute top-[5%] right-[3.5%] flex items-center gap-[0.6em] rounded-[0.9em] bg-[#1d2433] px-[0.9em] py-[0.6em] shadow-[0_0.8em_1.6em_-0.6em_rgba(16,24,40,0.5)]"><span class="r22-ic grid size-[1.6em] place-items-center rounded-[0.45em] text-white"><UIcon name="i-tabler-api" class="size-[0.9em]" /></span><span class="text-[0.66em] font-semibold whitespace-nowrap text-white">{{ spec.toast }}</span><span class="grid size-[1.2em] place-items-center rounded-full bg-primary text-white"><UIcon name="i-tabler-check" class="size-[0.75em] [&_path]:stroke-[3]" /></span></div>
      <!-- 처리 단계 카드 -->
      <div v-if="!spec.front" class="r22-lift absolute right-[3%] bottom-[4%] w-[42%] rounded-[1.4em] border border-[#e6eaf1] bg-white px-[1.1em] py-[1em]">
        <div class="relative space-y-[0.85em]">
          <i class="absolute top-[2.2em] left-[1.1em] h-[1.2em] w-px bg-[#d9dfe8]" />
          <div class="flex items-center gap-[0.8em]"><span class="r22-ic grid size-[2.2em] shrink-0 place-items-center rounded-[0.65em] text-white"><UIcon :name="spec.steps[0].icon" class="size-[1.1em]" /></span><span class="text-[0.8em] font-semibold whitespace-nowrap text-[#1f2633]">{{ spec.steps[0].label }}</span></div>
          <div class="flex items-center gap-[0.8em]"><span class="grid size-[2.2em] shrink-0 place-items-center rounded-[0.65em] bg-[#f1f3f7] text-[#5b6578]"><UIcon :name="spec.steps[1].icon" class="size-[1.1em]" /></span><span class="text-[0.8em] font-semibold whitespace-nowrap text-[#1f2633]">{{ spec.steps[1].label }}</span><span class="ml-auto grid size-[1.3em] shrink-0 place-items-center rounded-full bg-primary text-white"><UIcon name="i-tabler-check" class="size-[0.8em] [&_path]:stroke-[3]" /></span></div>
        </div>
      </div>
    </IllustStage>
  </div>
</template>

<style scoped>
.r22-win { box-shadow: 0 1.2em 3em -1.6em rgba(30, 41, 59, 0.18); mask-image: linear-gradient(to right, #000 88%, transparent 100%), linear-gradient(to bottom, #000 70%, transparent 96%); mask-composite: intersect; -webkit-mask-composite: source-in; }
.r22-row { display: grid; grid-template-columns: 1.25fr 1fr 1fr 0.9fr; align-items: center; gap: 0.6em; white-space: nowrap; }
.r22-lift { box-shadow: 0 1.4em 2.8em -1em rgba(30, 41, 59, 0.22), 0 0.2em 0.6em -0.2em rgba(30, 41, 59, 0.08); }
.r22-ic { background: linear-gradient(145deg, #5b8bff 0%, #2962ff 55%, #1e4fd8 100%); box-shadow: 0 0.5em 1em -0.4em rgba(41, 98, 255, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.35); }
</style>
