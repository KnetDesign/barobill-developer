<script setup lang="ts">
/**
 * 레퍼런스 3 스타일(사용자 2026-12-22, Watchlist 온보딩 카드) — 상품 카드 이미지.
 * 원칙: 연회색 판 + 옅은 파스텔 광원 · 장면은 카드 가장자리에서 잘려 '확대 컷'처럼 · 주인공은 기울어진 파란 그라데이션 태그 하나
 * · 커서 + 이름표로 '사람이 쓰는 중' 느낌 · 실제 단어 라벨(스켈레톤 최소화).
 * variant: chips(칩 목록 위로 태그) · bars(막대 차트 + 툴팁 + 커서) · tag(점 격자 + 놓을 자리 + 사람들)
 */
import type { R3Scene } from './types'

const props = withDefaults(defineProps<{ label: string, scene: R3Scene, units?: number }>(), { units: 30 })
/** 틀마다 기본 위치 — 데이터에는 단어만 적으면 되게 */
const tagAt = computed(() => props.scene.tag?.at ?? ({ chips: 'top-[44%] left-[28%]', bars: 'top-[8%] left-[8%]', tag: 'top-[24%] left-[24%]' })[props.scene.variant])
const barTop = (v: number) => 84 - 54 * v / 100
const n = computed(() => props.scene.bars?.length ?? 7)
const hlX = computed(() => 3 + ((props.scene.hl ?? 0) + 0.5) * 94 / n.value)
/** 오른쪽 끝 막대면 툴팁을 막대 왼쪽으로 뒤집어 잘리지 않게 */
const flip = computed(() => (props.scene.hl ?? 0) >= n.value - 3)
const tipStyle = computed(() => props.scene.variant === 'bars' && !props.scene.tooltip?.at ? { left: `${hlX.value + (flip.value ? -2 : 2)}%`, top: `${barTop(props.scene.bars![props.scene.hl ?? 0]!) - 9}%`, transform: flip.value ? 'translateX(-100%)' : undefined } : undefined)
const cursorAt = computed(() => props.scene.cursor?.at ?? ({ chips: 'top-[66%] left-[70%]', bars: '', tag: 'top-[70%] left-[52%]' })[props.scene.variant])
const cursorStyle = computed(() => props.scene.variant === 'bars' && !props.scene.cursor?.at ? { left: `${hlX.value + ((props.scene.hl ?? 0) === n.value - 1 ? -12 : 1)}%`, top: `${barTop(props.scene.bars![props.scene.hl ?? 0]!) + 5}%` } : undefined)
</script>

<template>
  <div class="r3 relative size-full overflow-hidden">
    <IllustStage :label="label" :ratio="scene.ratio ?? 1.6" :units="units">
      <!-- 칩 목록 -->
      <template v-if="scene.variant === 'chips'">
        <div class="absolute inset-x-0 top-[14%] flex flex-col gap-[0.75em]">
          <div v-for="(row, i) in scene.rows" :key="i" class="flex gap-[0.6em] whitespace-nowrap" :style="{ transform: `translateX(${[-1.6, -4.2, -0.6, -3.4][i % 4]}em)` }">
            <span v-for="(c, j) in row" :key="j" class="r3-chip inline-flex items-center gap-[0.5em] rounded-[0.75em] bg-white px-[0.95em] py-[0.62em]">
              <UIcon :name="c.icon" class="size-[1.15em] text-[#5b6578]" />
              <span class="text-[0.875em] font-medium text-[#3a4252]">{{ c.label }}</span>
            </span>
          </div>
        </div>
      </template>

      <!-- 막대 차트 -->
      <template v-else-if="scene.variant === 'bars'">
        <div class="absolute inset-x-[4%] top-[30%] border-t border-dashed border-[#b9cdf8]" />
        <div class="absolute inset-x-[3%] bottom-[16%] top-[30%] flex items-end gap-[4.6%]">
          <div v-for="(v, i) in scene.bars" :key="i" class="relative flex h-full flex-1 flex-col justify-end">
            <div class="rounded-[0.45em]" :class="scene.hlAll || i === scene.hl ? 'r3-bar-hl' : 'r3-bar'" :style="{ height: `${v}%` }" />
            <span class="absolute -bottom-[1.6em] left-1/2 -translate-x-1/2 text-[0.6875em] font-medium tabular-nums" :class="scene.hlAll || i === scene.hl ? 'text-[#3a4252] font-semibold' : 'text-[#a3adc0]'">{{ scene.ticks?.[i] ?? String(i + 1).padStart(2, '0') }}</span>
          </div>
        </div>
      </template>

      <!-- 점 격자 + 놓을 자리 + 사람들 -->
      <template v-else-if="scene.variant === 'tag'">
        <div class="r3-dots absolute inset-0" />
        <div class="absolute top-[34%] left-[52%] h-[22%] w-[38%] -rotate-[4deg] rounded-[0.8em] border-[0.12em] border-dashed border-[#9aa6bd] bg-[repeating-linear-gradient(120deg,#e9edf5_0_0.7em,transparent_0.7em_1.4em)]"><span v-if="scene.target" class="absolute right-[0.6em] bottom-[0.45em] rounded-[0.35em] bg-white/90 px-[0.55em] py-[0.15em] text-[0.6875em] font-semibold text-[#5b6578]">{{ scene.target }}</span></div>
        <span class="r3-chip absolute top-[26%] left-[10%] grid size-[2.2em] place-items-center rounded-full bg-white"><UIcon name="i-tabler-grip-vertical" class="size-[1.1em] text-[#5b6578]" /></span>
        <div v-if="scene.steps" class="r3-chip absolute top-[66%] left-[6%] flex items-center gap-[0.4em] rounded-full bg-white p-[0.35em]">
          <template v-for="(st, i) in scene.steps" :key="i">
            <span class="inline-flex items-center gap-[0.35em] rounded-full px-[0.7em] py-[0.38em] text-[0.75em] font-semibold whitespace-nowrap" :class="st.cur ? 'bg-primary text-white' : st.done ? 'bg-[#e8efff] text-primary' : 'bg-[#f1f3f7] text-[#8a95aa]'">
              <UIcon :name="st.done ? 'i-tabler-check' : st.cur ? 'i-tabler-clock' : 'i-tabler-circle-dashed'" class="size-[1.05em]" />{{ st.label }}
            </span>
            <UIcon v-if="i < scene.steps.length - 1" name="i-tabler-chevron-right" class="size-[0.9em] text-[#b6bfcf]" />
          </template>
        </div>
        <div v-if="scene.people" class="r3-chip absolute top-[64%] left-[12%] flex items-center gap-[0.35em] rounded-full bg-white p-[0.4em] pr-[0.5em]">
          <span v-for="(p, i) in scene.people" :key="i" class="grid size-[2.3em] place-items-center rounded-full text-[0.8125em] font-bold text-white ring-[0.15em] ring-white" :class="p.tone ?? 'bg-[#8b97ab]'">{{ p.initial }}</span>
          <span class="grid size-[2.3em] place-items-center rounded-full border border-dashed border-[#c4ccda] text-[#5b6578]"><UIcon name="i-tabler-plus" class="size-[1.1em]" /></span>
        </div>
      </template>

      <!-- 툴팁(막대 위 이름표) -->
      <span v-if="scene.tooltip" class="r3-tip absolute inline-flex items-center gap-[0.45em] rounded-[0.4em] px-[0.75em] py-[0.32em] text-[0.75em] font-semibold whitespace-nowrap text-white" :class="scene.tooltip.at" :style="tipStyle">
        <i class="block size-[0.45em] rounded-full bg-white" />{{ scene.tooltip.label }}
      </span>

      <!-- 주인공: 기울어진 그라데이션 태그 -->
      <span v-if="scene.tag" class="r3-tag absolute inline-flex items-center gap-[0.6em] rounded-[0.8em] px-[1.2em] py-[0.75em] text-white" :class="tagAt" :style="{ transform: `rotate(${scene.tag.rotate ?? -8}deg)` }">
        <UIcon :name="scene.tag.icon" class="size-[1.35em]" />
        <span class="text-[1.0625em] font-semibold whitespace-nowrap">{{ scene.tag.label }}</span>
      </span>

      <!-- 선택 표시 -->
      <span v-if="scene.check" class="absolute top-[7%] right-[5%] grid size-[2em] place-items-center rounded-full bg-primary text-white ring-[0.2em] ring-white"><UIcon name="i-tabler-check" class="size-[1.15em] [&_path]:stroke-[3]" /></span>

      <!-- 커서 + 이름표 -->
      <span v-if="scene.cursor" class="absolute" :class="cursorAt" :style="cursorStyle">
        <svg viewBox="0 0 24 24" class="size-[1.9em] drop-shadow-[0_0.15em_0.25em_rgb(41_98_255/.35)]" aria-hidden="true"><path d="M4 3l16 7.5-7 1.8L9.5 20z" :fill="scene.cursor.tone === 'violet' ? '#6d3cff' : '#2962ff'" stroke="white" stroke-width="1.4" stroke-linejoin="round" /></svg>
        <span class="absolute top-[1.5em] left-[1.4em] rounded-[0.35em] px-[0.7em] py-[0.3em] text-[0.8125em] font-semibold whitespace-nowrap text-white" :class="scene.cursor.tone === 'violet' ? 'bg-[#6d3cff]' : 'bg-primary'">{{ scene.cursor.label }}</span>
      </span>
    </IllustStage>
  </div>
</template>

<style>
.r3 {
  background:
    radial-gradient(55% 60% at 15% 0%, rgb(186 200 255 / .45), transparent 70%),
    radial-gradient(50% 55% at 90% 5%, rgb(190 240 255 / .5), transparent 70%),
    #f5f7fa;
}
.r3-chip { box-shadow: 0 0 0 1px rgb(16 24 64 / .05), 0 0.15em 0.4em rgb(16 24 64 / .05), 0 0.5em 1.2em -0.4em rgb(16 24 64 / .08); }
.r3-bar { background: #fff; box-shadow: 0 0 0 1px rgb(16 24 64 / .05), 0 0.3em 0.8em -0.3em rgb(16 24 64 / .08); }
.r3-bar-hl { background: linear-gradient(180deg, #5b7cff 0%, #5fb4ff 100%); box-shadow: 0 0.8em 1.8em -0.4em rgb(41 98 255 / .45); }
.r3-tag { background: linear-gradient(100deg, #4f6bff 0%, #5fb8ff 100%); box-shadow: inset 0 1px 0 rgb(255 255 255 / .35), 0 1.2em 2.2em -0.6em rgb(41 98 255 / .5), 0 0.3em 0.6em rgb(41 98 255 / .2); }
.r3-tip { background: linear-gradient(180deg, #5b7cff, #4a6bff); box-shadow: 0 0.4em 0.9em -0.3em rgb(41 98 255 / .45); }
.r3-dots { background: radial-gradient(circle at 1px 1px, rgb(16 24 64 / .12) 1.1px, transparent 1.4px) 0 0 / 1.6em 1.6em; mask: linear-gradient(180deg, transparent, #000 25%, #000 80%, transparent); }
</style>
