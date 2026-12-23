<script setup lang="ts">
/** r22 앞 카드 — 사용자 시안 스타일(흰 카드 · 그라데이션 아이콘 타일 · 실제 글자 · 연한 파란 배지 · 파란 체크). 구성은 화면설계서 레퍼런스. */
export type R22Item =
  | { t: 'row', a: string, b?: string, badge?: string, hi?: boolean, mono?: boolean }
  | { t: 'step', icon: string, label: string, done?: boolean, active?: boolean }
  | { t: 'toggle', label: string, on?: boolean }
  | { t: 'field', label: string, value: string, focus?: boolean }
  | { t: 'radio', label: string, on?: boolean }
  | { t: 'stats', items: [string, string][], hi?: number }
  | { t: 'donut', items: [string, string][] }
  | { t: 'progress', label: string, value: string }
  | { t: 'stepper', items: string[], done: number }
  | { t: 'coupon', tag: string, text: string }
  | { t: 'file', kind: string, name: string, meta?: string }
  | { t: 'note', text: string }
export interface R22FrontSpec { icon: string, title: string, badge?: string, items: R22Item[], button?: string, w?: number, phone?: boolean, top?: number }
defineProps<{ f: R22FrontSpec }>()
const DONUT = ['#2962ff', '#6f95ff', '#a9c1ff', '#dfe6f3']
</script>

<template>
  <div class="r22-lift absolute right-[3.5%] border border-[#e6eaf1] bg-white" :class="f.phone ? 'rounded-[2em] px-[1em] pt-[1.9em] pb-[1.2em] ring-[0.45em] ring-[#1f2633]' : 'rounded-[1.4em] px-[1.15em] pt-[1.05em] pb-[1.15em]'" :style="{ width: Math.min(64, (f.w ?? 46) * 1.18) + '%', top: (f.top ?? 16) + '%', fontSize: '1.2em' }">
    <i v-if="f.phone" class="absolute top-[0.6em] left-1/2 h-[0.5em] w-[3.4em] -translate-x-1/2 rounded-full bg-[#1f2633]" />
    <div class="flex items-center gap-[0.7em]">
      <span class="r22-ic grid size-[2.2em] shrink-0 place-items-center rounded-[0.65em] text-white"><UIcon :name="f.icon" class="size-[1.1em]" /></span>
      <span class="text-[0.82em] font-bold whitespace-nowrap text-[#1f2633]">{{ f.title }}</span>
      <span v-if="f.badge" class="ml-auto shrink-0 rounded-[0.4em] bg-[#eaf0ff] px-[0.5em] py-[0.15em] text-[0.58em] font-semibold whitespace-nowrap text-primary">{{ f.badge }}</span>
    </div>
    <div class="mt-[0.85em] space-y-[0.5em]">
      <template v-for="(it, i) in f.items" :key="i">
        <div v-if="it.t === 'row'" class="flex items-center gap-[0.6em] rounded-[0.6em] px-[0.55em] py-[0.45em] text-[0.64em]" :class="it.hi ? 'bg-[#f2f6ff] ring-1 ring-[#d6e2ff]' : ''">
          <span class="whitespace-nowrap" :class="[it.hi ? 'font-semibold text-[#1f2633]' : 'text-[#4a5365]', it.mono ? 'font-mono' : '']">{{ it.a }}</span>
          <span v-if="it.b" class="ml-auto font-mono whitespace-nowrap" :class="it.hi ? 'font-bold text-[#111827]' : 'text-[#4a5365]'">{{ it.b }}</span>
          <span v-if="it.badge" class="shrink-0 rounded-[0.4em] px-[0.5em] py-[0.1em] text-[0.9em] font-semibold whitespace-nowrap" :class="[it.b ? '' : 'ml-auto', it.hi ? 'bg-primary text-white' : 'bg-[#eaf0ff] text-primary']">{{ it.badge }}</span>
        </div>
        <div v-else-if="it.t === 'step'" class="relative flex items-center gap-[0.7em]">
          <i v-if="i > 0 && f.items[i - 1]?.t === 'step'" class="absolute -top-[0.75em] left-[1.1em] h-[0.8em] w-px bg-[#d9dfe8]" />
          <span class="grid size-[2.2em] shrink-0 place-items-center rounded-[0.65em]" :class="it.active ? 'r22-ic text-white' : 'bg-[#f1f3f7] text-[#5b6578]'"><UIcon :name="it.icon" class="size-[1.1em]" /></span>
          <span class="text-[0.75em] font-semibold whitespace-nowrap text-[#1f2633]">{{ it.label }}</span>
          <span v-if="it.done" class="ml-auto grid size-[1.3em] shrink-0 place-items-center rounded-full bg-primary text-white"><UIcon name="i-tabler-check" class="size-[0.8em] [&_path]:stroke-[3]" /></span>
        </div>
        <div v-else-if="it.t === 'toggle'" class="flex items-center px-[0.2em] py-[0.15em]"><span class="text-[0.68em] font-medium whitespace-nowrap text-[#2b3445]">{{ it.label }}</span><span class="ml-auto h-[1.15em] w-[2.05em] shrink-0 rounded-full p-[0.15em]" :class="it.on === false ? 'bg-[#e4e8ef]' : 'bg-primary'"><i class="block size-[0.85em] rounded-full bg-white shadow-sm" :class="it.on === false ? '' : 'ml-auto'" /></span></div>
        <div v-else-if="it.t === 'field'"><span class="text-[0.56em] text-[#9aa2b1]">{{ it.label }}</span><div class="mt-[0.2em] rounded-[0.55em] px-[0.65em] py-[0.45em] text-[0.64em] whitespace-nowrap" :class="it.focus ? 'bg-white font-semibold text-primary ring-[0.12em] ring-primary' : 'bg-[#f5f6f9] text-[#2b3445] ring-1 ring-[#e6eaf1]'">{{ it.value }}</div></div>
        <div v-else-if="it.t === 'radio'" class="flex items-center gap-[0.55em] rounded-[0.6em] px-[0.55em] py-[0.42em]" :class="it.on ? 'bg-[#f2f6ff] ring-1 ring-[#bcd0ff]' : ''"><span class="size-[0.95em] shrink-0 rounded-full" :class="it.on ? 'bg-white ring-[0.28em] ring-primary ring-inset' : 'ring-[0.1em] ring-[#c9d2e0] ring-inset'" /><span class="text-[0.66em] font-medium" :class="it.on ? 'text-primary' : 'text-[#4a5365]'">{{ it.label }}</span></div>
        <div v-else-if="it.t === 'stats'" class="grid gap-[0.4em]" :style="{ gridTemplateColumns: `repeat(${it.items.length}, minmax(0, 1fr))` }"><div v-for="(s, k) in it.items" :key="k" class="rounded-[0.6em] px-[0.55em] py-[0.45em]" :class="k === it.hi ? 'bg-[#f2f6ff] ring-1 ring-[#d6e2ff]' : 'bg-[#f5f6f9]'"><span class="block text-[0.54em] text-[#8a93a5]">{{ s[0] }}</span><span class="block font-mono text-[0.66em] font-bold whitespace-nowrap" :class="k === it.hi ? 'text-primary' : 'text-[#1f2633]'">{{ s[1] }}</span></div></div>
        <div v-else-if="it.t === 'donut'" class="flex items-center gap-[0.9em] pt-[0.1em]"><span class="relative size-[4.4em] shrink-0 rounded-full" style="background: conic-gradient(#2962ff 0 36%, #6f95ff 36% 65%, #a9c1ff 65% 86%, #dfe6f3 86% 100%)"><i class="absolute inset-[0.95em] rounded-full bg-white" /></span><div class="min-w-0 flex-1 space-y-[0.35em]"><div v-for="(d, k) in it.items" :key="k" class="flex items-center gap-[0.45em] text-[0.6em]"><i class="size-[0.65em] shrink-0 rounded-full" :style="{ background: DONUT[k] }" /><span class="whitespace-nowrap text-[#2b3445]">{{ d[0] }}</span><span class="ml-auto font-mono whitespace-nowrap text-[#4a5365]">{{ d[1] }}</span></div></div></div>
        <div v-else-if="it.t === 'progress'"><div class="flex text-[0.6em] text-[#4a5365]"><span>{{ it.label }}</span><span class="ml-auto font-mono font-bold text-[#1f2633]">{{ it.value }}</span></div><div class="mt-[0.35em] h-[0.55em] rounded-full bg-[#eef1f5]"><i class="r22-ic block h-full w-full rounded-full" /></div></div>
        <div v-else-if="it.t === 'stepper'" class="flex items-start px-[0.2em] pt-[0.2em]"><div v-for="(s, k) in it.items" :key="k" class="relative grid flex-1 justify-items-center gap-[0.3em]"><i v-if="k" class="absolute top-[0.45em] right-1/2 left-[-50%] h-[0.12em]" :class="k < it.done ? 'bg-primary' : 'bg-[#dfe4ec]'" /><span class="relative size-[1em] rounded-full ring-[0.22em] ring-white" :class="k < it.done ? 'bg-primary' : 'bg-[#dfe4ec]'" /><span class="text-[0.54em] font-semibold whitespace-nowrap" :class="k < it.done ? 'text-[#2b3445]' : 'text-[#a3abb9]'">{{ s }}</span></div></div>
        <div v-else-if="it.t === 'coupon'" class="r22-ic relative overflow-hidden rounded-[0.9em] px-[0.9em] py-[0.85em]"><span class="block text-[0.58em] font-semibold text-white/80">{{ it.tag }}</span><span class="mt-[0.1em] block text-[1.15em] leading-[1.15] font-bold whitespace-nowrap text-white">{{ it.text }}</span><i class="absolute -right-[1em] -bottom-[1.2em] size-[4em] rounded-full bg-white/15" /></div>
        <div v-else-if="it.t === 'file'" class="flex items-center gap-[0.6em] rounded-[0.6em] bg-[#f7f8fa] px-[0.55em] py-[0.4em]"><span class="shrink-0 rounded-[0.35em] bg-white px-[0.4em] py-[0.12em] text-[0.5em] font-bold text-primary ring-1 ring-[#dfe6f3]">{{ it.kind }}</span><span class="text-[0.62em] whitespace-nowrap text-[#2b3445]">{{ it.name }}</span><span v-if="it.meta" class="ml-auto text-[0.56em] whitespace-nowrap text-[#9aa2b1]">{{ it.meta }}</span></div>
        <div v-else-if="it.t === 'note'" class="text-[0.6em] leading-[1.45] text-[#4a5365]">{{ it.text }}</div>
      </template>
    </div>
    <div v-if="f.button" class="r22-ic mt-[0.85em] rounded-[0.7em] py-[0.6em] text-center text-[0.7em] font-semibold whitespace-nowrap text-white">{{ f.button }}</div>
  </div>
</template>

<style scoped>
.r22-lift { box-shadow: 0 1.4em 2.8em -1em rgba(30, 41, 59, 0.22), 0 0.2em 0.6em -0.2em rgba(30, 41, 59, 0.08); }
.r22-ic { background: linear-gradient(145deg, #5b8bff 0%, #2962ff 55%, #1e4fd8 100%); box-shadow: 0 0.5em 1em -0.4em rgba(41, 98, 255, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.35); }
</style>
