<script setup lang="ts">
/**
 * 레이어 장면 — 설계서 v64 기획팀 AI 시안(REF-119~186)처럼 흐린 업무 화면 위에 카드·코드 창·휴대폰을 겹쳐 놓는다.
 * 레이어마다 at(위치·폭 Tailwind 클래스)과 종류별 내용을 받는다. 내용은 app/data/illustrations.ts.
 */
import type { IllustLayer } from './types'
withDefaults(defineProps<{ label: string, layers: IllustLayer[], units?: number }>(), { units: 37.5 })
const pill: Record<string, string> = { ok: 'bg-emerald-50 text-emerald-700', warn: 'bg-amber-50 text-amber-700', bad: 'bg-rose-50 text-rose-600', accent: 'bg-accent-soft text-accent', muted: 'bg-muted text-muted' }
const fileTone: Record<string, string> = { PDF: 'text-rose-500', JPG: 'text-violet-500', HWP: 'text-sky-600', DOCX: 'text-blue-600', XLSX: 'text-emerald-600', PPTX: 'text-orange-500' }
</script>

<template>
  <IllustStage :label="label" :units="units">
    <template v-for="(l, i) in layers" :key="i">
      <!-- 연결선 · 궤도(전체 캔버스 기준) -->
      <svg v-if="l.kind === 'path' || l.kind === 'orbit'" viewBox="0 0 100 100" preserveAspectRatio="none" class="pointer-events-none absolute inset-0 size-full" fill="none" aria-hidden="true">
        <ellipse v-if="l.kind === 'orbit'" :cx="l.cx" :cy="l.cy" :rx="l.rx" :ry="l.ry" stroke="currentColor" class="text-(--ui-border-accented)" stroke-width="1.2" stroke-dasharray="3 4" vector-effect="non-scaling-stroke" />
        <path v-else :d="l.d" stroke="currentColor" :class="l.muted ? 'text-(--ui-border-accented)' : 'text-primary'" stroke-width="1.5" :stroke-dasharray="l.dashed === false ? undefined : '4 3'" vector-effect="non-scaling-stroke" />
      </svg>
      <span v-else-if="l.kind === 'dot'" class="absolute size-[0.55em] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary ring-2 ring-white" :class="l.at" />
      <div v-else class="absolute" :class="[l.at, l.float && 'illust-float rounded-[1em]']">
        <IllustAppBackdrop v-if="l.kind === 'app'" :app="l.app" class="size-full" />
        <IllustPanel v-else-if="l.kind === 'panel'" :secs="l.secs" />
        <IllustApiCode v-else-if="l.kind === 'code'" :lines="l.lines" :result="l.result" :tabs="l.tabs" :numbers="l.numbers" :title="l.title" />
        <!-- 떠오른 행 -->
        <div v-else-if="l.kind === 'lift'" class="flex items-center gap-[1em] rounded-[0.8em] bg-default px-[1.1em] py-[0.75em] whitespace-nowrap ring-1 ring-accent-line">
          <div><p class="font-mono text-[0.6875em] font-bold text-highlighted">{{ l.cells[0] }}</p><p v-if="l.sub" class="text-[0.5em] text-muted">{{ l.sub }}</p></div>
          <span v-for="c in l.cells.slice(1)" :key="c" class="text-[0.6875em] font-semibold text-toned">{{ c }}</span>
          <span v-if="l.tag" class="rounded-full px-[0.8em] py-[0.2em] text-[0.5625em] font-semibold" :class="pill[l.tag[1] ?? 'warn']">{{ l.tag[0] }}</span>
          <b v-if="l.amount" class="ml-auto text-[0.875em] text-highlighted">{{ l.amount }}</b>
          <span v-if="l.button" class="relative rounded-[0.55em] bg-primary px-[1em] py-[0.5em] text-[0.625em] font-semibold text-white" :class="!l.amount && 'ml-auto'">{{ l.button }}<UIcon v-if="l.cursor" name="i-tabler-pointer-filled" class="absolute -right-[0.4em] -bottom-[1em] size-[1.6em] text-highlighted drop-shadow" /></span>
        </div>
        <!-- 알림 -->
        <div v-else-if="l.kind === 'toast'" class="flex items-center gap-[0.7em] rounded-[0.9em] px-[1em] py-[0.75em]" :class="l.dark ? 'bg-[#0f1a33] text-white' : 'bg-default ring-1 ring-default'">
          <IllustMarkIcon v-if="l.mark" :mark="l.mark" class="size-[2.2em] shrink-0" />
          <div class="min-w-0 flex-1">
            <p v-if="l.sub" class="text-[0.5em] font-semibold tracking-[0.04em]" :class="l.dark ? 'text-slate-400' : 'text-muted'">{{ l.sub }}</p>
            <p class="text-[0.6875em] font-bold whitespace-nowrap" :class="l.dark ? 'text-white' : 'text-highlighted'">{{ l.title }}</p>
            <p v-if="l.sub2" class="text-[0.5em] text-muted">{{ l.sub2 }}</p>
          </div>
          <UIcon v-if="l.check !== false" name="i-tabler-circle-check-filled" class="size-[1.5em] shrink-0 text-emerald-500" />
        </div>
        <!-- 휴대폰 -->
        <div v-else-if="l.kind === 'phone'" class="flex h-full flex-col rounded-[2.2em] bg-[#0f1a33] p-[0.35em]">
          <div class="flex flex-1 flex-col overflow-hidden rounded-[1.9em] bg-slate-100">
            <div class="flex items-center justify-between px-[1.3em] pt-[0.7em] text-[0.5em] font-semibold text-slate-800"><span>9:41</span><i class="h-[0.9em] w-[2.6em] rounded-full bg-[#0f1a33]" /><span class="tracking-[-0.1em]">▮▮▮</span></div>
            <p class="flex items-center gap-[0.4em] px-[1em] pt-[0.6em] pb-[0.5em] text-[0.5625em] font-bold text-slate-800"><UIcon name="i-tabler-chevron-left" class="size-[1.1em]" />{{ l.sender }}</p>
            <div class="flex-1 bg-slate-200/70 px-[0.7em] pt-[0.7em] pb-[1.6em]">
              <p v-if="l.from" class="mb-[0.3em] text-[0.5em] text-slate-500">{{ l.from }}</p>
              <p v-if="l.bubble" class="w-fit max-w-[90%] rounded-[0.8em] rounded-tl-[0.2em] bg-white px-[0.8em] py-[0.55em] text-[0.625em] leading-[1.5] whitespace-pre-line text-slate-800">{{ l.bubble }}</p>
              <IllustPanel v-if="l.secs" :secs="l.secs" class="w-[92%]" />
            </div>
          </div>
        </div>
        <!-- 타일 묶음(기관 · 은행 · 카드 · 파일 형식) -->
        <div v-else-if="l.kind === 'tiles'" class="flex flex-wrap items-center gap-[0.5em]" :class="l.justify">
          <span v-for="t in l.items" :key="t.label" class="illust-float grid place-items-center rounded-[0.7em] bg-default ring-1 ring-default" :class="l.size ?? 'size-[2.8em]'">
            <span v-if="t.card" class="block h-[60%] w-[80%] rounded-[0.3em]" :class="t.card" />
            <span v-else-if="t.file" class="flex flex-col items-center"><UIcon name="i-tabler-file-filled" class="size-[1.4em]" :class="fileTone[t.file]" /><b class="text-[0.4375em]" :class="fileTone[t.file]">{{ t.file }}</b></span>
            <IllustMarkIcon v-else-if="t.mark" :mark="t.mark" class="size-[75%]" />
            <span v-else-if="t.icon" class="grid size-[78%] place-items-center rounded-full" :class="t.tone ?? 'bg-accent-soft text-accent'"><UIcon :name="t.icon" class="size-[60%]" /></span>
            <span v-else class="text-[0.5625em] font-bold text-muted">{{ t.label }}</span>
          </span>
        </div>
        <IllustChip v-else-if="l.kind === 'chip'" :label="l.label" :icon="l.icon" :tone="l.tone ?? 'default'" size="sm" />
        <!-- 달력 -->
        <div v-else-if="l.kind === 'calendar'" class="grid grid-cols-4 gap-[0.5em]">
          <div v-for="d in l.days" :key="d.n" class="h-[4.2em] rounded-[0.7em] p-[0.5em]" :class="d.n === l.sel ? 'illust-float relative z-10 bg-default ring-2 ring-primary' : 'bg-default/80 ring-1 ring-default'">
            <span class="grid size-[1.6em] place-items-center rounded-full text-[0.625em] font-bold" :class="d.n === l.sel ? 'bg-primary text-white' : 'text-toned'">{{ d.n }}</span>
            <span v-if="d.n === l.sel && l.selLabel" class="mt-[0.4em] block rounded-[0.4em] bg-primary py-[0.25em] text-center text-[0.5em] font-semibold whitespace-nowrap text-white">{{ l.selLabel }}</span>
            <span v-else-if="d.tag" class="mt-[0.4em] block rounded-[0.3em] px-[0.4em] py-[0.15em] text-[0.45em] font-semibold" :class="d.tone ?? 'bg-emerald-50 text-emerald-700'">{{ d.tag }}</span>
          </div>
        </div>
        <IllustDoc v-else-if="l.kind === 'doc'" v-bind="l.doc" />
        <IllustReceipt v-else-if="l.kind === 'receipt'" v-bind="l.receipt" />
        <IllustSeal v-else-if="l.kind === 'seal'" faint class="size-full" />
      </div>
    </template>
  </IllustStage>
</template>
