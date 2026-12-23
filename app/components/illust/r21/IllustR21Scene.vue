<script setup lang="ts">
/** Light-2 확장 02 카드 공통 장면 — 뒤 ERP 목록 창 + 앞 카드(보이는 글자는 몇 개만, 나머지 막대). 디자인: r18(ref3 값). 그라데이션은 카드당 한 곳. */
export interface SceneLine { t: 'check' | 'toggle' | 'kv' | 'sk' | 'input' | 'radio' | 'file' | 'bar' | 'row' | 'tiles' | 'steps' | 'tl' | 'donut' | 'coupon', text?: string, on?: boolean, tag?: string, w?: number, hi?: boolean, items?: string[] }
export interface SceneSpec { back: { icon: string, title: string, hi?: number, kind?: 'rows' | 'calendar', tag?: string }, front: { icon?: string, title: string, pill?: string, lines: SceneLine[], button?: string, badge?: boolean, phone?: boolean }, fw?: number, toast?: string, link?: boolean }
const props = withDefaults(defineProps<{ spec: SceneSpec, ratio?: number, units?: number, label?: string, frontOnly?: boolean }>(), { ratio: 310 / 194, units: 23.7, label: '', frontOnly: false })
const rows = [[52, 20], [40, 24], [58, 18], [44, 22], [36, 26], [50, 20]]
</script>

<template>
  <div class="relative size-full overflow-hidden">
    <IllustStage :ratio="ratio" :units="units" :label="label || spec.front.title">
      <div v-if="!frontOnly" class="r3-dots absolute inset-0" />
      <!-- 뒤: ERP 목록 창 -->
      <div v-if="!frontOnly" class="r3-chip absolute top-[7%] left-[4%] w-[56%] rounded-[1em] bg-white px-[1em] pt-[0.9em] pb-[0.8em]">
        <div class="flex items-center gap-[0.5em]"><UIcon :name="spec.back.icon" class="size-[1.15em] text-[#5b6578]" /><span class="text-[0.875em] font-semibold whitespace-nowrap text-[#3a4252]">{{ spec.back.title }}</span><i class="sk ml-auto h-[0.9em] w-[2.2em] bg-[#f1f3f7]" /></div>
        <div v-if="spec.back.kind === 'calendar'" class="mt-[0.6em] grid grid-cols-5 gap-[0.35em]">
          <div v-for="d in 15" :key="d" class="relative h-[1.7em] rounded-[0.4em]" :class="d === 8 ? 'bg-white ring-[0.14em] ring-primary' : 'bg-[#f4f6f9]'">
            <span class="absolute top-[0.2em] left-[0.35em] text-[0.5em] font-semibold" :class="d === 8 ? 'text-primary' : 'text-[#9aa3b5]'">{{ 16 + d }}</span>
            <i v-if="d === 8" class="r3-tag absolute right-[0.25em] bottom-[0.25em] left-[0.25em] h-[0.45em] rounded-full" />
            <i v-else-if="d % 4 === 1" class="sk absolute right-[0.3em] bottom-[0.3em] left-[0.3em] h-[0.3em] bg-[#dfe5ee]" />
          </div>
        </div>
        <div v-else class="mt-[0.65em] space-y-[0.58em]">
          <div v-for="(r, i) in rows" :key="i" class="flex items-center gap-[0.55em]" :class="i === (spec.back.hi ?? 1) && spec.back.tag ? '-mx-[0.35em] rounded-[0.4em] bg-[#eef3ff] px-[0.35em] py-[0.15em]' : ''">
            <i class="size-[0.8em] rounded-[0.25em] bg-[#f1f3f7] ring-1 ring-[#e4e8ef]" />
            <i class="h-[0.42em]" :class="i === (spec.back.hi ?? 1) ? 'sk-b' : 'sk'" :style="{ width: r[0] + '%' }" />
            <span v-if="i === (spec.back.hi ?? 1) && spec.back.tag" class="ml-auto rounded-full bg-primary px-[0.5em] text-[0.5625em] font-semibold whitespace-nowrap text-white">{{ spec.back.tag }}</span>
            <i v-else class="sk ml-auto h-[0.42em] bg-[#eef1f5]" :style="{ width: r[1] + '%' }" />
          </div>
        </div>
      </div>
      <!-- 앞 카드 -->
      <div class="absolute top-1/2 right-[4%] -translate-y-1/2 bg-white" :class="[frontOnly ? 'r22f border border-[#e6eaf1]' : 'r3-chip', spec.front.phone ? 'rounded-[1.5em] px-[0.75em] pt-[1.3em] pb-[1em] ring-[0.3em] ring-[#2b3445]' : (frontOnly ? 'rounded-[1.1em] px-[0.95em] pt-[0.85em] pb-[0.9em]' : 'rounded-[1em] px-[0.95em] pt-[0.85em] pb-[0.9em]')]" :style="{ width: (spec.fw ?? 50) + '%' }">
        <i v-if="spec.front.phone" class="absolute top-[0.45em] left-1/2 h-[0.35em] w-[2.4em] -translate-x-1/2 rounded-full bg-[#2b3445]" />
        <div class="flex items-center gap-[0.45em]">
          <span v-if="spec.front.icon && frontOnly" class="r22f-ic grid size-[1.7em] shrink-0 place-items-center rounded-[0.5em] text-white"><UIcon :name="spec.front.icon" class="size-[0.95em]" /></span>
          <UIcon v-else-if="spec.front.icon" :name="spec.front.icon" class="size-[1.1em] shrink-0 text-[#5b6578]" />
          <span class="text-[0.8125em] font-semibold whitespace-nowrap text-[#3a4252]">{{ spec.front.title }}</span>
          <span v-if="spec.front.pill" class="ml-auto shrink-0 rounded-full bg-[#e8efff] px-[0.55em] py-[0.1em] text-[0.625em] font-semibold whitespace-nowrap text-primary">{{ spec.front.pill }}</span>
        </div>
        <div class="mt-[0.6em] space-y-[0.45em]">
          <template v-for="(l, i) in spec.front.lines" :key="i">
            <div v-if="l.t === 'check'" class="flex items-center gap-[0.45em]"><span class="grid size-[1em] shrink-0 place-items-center rounded-full" :class="l.on === false ? 'bg-[#f1f3f7] text-[#8a95aa]' : 'bg-[#e8efff] text-primary'"><UIcon :name="l.on === false ? 'i-tabler-minus' : 'i-tabler-check'" class="size-[0.7em] [&_path]:stroke-[3]" /></span><span v-if="l.text" class="text-[0.6875em] font-medium whitespace-nowrap text-[#3a4252]">{{ l.text }}</span><i v-else class="sk h-[0.4em] w-[45%]" /><span v-if="l.tag" class="ml-auto rounded-full bg-[#f1f3f7] px-[0.5em] text-[0.5625em] font-semibold whitespace-nowrap text-[#5b6578]">{{ l.tag }}</span><i v-else class="sk ml-auto h-[0.4em] w-[18%] bg-[#eef1f5]" /></div>
            <div v-else-if="l.t === 'toggle'" class="flex items-center gap-[0.45em]"><span class="text-[0.6875em] font-medium whitespace-nowrap text-[#3a4252]">{{ l.text }}</span><span class="ml-auto h-[0.95em] w-[1.7em] shrink-0 rounded-full p-[0.12em]" :class="l.on === false ? 'bg-[#e4e8ef]' : 'bg-primary'"><i class="block size-[0.71em] rounded-full bg-white" :class="l.on === false ? '' : 'ml-auto'" /></span></div>
            <div v-else-if="l.t === 'kv'" class="flex items-center gap-[0.5em]"><i class="sk h-[0.38em] w-[28%] bg-[#d5dbe5]" /><i class="sk ml-auto h-[0.38em]" :class="l.hi ? 'sk-b' : ''" :style="{ width: (l.w ?? 40) + '%' }" /></div>
            <i v-else-if="l.t === 'sk'" class="sk h-[0.4em]" :class="l.hi ? 'sk-b' : ''" :style="{ width: (l.w ?? 70) + '%' }" />
            <div v-else-if="l.t === 'input'" class="rounded-[0.5em] px-[0.55em] py-[0.42em]" :class="l.hi ? 'bg-white ring-[0.12em] ring-primary' : 'bg-[#f1f3f7]'"><span v-if="l.text" class="text-[0.625em] font-medium whitespace-nowrap" :class="l.hi ? 'text-primary' : 'text-[#5b6578]'">{{ l.text }}</span><i v-else class="sk h-[0.38em]" :class="l.hi ? 'sk-b' : 'bg-[#d5dbe5]'" :style="{ width: (l.w ?? 55) + '%' }" /></div>
            <div v-else-if="l.t === 'radio'" class="flex items-center gap-[0.45em] rounded-[0.5em] px-[0.4em] py-[0.25em]" :class="l.on ? 'bg-[#e8efff] ring-1 ring-primary/40' : ''"><span class="size-[0.85em] shrink-0 rounded-full" :class="l.on ? 'bg-white ring-[0.25em] ring-primary ring-inset' : 'ring-[0.1em] ring-[#c9d2e0] ring-inset'" /><span class="text-[0.6875em] font-medium" :class="l.on ? 'text-primary' : 'text-[#5b6578]'">{{ l.text }}</span></div>
            <div v-else-if="l.t === 'file'" class="flex items-center gap-[0.45em]"><span class="shrink-0 rounded-[0.3em] bg-[#f1f3f7] px-[0.35em] py-[0.1em] text-[0.5em] font-bold text-[#5b6578]">{{ l.text }}</span><i class="sk h-[0.38em] w-[45%]" /><i class="sk ml-auto h-[0.38em] w-[12%] bg-[#eef1f5]" /></div>
            <div v-else-if="l.t === 'bar'" class="flex items-center gap-[0.45em]"><i class="sk h-[0.38em] w-[22%] bg-[#d5dbe5]" /><span class="h-[0.5em] flex-1 rounded-full bg-[#f1f3f7]"><i class="block h-full rounded-full" :class="l.hi ? 'r3-bar-hl' : 'bg-[#c9d8ff]'" :style="{ width: (l.w ?? 60) + '%' }" /></span></div>
            <div v-else-if="l.t === 'row'" class="flex items-center gap-[0.45em] rounded-[0.45em] px-[0.35em] py-[0.25em]" :class="l.hi ? 'bg-[#e8efff]' : ''"><i class="sk h-[0.38em] w-[30%]" :class="l.hi ? 'sk-b' : ''" /><i class="sk h-[0.38em] w-[18%] bg-[#eef1f5]" /><span v-if="l.tag" class="ml-auto rounded-full px-[0.5em] text-[0.5625em] font-semibold whitespace-nowrap" :class="l.hi ? 'bg-white text-primary' : 'bg-[#f1f3f7] text-[#5b6578]'">{{ l.tag }}</span><span v-else class="ml-auto grid size-[0.95em] place-items-center rounded-full bg-[#e8efff] text-primary"><UIcon name="i-tabler-check" class="size-[0.65em] [&_path]:stroke-[3]" /></span></div>
            <div v-else-if="l.t === 'tiles'" class="grid grid-cols-3 gap-[0.35em]"><div v-for="k in 3" :key="k" class="rounded-[0.5em] px-[0.45em] py-[0.4em]" :class="k === (l.w ?? 1) ? 'bg-[#e8efff]' : 'bg-[#f1f3f7]'"><span v-if="l.items" class="block text-[0.5625em] font-semibold whitespace-nowrap" :class="k === (l.w ?? 1) ? 'text-primary' : 'text-[#5b6578]'">{{ l.items[k - 1] }}</span><i v-else class="sk h-[0.32em] w-[60%] bg-[#d5dbe5]" /><i class="sk mt-[0.3em] h-[0.45em] w-[85%]" :class="k === (l.w ?? 1) ? 'sk-b' : ''" /></div></div>
            <div v-else-if="l.t === 'donut'" class="flex items-center gap-[0.7em]"><span class="relative size-[3.6em] shrink-0 rounded-full" style="background: conic-gradient(#2962ff 0 38%, #6f95ff 38% 64%, #b9cdf8 64% 84%, #e4e8ef 84% 100%)"><i class="absolute inset-[0.75em] rounded-full bg-white" /></span><div class="flex-1 space-y-[0.42em]"><div v-for="(c, k) in ['#2962ff', '#6f95ff', '#b9cdf8', '#e4e8ef']" :key="k" class="flex items-center gap-[0.4em]"><i class="size-[0.55em] rounded-full" :style="{ background: c }" /><span v-if="l.items" class="text-[0.5625em] font-medium whitespace-nowrap text-[#3a4252]">{{ l.items[k] }}</span><i class="sk ml-auto h-[0.36em] w-[30%] bg-[#eef1f5]" /></div></div></div>
            <div v-else-if="l.t === 'coupon'" class="r3-tag relative overflow-hidden rounded-[0.7em] px-[0.8em] py-[0.75em]"><span class="block text-[0.5625em] font-semibold text-white/80">{{ l.tag }}</span><span class="mt-[0.15em] block text-[1em] leading-[1.2] font-bold whitespace-nowrap text-white">{{ l.text }}</span><i class="absolute -right-[0.8em] -bottom-[0.8em] size-[3.2em] rounded-full bg-white/20" /></div>
            <div v-else-if="l.t === 'steps'" class="flex items-start justify-between px-[0.2em]"><div v-for="(s, k) in l.items" :key="k" class="relative grid flex-1 justify-items-center gap-[0.25em]"><i v-if="k" class="absolute top-[0.4em] right-1/2 left-[-50%] h-[0.1em] bg-[#c9d8ff]" /><span class="relative size-[0.85em] rounded-full ring-[0.18em] ring-white" :class="k < (l.w ?? 99) ? 'bg-primary' : 'bg-[#e4e8ef]'" /><span class="text-[0.5625em] font-semibold whitespace-nowrap text-[#5b6578]">{{ s }}</span></div></div>
            <div v-else-if="l.t === 'tl'" class="relative flex items-center gap-[0.5em] pl-[1.3em]"><span class="absolute left-[0.15em] size-[0.75em] rounded-full" :class="l.hi ? 'bg-primary' : 'bg-white ring-[0.15em] ring-[#b9cdf8] ring-inset'" /><i class="sk h-[0.38em] w-[38%]" /><span v-if="l.tag" class="ml-auto rounded-full bg-[#e8efff] px-[0.5em] text-[0.5625em] font-semibold whitespace-nowrap text-primary">{{ l.tag }}</span></div>
          </template>
        </div>
        <span v-if="spec.front.button" class="r3-tag mt-[0.7em] flex items-center justify-center rounded-[0.65em] py-[0.5em] text-[0.75em] font-semibold whitespace-nowrap text-white">{{ spec.front.button }}</span>
        <span v-if="spec.front.badge" class="r3-tag absolute -top-[0.7em] -right-[0.7em] grid size-[2em] place-items-center rounded-full text-white ring-[0.2em] ring-white"><UIcon name="i-tabler-check" class="size-[1.1em] [&_path]:stroke-[3]" /></span>
      </div>
      <div v-if="spec.toast" class="absolute top-[6%] right-[3%] flex items-center gap-[0.5em] rounded-[0.8em] bg-[#1d2433] px-[0.75em] py-[0.55em] shadow-[0_0.6em_1.4em_-0.5em_rgba(16,24,40,0.45)]"><span class="grid size-[1.4em] place-items-center rounded-[0.4em] bg-primary text-white"><UIcon name="i-tabler-api" class="size-[0.95em]" /></span><span class="text-[0.6875em] font-semibold whitespace-nowrap text-white">{{ spec.toast }}</span><span class="grid size-[1.1em] place-items-center rounded-full bg-[#22c55e00] text-[#7ea2ff]"><UIcon name="i-tabler-circle-check-filled" class="size-[1.1em]" /></span></div>
    </IllustStage>
  </div>
</template>

<style>
.r22f { box-shadow: 0 1.1em 2.2em -0.8em rgba(30, 41, 59, 0.22), 0 0.15em 0.5em -0.15em rgba(30, 41, 59, 0.08); }
.r22f-ic { background: linear-gradient(145deg, #5b8bff 0%, #2962ff 55%, #1e4fd8 100%); box-shadow: 0 0.4em 0.8em -0.3em rgba(41, 98, 255, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.35); }
</style>
<style src="../r15/r15.css"></style>
<style src="../r18/r18.css"></style>
