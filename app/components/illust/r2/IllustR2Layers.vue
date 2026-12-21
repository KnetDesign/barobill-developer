<script setup lang="ts">
/**
 * 레퍼런스 2 스타일 장면을 데이터로 그리는 공통 틀 — 상품마다 카드 장면을 같은 부품·같은 톤으로 맞춘다.
 * 좌표는 캔버스 기준 %(at은 Tailwind 위치 클래스), 화살표는 160×100 좌표(16:10 그대로라 머리가 찌그러지지 않음).
 */
import type { R2Layer } from './types'

const props = defineProps<{ label: string, layers: R2Layer[] }>()
const toneBg: Record<string, string> = { blue: 'bg-[#e8efff] text-primary', green: 'bg-[#e3f6ee] text-[#16865a]', red: 'bg-[#fdeaed] text-[#d2384d]', amber: 'bg-[#fdf2df] text-[#b8730a]', gray: 'bg-[#eef1f6] text-[#7a869c]', navy: 'bg-[#e2e8f7] text-[#17307a]', yellow: 'bg-[#fee500] text-[#3b1e1e]' }
const tileBg: Record<string, string> = { blue: 'r2-blue text-white', navy: 'r2-navy text-white', green: 'r2-green text-white', yellow: 'bg-gradient-to-b from-[#ffe94d] to-[#fbd400] text-[#3b1e1e]', white: 'bg-white text-primary', red: 'bg-gradient-to-b from-[#ff7a8c] to-[#ef4459] text-white', amber: 'bg-gradient-to-b from-[#ffc65c] to-[#f59e0b] text-white', gray: 'bg-white text-[#7a869c]' }
/** 화살표 머리 — 마지막 제어점 → 끝점 방향으로 삼각형 */
function head(d: string) {
  const n = d.match(/-?\d+(\.\d+)?/g)!.map(Number)
  const [x, y] = [n[n.length - 2]!, n[n.length - 1]!]
  const [px, py] = [n[n.length - 4]!, n[n.length - 3]!]
  const a = Math.atan2(y - py, x - px); const L = 5; const W = 3.2
  const bx = x - Math.cos(a) * L; const by = y - Math.sin(a) * L
  const p1 = [bx + Math.sin(a) * W, by - Math.cos(a) * W]; const p2 = [bx - Math.sin(a) * W, by + Math.cos(a) * W]
  return `M ${x + Math.cos(a) * 1.2} ${y + Math.sin(a) * 1.2} L ${p1[0]} ${p1[1]} L ${p2[0]} ${p2[1]} Z`
}
/** 표 오른쪽 값 — 스켈레톤만 있으면 무슨 화면인지 안 읽혀서 가상의 금액을 섞는다(실제 단가 아님) */
const amounts = ['1,250,000', '840,000', '3,120,000', '562,000', '2,080,000', '96,000']
const sorted = computed(() => props.layers.map((l, i) => ({ l, i })).sort((a, b) => (a.l.z ?? 0) - (b.l.z ?? 0)))

/**
 * 자동 구도 — 장면 전체(그림자 제외 실제 요소 + 화살표 선)의 외곽을 재서 캔버스 가운데로 옮기고,
 * 좌우 8% · 상하 11% 여백 안에 꽉 차게(최대 1.18배) 키운다. 카드마다 쏠림·빈 공간이 생기지 않게 하는 공통 기준.
 */
const scene = ref<HTMLElement>()
const fit = ref('')
function measure() {
  const el = scene.value
  const canvas = el?.parentElement
  if (!el || !canvas) return
  el.style.transform = 'none'
  const c = canvas.getBoundingClientRect()
  if (!c.width) return
  let x0 = Infinity; let y0 = Infinity; let x1 = -Infinity; let y1 = -Infinity
  el.querySelectorAll<Element>('*').forEach((n) => {
    if (n.matches('svg.r2-arrow, svg.r2-arrow *:not(.r2-line), [data-nofit], [data-nofit] *')) return
    const r = n.getBoundingClientRect()
    if (r.width < 1 && r.height < 1) return
    x0 = Math.min(x0, r.left); y0 = Math.min(y0, r.top); x1 = Math.max(x1, r.right); y1 = Math.max(y1, r.bottom)
  })
  if (!Number.isFinite(x0)) return
  const bw = x1 - x0; const bh = y1 - y0
  const s = Math.min((c.width * 0.84) / bw, (c.height * 0.78) / bh, 1.18)
  const cx = (x0 + x1) / 2 - c.left; const cy = (y0 + y1) / 2 - c.top
  fit.value = `translate(${c.width / 2 - s * cx}px, ${c.height / 2 - s * cy}px) scale(${s})`
  el.style.transform = fit.value
}
let ro: ResizeObserver | undefined
onMounted(async () => {
  await nextTick()
  await document.fonts?.ready
  measure()
  ro = new ResizeObserver(() => measure())
  if (scene.value?.parentElement) ro.observe(scene.value.parentElement)
})
onBeforeUnmount(() => ro?.disconnect())
</script>

<template>
  <IllustR2Stage :label="label">
    <div ref="scene" class="absolute inset-0 origin-top-left" :style="{ transform: fit || undefined }">
    <template v-for="{ l, i } in sorted" :key="i">
      <svg v-if="l.kind === 'arrow'" viewBox="0 0 160 100" class="r2-arrow absolute inset-0 size-full overflow-visible" fill="none" aria-hidden="true">
        <path class="r2-line" :d="l.d" stroke="#2962ff" stroke-width="1.6" stroke-linecap="round" :stroke-dasharray="l.dashed ? '2.6 2.4' : undefined" />
        <path v-if="l.head !== false" :d="head(l.d)" fill="#2962ff" stroke="#2962ff" stroke-width="0.5" stroke-linejoin="round" />
      </svg>
      <div v-else class="absolute isolate" :class="l.at">
        <!-- 창 -->
        <IllustR2Window v-if="l.kind === 'window'" :title="l.title" :icon="l.icon" :tag="l.tag" tag-tone="accent" :plate="l.plate">
          <ul v-if="l.rows" class="px-[1em] py-[0.45em]">
            <li v-for="(r, j) in l.rows" :key="j" class="flex items-center gap-[0.6em] rounded-[0.6em] border-b border-[#f1f3f8] py-[0.5em] last:border-0" :class="[r.hl && l.rows.filter(x => x.hl).length === 1 ? 'r2-lift relative z-10 -mx-[1.5em] border-0 bg-white px-[1.5em] py-[0.62em]' : r.hl ? '-mx-[0.5em] bg-[#eef4ff] px-[0.5em] ring-1 ring-[#b9cffb]' : '-mx-[0.5em] px-[0.5em]', r.dim ? 'opacity-45' : '']">
              <span class="size-[0.95em] shrink-0 rounded-[0.3em]" :class="r.hl ? 'r2-blue' : 'bg-[#e8eefb]'" />
              <span v-if="r.label" class="text-[0.625em] font-bold whitespace-nowrap text-[#1b2333]">{{ r.label }}</span>
              <IllustR2Bar v-else :w="`${(r.w ?? 50) * 0.5}%`" :tone="r.hl ? 'blue' : 'soft'" />
              <span v-if="r.pill" class="ml-auto rounded-full px-[0.6em] py-[0.15em] text-[0.625em] font-bold whitespace-nowrap" :class="toneBg[r.pill[1]]">{{ r.pill[0] }}</span>
              <IllustR2Bar v-else-if="l.noValues" w="20%" tone="line" class="ml-auto" />
              <span v-else class="ml-auto text-[0.625em] font-semibold whitespace-nowrap tabular-nums" :class="r.hl ? 'text-[#1b2333]' : 'text-[#9aa6bd]'">{{ amounts[j % amounts.length] }}</span>
            </li>
          </ul>
          <div v-if="l.fields" class="space-y-[0.55em] px-[1em] py-[0.85em]">
            <div v-for="(f, j) in l.fields" :key="j">
              <IllustR2Bar v-if="!f.label" w="28%" tone="gray" h="0.32em" />
              <p v-else class="text-[0.625em] font-semibold text-[#8a95aa]">{{ f.label }}</p>
              <div class="mt-[0.3em] flex h-[1.9em] items-center rounded-[0.45em] bg-[#f7f9fd] px-[0.6em] ring-1" :class="f.active ? 'ring-2 ring-primary' : f.ok ? 'ring-[#7fd8b1] bg-[#f1fbf6]' : 'ring-[#e6ebf5]'">
                <span v-if="f.text" class="text-[0.625em] font-semibold text-[#1b2333]">{{ f.text }}</span>
                <IllustR2Bar v-else :w="`${f.w ?? 50}%`" :tone="f.active ? 'blue' : 'soft'" h="0.38em" />
                <UIcon v-if="f.ok" name="i-tabler-circle-check-filled" class="ml-auto size-[1.1em] text-[#10b981]" />
                <i v-if="f.active" class="ml-[0.15em] block h-[1em] w-[0.1em] bg-primary" />
              </div>
            </div>
          </div>
          <ul v-if="l.toggles" class="space-y-[0.2em] px-[1em] py-[0.6em]">
            <li v-for="(on, j) in l.toggles" :key="j" class="flex items-center gap-[0.6em] py-[0.4em]">
              <span class="size-[1.5em] shrink-0 rounded-[0.4em] bg-[#eef3ff]" /><IllustR2Bar :w="`${40 + (j % 2) * 15}%`" tone="soft" />
              <span class="ml-auto flex h-[1.15em] w-[2.1em] items-center rounded-full p-[0.15em]" :class="on ? 'r2-blue justify-end' : 'bg-[#dfe4ee]'"><i class="block size-[0.85em] rounded-full bg-white" /></span>
            </li>
          </ul>
          <div v-if="l.stats" class="grid gap-[0.5em] px-[1em] pt-[0.9em] pb-[0.4em]" :style="{ gridTemplateColumns: `repeat(${l.stats.length}, 1fr)` }">
            <div v-for="(t, j) in l.stats" :key="j" class="rounded-[0.6em] p-[0.6em] ring-1 ring-[#e8edf7]" :class="t === 'red' ? 'bg-[#fff3f5] ring-[#fac7cf]' : 'bg-[#f8faff]'">
              <IllustR2Bar w="50%" tone="gray" h="0.3em" />
              <IllustR2Bar w="80%" :tone="t === 'red' ? 'red' : t === 'blue' ? 'primary' : 'soft'" h="0.6em" class="mt-[0.45em]" />
            </div>
          </div>
          <div v-if="l.button" class="px-[1em] pt-[0.3em] pb-[0.9em]"><span class="r2-blue block rounded-[0.55em] py-[0.5em] text-center text-[0.6875em] font-bold text-white">{{ l.button }}</span></div>
        </IllustR2Window>
        <!-- 세금계산서 (묶음) -->
        <div v-else-if="l.kind === 'invoice'" class="relative">
          <template v-if="l.stack">
            <div class="absolute inset-x-[10%] -top-[1.3em] h-[4em] rounded-[0.9em] bg-[#d9e4fc]" />
            <div class="r2-shadow-sm absolute inset-x-[5%] -top-[0.65em] h-[4em] rounded-[0.9em] bg-[#f1f5ff] ring-1 ring-[#dfe7fa]" />
          </template>
          <IllustR2Invoice class="relative" />
          <span v-if="l.stack" class="r2-blue r2-shadow-sm absolute -top-[1.2em] -right-[1.1em] grid h-[2.2em] min-w-[2.2em] place-items-center rounded-full px-[0.5em] text-[0.8125em] font-extrabold text-white ring-[0.15em] ring-white">{{ l.stack }}</span>
        </div>
        <!-- 영수증 -->
        <div v-else-if="l.kind === 'receipt'" class="r2-shadow relative rounded-t-[0.8em] bg-white px-[1em] pt-[1em] pb-[1.4em] [mask:linear-gradient(#000_0_0)_top/100%_calc(100%-0.6em)_no-repeat,radial-gradient(circle_at_50%_100%,transparent_0.32em,#000_0.34em)_bottom/0.9em_0.62em_repeat-x]">
          <div class="flex flex-col items-center"><span class="r2-blue grid size-[1.9em] place-items-center rounded-full text-white"><UIcon name="i-tabler-receipt" class="size-[1.1em]" /></span><IllustR2Bar w="46%" tone="blue" class="mt-[0.6em]" /></div>
          <div class="mt-[0.8em] space-y-[0.5em] border-t border-dashed border-[#dfe4ee] pt-[0.7em]"><div v-for="n in 3" :key="n" class="flex justify-between"><IllustR2Bar w="30%" tone="gray" h="0.32em" /><IllustR2Bar w="26%" tone="line" h="0.32em" /></div></div>
          <div class="mt-[0.7em] flex items-center justify-between border-t border-dashed border-[#dfe4ee] pt-[0.65em]"><IllustR2Bar w="22%" tone="gray" /><IllustR2Bar w="42%" tone="primary" h="0.6em" /></div>
        </div>
        <!-- 문서 -->
        <div v-else-if="l.kind === 'doc'" class="r2-shadow rounded-[0.9em] bg-white p-[0.95em]">
          <div class="flex items-center gap-[0.5em]"><span class="r2-blue grid size-[1.6em] place-items-center rounded-[0.45em] text-white"><UIcon :name="l.icon ?? 'i-tabler-file-text'" class="size-[1em]" /></span><span class="text-[0.75em] font-bold whitespace-nowrap text-[#1b2333]">{{ l.title }}</span></div>
          <div class="mt-[0.75em] space-y-[0.5em]"><div v-for="n in (l.lines ?? 3)" :key="n" class="flex justify-between gap-[1em]"><IllustR2Bar w="28%" tone="gray" h="0.32em" /><IllustR2Bar :w="`${30 + (n % 3) * 12}%`" tone="soft" h="0.32em" /></div></div>
          <div v-if="l.total" class="mt-[0.75em] flex items-center justify-between border-t border-[#eef1f7] pt-[0.6em]"><IllustR2Bar w="22%" tone="gray" /><IllustR2Bar w="38%" tone="primary" h="0.55em" /></div>
        </div>
        <IllustR2Button v-else-if="l.kind === 'button'" :label="l.label" :icon="l.icon" :tone="l.tone" :cursor="l.cursor" />
        <IllustR2Check v-else-if="l.kind === 'check'" class="block w-full" />
        <span v-else-if="l.kind === 'chip'" class="r2-shadow-sm flex items-center gap-[0.5em] rounded-full bg-white py-[0.42em] pr-[1.1em] pl-[0.45em]">
          <span class="r2-blue grid size-[1.6em] place-items-center rounded-full text-white"><UIcon :name="l.icon ?? 'i-tabler-bolt'" class="size-[0.95em]" /></span>
          <span class="text-[0.75em] font-bold whitespace-nowrap text-[#1b2333]">{{ l.label }}</span>
        </span>
        <span v-else-if="l.kind === 'badge'" class="r2-shadow-sm inline-flex items-center gap-[0.3em] rounded-full px-[0.8em] py-[0.32em] text-[0.75em] font-bold whitespace-nowrap ring-[0.15em] ring-white" :class="toneBg[l.tone]"><UIcon v-if="l.icon" :name="l.icon" class="size-[1.1em]" />{{ l.label }}</span>
        <div v-else-if="l.kind === 'tile'" class="r2-shadow relative grid aspect-square place-items-center rounded-[0.9em]" :class="tileBg[l.tone ?? 'blue']">
          <div class="flex flex-col items-center">
            <UIcon v-if="l.icon" :name="l.icon" class="size-[2em]" />
            <span v-if="l.label" class="mt-[0.2em] text-[0.625em] font-extrabold whitespace-nowrap">{{ l.label }}</span>
            <span v-if="l.sub" class="text-[0.5625em] font-semibold opacity-75">{{ l.sub }}</span>
          </div>
          <span v-if="l.badge" class="absolute -top-[0.7em] -right-[0.8em] rounded-full bg-[#ff9f1a] px-[0.55em] py-[0.15em] text-[0.625em] font-extrabold text-white">{{ l.badge }}</span>
        </div>
        <div v-else-if="l.kind === 'person'" class="r2-shadow flex flex-col items-center rounded-[1.1em] bg-white px-[0.9em] pt-[1em] pb-[0.95em]">
          <span class="r2-blue grid size-[2.3em] place-items-center rounded-full text-white"><UIcon :name="l.icon ?? 'i-tabler-user-filled'" class="size-[1.25em]" /></span>
          <span class="mt-[0.45em] text-[0.75em] font-bold whitespace-nowrap text-[#1b2333]">{{ l.title }}</span>
          <IllustR2Button v-if="l.button" :label="l.button" :icon="l.buttonTone === 'green' ? 'i-tabler-check' : undefined" :tone="l.buttonTone ?? 'green'" class="mt-[0.55em] w-full" />
        </div>
        <div v-else-if="l.kind === 'phone'" class="r2-shadow flex h-full flex-col rounded-[1.6em] bg-[#1b2333] p-[0.3em]">
          <div class="flex flex-1 flex-col overflow-hidden rounded-[1.35em] bg-[#f3f6fc] px-[0.7em] pt-[0.9em]">
            <i class="mx-auto block h-[0.45em] w-[2.4em] rounded-full bg-[#1b2333]" />
            <div class="mt-[0.8em] overflow-hidden rounded-[0.8em] bg-white">
              <div class="flex items-center gap-[0.4em] px-[0.7em] py-[0.55em]" :class="l.yellow ? 'bg-[#fee500]' : 'r2-blue text-white'">
                <UIcon :name="l.yellow ? 'i-tabler-message-circle-filled' : 'i-tabler-message-2'" class="size-[1em]" :class="l.yellow ? 'text-[#3b1e1e]' : ''" />
                <span class="text-[0.625em] font-bold whitespace-nowrap" :class="l.yellow ? 'text-[#3b1e1e]' : ''">{{ l.title }}</span>
              </div>
              <div class="space-y-[0.4em] p-[0.7em]"><IllustR2Bar v-for="n in (l.rows ?? 3)" :key="n" :w="`${88 - n * 12}%`" :tone="n === 1 ? 'soft' : 'line'" h="0.34em" /></div>
              <div v-if="l.button" class="px-[0.7em] pb-[0.7em]"><span class="block rounded-[0.45em] bg-[#f1f3f8] py-[0.4em] text-center text-[0.625em] font-bold text-[#1b2333]">{{ l.button }}</span></div>
            </div>
          </div>
        </div>
        <div v-else-if="l.kind === 'calendar'" class="r2-shadow rounded-[1em] bg-white p-[0.8em]">
          <div class="flex items-center gap-[0.45em]"><span class="r2-blue grid size-[1.5em] place-items-center rounded-[0.4em] text-white"><UIcon name="i-tabler-calendar" class="size-[0.9em]" /></span><IllustR2Bar w="36%" tone="soft" /></div>
          <div class="mt-[0.6em] grid grid-cols-7 gap-[0.3em]">
            <span v-for="d in 21" :key="d" class="grid aspect-square place-items-center rounded-[0.35em] text-[0.5625em] font-bold" :class="d === l.hl ? 'r2-blue text-white' : 'bg-[#f4f6fb] text-[#a3adc0]'">{{ d + 9 }}</span>
          </div>
        </div>
        <span v-else-if="l.kind === 'dot'" class="block size-[0.8em] -translate-1/2 rounded-full bg-white ring-[0.2em] ring-primary" />
        <div v-else-if="l.kind === 'card'" class="r2-shadow relative aspect-[1.58] rounded-[0.8em] p-[0.8em] text-white r2-blue">
          <span class="block h-[1.1em] w-[1.5em] rounded-[0.25em] bg-gradient-to-br from-[#ffe9a6] to-[#e3b54a]" />
          <div class="absolute bottom-[0.8em] left-[0.8em] flex gap-[0.4em]"><i v-for="n in 4" :key="n" class="block h-[0.32em] w-[1.1em] rounded-full bg-white/60" /></div>
          <UIcon name="i-tabler-wifi" class="absolute top-[0.8em] right-[0.8em] size-[1em] rotate-90 opacity-80" />
        </div>
        <div v-else-if="l.kind === 'bars'" class="r2-shadow flex h-full items-end gap-[0.5em] rounded-[1em] bg-white px-[1em] pt-[1em] pb-[0.8em]">
          <span v-for="(v, j) in l.values" :key="j" class="block flex-1 rounded-t-[0.35em]" :class="j === l.values.length - 1 ? 'r2-blue' : 'bg-[#c8d8fb]'" :style="{ height: `${v}%` }" />
        </div>
        <div v-else-if="l.kind === 'donut'" class="r2-shadow grid aspect-square place-items-center rounded-full bg-white p-[0.8em]">
          <div class="size-full rounded-full [background:conic-gradient(#2962ff_0_42%,#8db4f7_42%_68%,#cfdcf8_68%_86%,#f7a9b4_86%_100%)] [mask:radial-gradient(circle,transparent_52%,#000_53%)]" />
        </div>
        <div v-else-if="l.kind === 'coupon'" class="r2-shadow overflow-hidden rounded-[1em] bg-white">
          <div class="bg-gradient-to-br from-[#7c5cff] to-[#c25cff] px-[1em] py-[0.9em] text-white"><span class="rounded-full bg-white/25 px-[0.55em] py-[0.1em] text-[0.5625em] font-bold">브랜드 메시지</span><p class="mt-[0.4em] text-[0.875em] leading-[1.25] font-extrabold whitespace-pre-line">{{ l.title }}</p></div>
          <div class="space-y-[0.4em] px-[1em] py-[0.8em]"><IllustR2Bar w="80%" tone="soft" h="0.34em" /><IllustR2Bar w="56%" tone="line" h="0.34em" /><span class="r2-blue mt-[0.6em] block rounded-[0.5em] py-[0.42em] text-center text-[0.625em] font-bold text-white">쿠폰 받기</span></div>
        </div>
        <div v-else-if="l.kind === 'files'" class="flex gap-[0.5em]">
          <span v-for="t in l.types" :key="t" class="r2-shadow-sm grid h-[3.4em] w-[2.8em] place-items-center rounded-[0.5em] bg-white">
            <span class="flex flex-col items-center"><UIcon name="i-tabler-file-filled" class="size-[1.5em]" :class="{ PDF: 'text-[#ef4459]', HWP: 'text-[#2f8cff]', JPG: 'text-[#a35cff]', XLSX: 'text-[#10b981]', DOCX: 'text-primary' }[t] ?? 'text-primary'" /><span class="text-[0.5625em] font-extrabold text-[#5b6578]">{{ t }}</span></span>
          </span>
        </div>
        <!-- 상품별 주인공 사물(4차) — 표 대신 한눈에 상품을 알아보게 -->
        <div v-else-if="l.kind === 'faxmachine'" class="relative pt-[2.6em]">
          <div class="r2-shadow-sm absolute inset-x-[22%] top-0 h-[4em] rounded-t-[0.4em] bg-white px-[0.7em] pt-[0.7em]"><div class="space-y-[0.4em]"><IllustR2Bar w="70%" tone="blue" h="0.36em" /><IllustR2Bar w="88%" tone="line" h="0.3em" /><IllustR2Bar w="60%" tone="line" h="0.3em" /></div></div>
          <div class="r2-shadow relative rounded-[1em] bg-gradient-to-b from-white to-[#eef2fa] p-[0.9em]">
            <div class="mx-auto -mt-[0.2em] mb-[0.7em] h-[0.45em] w-[64%] rounded-full bg-[#1b2333]/80" />
            <div class="flex items-center gap-[0.7em]">
              <div class="r2-navy flex h-[2.6em] flex-1 items-center rounded-[0.5em] px-[0.7em]"><span class="text-[0.6875em] font-bold whitespace-nowrap text-[#9fd0ff] tabular-nums">02-1234-5678</span></div>
              <div class="grid grid-cols-3 gap-[0.25em]"><i v-for="n in 6" :key="n" class="block size-[0.75em] rounded-[0.2em]" :class="n === 6 ? 'r2-blue' : 'bg-[#dfe5f1]'" /></div>
            </div>
            <div class="mt-[0.7em] flex items-center gap-[0.4em]"><i class="block size-[0.45em] rounded-full bg-[#10b981]" /><IllustR2Bar w="40%" tone="gray" h="0.3em" /></div>
          </div>
        </div>
        <div v-else-if="l.kind === 'bubble'" class="relative">
          <div v-for="k in (l.stack ?? 0)" :key="k" class="absolute inset-x-[6%] h-full rounded-[1.2em]" :class="l.tone === 'yellow' ? 'bg-[#fff3a3]' : 'bg-[#d9e4fc]'" :style="{ top: `-${k * 0.55}em`, transform: `scale(${1 - k * 0.06})`, opacity: 1 - k * 0.25 }" />
          <div class="r2-shadow relative overflow-hidden rounded-[1.2em] bg-white">
            <div class="flex items-center gap-[0.5em] px-[0.9em] py-[0.65em]" :class="l.tone === 'yellow' ? 'bg-gradient-to-b from-[#ffe94d] to-[#fbd400] text-[#3b1e1e]' : 'r2-blue text-white'">
              <UIcon :name="l.tone === 'yellow' ? 'i-tabler-message-circle-filled' : 'i-tabler-message-2-filled'" class="size-[1.15em]" />
              <span class="text-[0.75em] font-extrabold whitespace-nowrap">{{ l.title }}</span>
            </div>
            <div class="space-y-[0.45em] px-[0.9em] py-[0.8em]"><IllustR2Bar v-for="n in (l.lines ?? 3)" :key="n" :w="`${92 - n * 14}%`" :tone="n === 1 ? 'soft' : 'line'" h="0.38em" /></div>
            <div v-if="l.button" class="px-[0.9em] pb-[0.85em]"><span class="block rounded-[0.5em] bg-[#f1f3f8] py-[0.45em] text-center text-[0.625em] font-bold text-[#1b2333]">{{ l.button }}</span></div>
          </div>
          <i class="absolute -bottom-[0.55em] left-[1.4em] block size-[1.1em] rotate-45 rounded-[0.15em] bg-white" />
        </div>
        <div v-else-if="l.kind === 'passbook'" class="r2-shadow relative overflow-hidden rounded-[1em] bg-white">
          <div class="r2-blue relative px-[1em] pt-[0.9em] pb-[1.1em] text-white">
            <div class="flex items-center gap-[0.45em]"><span class="grid size-[1.6em] place-items-center rounded-full bg-white/20"><UIcon name="i-tabler-building-bank" class="size-[0.95em]" /></span><span class="text-[0.6875em] font-bold opacity-90">입출금 계좌</span></div>
            <p class="mt-[0.55em] text-[0.875em] font-extrabold tracking-[0.04em] tabular-nums">110-***-482910</p>
            <i class="absolute -top-[2em] -right-[1.5em] block size-[5em] rounded-full bg-white/10" />
          </div>
          <div class="flex items-center gap-[0.5em] px-[1em] py-[0.8em]">
            <span class="text-[0.625em] font-semibold text-[#8a95aa]">{{ l.amount ? '입금' : '예금주' }}</span>
            <span class="text-[0.75em] font-extrabold whitespace-nowrap text-[#1b2333] tabular-nums">{{ l.amount ?? l.holder ?? '(주)바로상사' }}</span>
            <UIcon v-if="l.ok" name="i-tabler-circle-check-filled" class="ml-auto size-[1.2em] text-[#10b981]" />
          </div>
        </div>
        <div v-else-if="l.kind === 'cert'" class="r2-shadow relative rounded-[0.9em] bg-white px-[1.1em] pt-[1em] pb-[1.1em]">
          <div class="flex flex-col items-center"><span class="text-[0.75em] font-extrabold tracking-[0.2em] text-[#1b2333]">사업자등록증</span><i class="mt-[0.35em] block h-[0.12em] w-[40%] rounded-full bg-[#dfe5f1]" /></div>
          <div class="mt-[0.8em] space-y-[0.5em]">
            <div class="flex items-center gap-[0.6em]"><IllustR2Bar w="22%" tone="gray" h="0.32em" /><span class="text-[0.625em] font-bold text-[#1b2333] tabular-nums">123-45-67890</span></div>
            <div v-for="n in 3" :key="n" class="flex items-center gap-[0.6em]"><IllustR2Bar w="22%" tone="gray" h="0.32em" /><IllustR2Bar :w="`${30 + n * 9}%`" tone="soft" h="0.32em" /></div>
          </div>
          <span v-if="l.stamp" class="absolute -right-[1.2em] -bottom-[0.9em] grid size-[4.4em] -rotate-12 place-items-center rounded-full bg-white/85 ring-[0.2em] backdrop-blur-[1px]" :class="{ red: 'text-[#e5374f] ring-[#e5374f]', green: 'text-[#0c9a62] ring-[#10b981]', amber: 'text-[#c27803] ring-[#f59e0b]' }[l.stampTone ?? 'red']">
            <span class="grid size-[86%] place-items-center rounded-full ring-1 ring-current"><span class="text-[0.875em] font-black whitespace-nowrap">{{ l.stamp }}</span></span>
          </span>
        </div>
        <div v-else-if="l.kind === 'envelope'" class="relative aspect-[1.45]">
          <div class="r2-shadow-sm absolute inset-x-[12%] -top-[18%] h-[80%] rounded-[0.5em] bg-white px-[0.8em] pt-[0.8em]">
            <div class="flex items-center gap-[0.4em]"><span class="r2-blue grid size-[1.4em] place-items-center rounded-[0.35em] text-white"><UIcon name="i-tabler-file-dollar" class="size-[0.85em]" /></span><span class="text-[0.6875em] font-bold text-[#1b2333]">청구서</span></div>
            <div class="mt-[0.6em] space-y-[0.4em]"><IllustR2Bar w="80%" tone="line" h="0.3em" /><IllustR2Bar w="60%" tone="line" h="0.3em" /></div>
          </div>
          <div class="r2-shadow absolute inset-x-0 bottom-0 h-[62%] overflow-hidden rounded-[0.8em] bg-gradient-to-b from-[#e9f0ff] to-[#d6e2fd]">
            <svg viewBox="0 0 100 50" preserveAspectRatio="none" class="absolute inset-0 size-full"><path d="M0 0 L50 30 L100 0" fill="none" stroke="#b9cdf8" stroke-width="1.2" /><path d="M0 50 L38 22 M100 50 L62 22" stroke="#c6d6fa" stroke-width="1" /></svg>
          </div>
        </div>
        <div v-else-if="l.kind === 'steps'" class="r2-shadow flex items-center rounded-full bg-white px-[1em] py-[0.7em]">
          <template v-for="k in l.n" :key="k">
            <span class="grid size-[1.6em] shrink-0 place-items-center rounded-full" :class="k <= l.cur ? 'r2-blue text-white' : 'bg-[#eef1f6] text-[#a3adc0]'"><UIcon v-if="k < l.cur" name="i-tabler-check" class="size-[0.95em]" /><span v-else class="text-[0.625em] font-bold">{{ k }}</span></span>
            <i v-if="k < l.n" class="mx-[0.3em] block h-[0.2em] flex-1 rounded-full" :class="k < l.cur ? 'bg-primary' : 'bg-[#e3e8f2]'" />
          </template>
        </div>
      </div>
    </template>
    </div>
  </IllustR2Stage>
</template>
