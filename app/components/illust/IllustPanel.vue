<script setup lang="ts">
/**
 * 앞에 뜬 카드(설계서 v64 카드 기획팀 AI 시안 공통) — 섹션을 위에서 아래로 쌓는다.
 * 상태색: ok=초록 · warn=주황 · bad=빨강 · accent=Primary. 그래픽 내부 목업이라 팔레트 색 예외. 데이터는 가상 예시.
 */
type Tone = 'ok' | 'warn' | 'bad' | 'accent' | 'muted' | 'strike'
export type IllustMark = 'nts' | 'barobill' | 'hometax' | 'kakao' | 'bell' | string
export type IllustSec =
  | { t: 'head', title: string, sub?: string, icon?: string, mark?: IllustMark, badge?: string, tone?: Tone, right?: string, size?: 'lg' }
  | { t: 'kv', rows: [string, string, Tone?][], mono?: boolean }
  | { t: 'checks', rows: [string, string?][] }
  | { t: 'toggles', rows: { label: string, sub?: string, on?: boolean, hl?: boolean }[] }
  | { t: 'table', cols: string[], rows: { c: string[], mark?: Tone, tag?: string, hl?: boolean }[] }
  | { t: 'fields', rows: [string, string, ('active' | 'ok')?][], cols?: 2 }
  | { t: 'seg', opts: string[], sel?: number }
  | { t: 'radios', opts: string[], sel: number }
  | { t: 'progress', label: string, value: string, pct: number }
  | { t: 'steps', labels: string[], cur: number, subs?: string[] }
  | { t: 'timeline', rows: { date: string, title: string, sub?: string, tag?: string, tone?: Tone, on?: boolean }[] }
  | { t: 'note', text: string, tone?: Tone, right?: string, icon?: string }
  | { t: 'button', label: string, ghost?: string, icon?: string, cursor?: boolean }
  | { t: 'banner', label: string, tone?: Tone }
  | { t: 'bars', rows: [string, string, number][] }
  | { t: 'files', rows: [string, string, string?][] }
  | { t: 'stats', rows: [string, string, Tone?][] }
  | { t: 'text', text: string, muted?: boolean, box?: boolean }
  | { t: 'cover', title: string, label?: string, tone?: 'yellow' | 'brand' }
  | { t: 'flow', from: string, to: string, toTone?: Tone, label?: string }
defineProps<{ secs: IllustSec[] }>()
const txt: Record<string, string> = { ok: 'text-emerald-600', warn: 'text-amber-600', bad: 'text-rose-600', accent: 'text-accent', muted: 'text-muted', strike: 'text-dimmed line-through' }
const pill: Record<string, string> = { ok: 'bg-emerald-50 text-emerald-700', warn: 'bg-amber-50 text-amber-700', bad: 'bg-rose-50 text-rose-600', accent: 'bg-accent-soft text-accent', muted: 'bg-muted text-muted' }
const fileTone: Record<string, string> = { PDF: 'bg-rose-50 text-rose-500', JPG: 'bg-violet-50 text-violet-500', HWP: 'bg-sky-50 text-sky-600', DOCX: 'bg-blue-50 text-blue-600', XLSX: 'bg-emerald-50 text-emerald-600', PPTX: 'bg-orange-50 text-orange-500' }
</script>

<template>
  <div class="overflow-hidden rounded-[1em] bg-default ring-1 ring-default">
    <template v-for="(s, i) in secs" :key="i">
      <!-- 머리 -->
      <div v-if="s.t === 'head'" class="flex items-center gap-[0.6em] px-[1.1em] pt-[1em]" :class="i === secs.length - 1 ? 'pb-[1em]' : 'pb-[0.5em]'">
        <IllustMarkIcon v-if="s.mark" :mark="s.mark" class="size-[2.1em] shrink-0" />
        <span v-else-if="s.icon" class="grid size-[1.9em] shrink-0 place-items-center rounded-[0.5em]" :class="s.tone ? pill[s.tone] : 'bg-accent-soft text-accent'"><UIcon :name="s.icon" class="size-[1.15em]" /></span>
        <div class="min-w-0 flex-1">
          <p class="font-bold whitespace-nowrap text-highlighted" :class="s.size === 'lg' ? 'text-[1em]' : 'text-[0.8125em]'">{{ s.title }}</p>
          <p v-if="s.sub" class="mt-[0.1em] truncate text-[0.5625em] text-muted">{{ s.sub }}</p>
        </div>
        <span v-if="s.badge" class="shrink-0 rounded-full px-[0.8em] py-[0.2em] text-[0.5625em] font-semibold whitespace-nowrap" :class="pill[s.tone ?? 'accent']">{{ s.badge }}</span>
        <span v-if="s.right" class="shrink-0 text-[0.5625em] whitespace-nowrap text-muted">{{ s.right }}</span>
      </div>
      <!-- 키-값 -->
      <dl v-else-if="s.t === 'kv'" class="space-y-[0.55em] px-[1.1em] py-[0.5em] text-[0.625em]">
        <div v-for="r in s.rows" :key="r[0]" class="flex items-center justify-between gap-[1em] whitespace-nowrap">
          <dt class="text-muted">{{ r[0] }}</dt><dd class="font-semibold" :class="[r[2] ? txt[r[2]] : 'text-highlighted', s.mono && 'font-mono']">{{ r[1] }}</dd>
        </div>
      </dl>
      <!-- 체크 목록 -->
      <ul v-else-if="s.t === 'checks'" class="space-y-[0.6em] px-[1.1em] py-[0.5em] text-[0.6875em]">
        <li v-for="r in s.rows" :key="r[0]" class="flex items-center gap-[0.5em] whitespace-nowrap">
          <UIcon name="i-tabler-circle-check-filled" class="size-[1.25em] shrink-0 text-emerald-500" /><span class="flex-1 font-semibold text-highlighted">{{ r[0] }}</span><span v-if="r[1]" class="font-bold text-highlighted">{{ r[1] }}</span>
        </li>
      </ul>
      <!-- 토글 -->
      <ul v-else-if="s.t === 'toggles'" class="space-y-[0.3em] px-[0.8em] py-[0.4em]">
        <li v-for="r in s.rows" :key="r.label" class="flex items-center gap-[0.5em] rounded-[0.6em] px-[0.4em] py-[0.35em]" :class="r.hl && 'bg-accent-soft/60 ring-1 ring-accent-line'">
          <div class="min-w-0 flex-1"><p class="text-[0.6875em] font-semibold whitespace-nowrap text-highlighted">{{ r.label }}</p><p v-if="r.sub" class="text-[0.5em] text-muted">{{ r.sub }}</p></div>
          <span class="flex h-[1.1em] w-[2em] shrink-0 items-center rounded-full p-[0.15em]" :class="r.on !== false ? 'justify-end bg-emerald-500' : 'bg-accented'"><i class="size-[0.8em] rounded-full bg-white" /></span>
        </li>
      </ul>
      <!-- 표 -->
      <div v-else-if="s.t === 'table'" class="px-[0.8em] py-[0.4em]">
        <div class="grid gap-x-[0.8em] border-b border-default px-[0.4em] pb-[0.4em] text-[0.5em] whitespace-nowrap text-dimmed" :style="{ gridTemplateColumns: `repeat(${s.cols.length}, auto)` }">
          <span v-for="(c, j) in s.cols" :key="c" :class="j ? 'text-right' : ''">{{ c }}</span>
        </div>
        <div v-for="(r, k) in s.rows" :key="k" class="mt-[0.2em] grid items-center gap-x-[0.8em] rounded-[0.5em] px-[0.4em] py-[0.45em] text-[0.5625em] whitespace-nowrap" :class="r.hl && 'bg-amber-50 ring-1 ring-amber-300'" :style="{ gridTemplateColumns: `repeat(${s.cols.length}, auto)` }">
          <template v-for="(c, j) in r.c" :key="j">
            <span v-if="j === r.c.length - 1 && (r.mark || r.tag)" class="justify-self-end">
              <span v-if="r.tag" class="rounded-full px-[0.7em] py-[0.15em] font-semibold" :class="pill[r.mark ?? 'muted']">{{ r.tag }}</span>
              <UIcon v-else :name="r.mark === 'ok' ? 'i-tabler-circle-check-filled' : 'i-tabler-alert-circle-filled'" class="size-[1.4em]" :class="txt[r.mark!]" />
            </span>
            <span v-else :class="[j ? 'text-right tabular-nums text-toned' : 'font-semibold text-highlighted']">{{ c }}</span>
          </template>
        </div>
      </div>
      <!-- 입력칸 -->
      <div v-else-if="s.t === 'fields'" class="grid gap-[0.5em] px-[1.1em] py-[0.4em]" :class="s.cols === 2 && 'grid-cols-2'">
        <label v-for="r in s.rows" :key="r[0]" class="block">
          <span class="text-[0.5em] text-muted">{{ r[0] }}</span>
          <span class="mt-[0.2em] flex items-center justify-between rounded-[0.45em] px-[0.6em] py-[0.4em] text-[0.625em] font-semibold whitespace-nowrap text-highlighted ring-1" :class="r[2] === 'active' ? 'ring-2 ring-primary' : r[2] === 'ok' ? 'bg-emerald-50/60 ring-emerald-400' : 'ring-default'">
            {{ r[1] }}<UIcon v-if="r[2] === 'ok'" name="i-tabler-circle-check-filled" class="size-[1.2em] text-emerald-500" />
          </span>
        </label>
      </div>
      <!-- 세그먼트 -->
      <div v-else-if="s.t === 'seg'" class="mx-[1.1em] my-[0.4em] flex rounded-[0.55em] bg-muted p-[0.2em] text-[0.625em]">
        <span v-for="(o, j) in s.opts" :key="o" class="flex-1 rounded-[0.45em] py-[0.35em] text-center whitespace-nowrap" :class="j === (s.sel ?? 0) ? 'bg-default font-semibold text-highlighted ring-1 ring-default' : 'text-muted'">{{ o }}</span>
      </div>
      <!-- 라디오 -->
      <ul v-else-if="s.t === 'radios'" class="space-y-[0.3em] px-[0.8em] py-[0.4em] text-[0.625em]">
        <li v-for="(o, j) in s.opts" :key="o" class="flex items-center gap-[0.6em] rounded-[0.5em] px-[0.6em] py-[0.4em]" :class="j === s.sel ? 'bg-accent-soft font-semibold text-highlighted ring-1 ring-accent-line' : 'text-toned'">
          <span class="grid size-[1.1em] place-items-center rounded-full ring-1" :class="j === s.sel ? 'ring-primary' : 'ring-(--ui-border-accented)'"><i v-if="j === s.sel" class="size-[0.55em] rounded-full bg-primary" /></span>{{ o }}
        </li>
      </ul>
      <!-- 진행 -->
      <div v-else-if="s.t === 'progress'" class="px-[1.1em] py-[0.4em]">
        <p class="flex items-end justify-between text-[0.625em] text-toned">{{ s.label }}<b class="text-[1.5em] text-highlighted">{{ s.value }}</b></p>
        <div class="mt-[0.4em] h-[0.45em] overflow-hidden rounded-full bg-muted"><i class="block h-full rounded-full bg-emerald-500" :style="{ width: `${s.pct}%` }" /></div>
      </div>
      <!-- 가로 단계 -->
      <div v-else-if="s.t === 'steps'" class="px-[1.1em] py-[0.6em]">
        <div class="relative flex justify-between">
          <i class="absolute top-[0.55em] right-[0.6em] left-[0.6em] h-[0.15em] bg-accented" />
          <i class="absolute top-[0.55em] left-[0.6em] h-[0.15em] bg-primary" :style="{ width: `calc(${(Math.min(s.cur, s.labels.length - 1) / (s.labels.length - 1)) * 100}% - 1.2em)` }" />
          <span v-for="(l, j) in s.labels" :key="l" class="relative z-10 flex flex-col items-center gap-[0.3em]">
            <span class="grid size-[1.25em] place-items-center rounded-full" :class="j < s.cur ? 'bg-primary text-white' : j === s.cur ? 'bg-primary ring-4 ring-accent-soft' : 'bg-default ring-2 ring-(--ui-border-accented)'"><UIcon v-if="j < s.cur" name="i-tabler-check" class="size-[0.8em]" /></span>
            <span class="text-[0.5em] font-semibold whitespace-nowrap" :class="j <= s.cur ? 'text-accent' : 'text-muted'">{{ l }}</span>
            <span v-if="s.subs" class="-mt-[0.3em] text-[0.45em] text-dimmed">{{ s.subs[j] }}</span>
          </span>
        </div>
      </div>
      <!-- 세로 타임라인 -->
      <ul v-else-if="s.t === 'timeline'" class="relative px-[1.1em] py-[0.4em]">
        <i class="absolute top-[1.2em] bottom-[1.2em] left-[1.65em] w-px bg-accented" />
        <li v-for="r in s.rows" :key="r.date + r.title" class="relative flex items-center gap-[0.7em] py-[0.35em]">
          <span class="z-10 grid size-[1.1em] shrink-0 place-items-center rounded-full bg-default ring-2" :class="r.on ? 'ring-primary' : 'ring-accent-line'"><i v-if="r.on" class="size-[0.5em] rounded-full bg-primary" /></span>
          <span class="w-[3.2em] shrink-0 font-mono text-[0.5625em] text-muted">{{ r.date }}</span>
          <div class="min-w-0 flex-1"><p class="text-[0.625em] font-semibold whitespace-nowrap text-highlighted">{{ r.title }}</p><p v-if="r.sub" class="text-[0.5em] text-muted">{{ r.sub }}</p></div>
          <span v-if="r.tag" class="rounded-full px-[0.7em] py-[0.15em] text-[0.5em] font-semibold whitespace-nowrap" :class="pill[r.tone ?? 'ok']">{{ r.tag }}</span>
        </li>
      </ul>
      <!-- 한 줄 알림 -->
      <p v-else-if="s.t === 'note'" class="mx-[0.8em] my-[0.4em] flex items-center gap-[0.45em] rounded-[0.55em] px-[0.6em] py-[0.5em] text-[0.5625em] font-semibold whitespace-nowrap" :class="pill[s.tone ?? 'ok']">
        <UIcon :name="s.icon ?? (s.tone === 'warn' || s.tone === 'bad' ? 'i-tabler-alert-circle-filled' : 'i-tabler-circle-check-filled')" class="size-[1.3em] shrink-0" /><span class="flex-1">{{ s.text }}</span><span v-if="s.right" class="font-bold">{{ s.right }}</span>
      </p>
      <!-- 버튼 -->
      <div v-else-if="s.t === 'button'" class="flex gap-[0.4em] px-[1.1em] pt-[0.4em] pb-[1em]">
        <span v-if="s.ghost" class="flex-1 rounded-[0.55em] py-[0.55em] text-center text-[0.625em] font-semibold text-toned ring-1 ring-default">{{ s.ghost }}</span>
        <span class="relative flex flex-1 items-center justify-center gap-[0.35em] rounded-[0.55em] bg-primary py-[0.55em] text-[0.6875em] font-semibold whitespace-nowrap text-white">
          <UIcon v-if="s.icon" :name="s.icon" class="size-[1.1em]" />{{ s.label }}
          <UIcon v-if="s.cursor" name="i-tabler-pointer-filled" class="absolute -right-[0.3em] -bottom-[0.9em] size-[1.5em] text-highlighted drop-shadow" />
        </span>
      </div>
      <!-- 가운데 띠 -->
      <p v-else-if="s.t === 'banner'" class="mx-auto my-[0.4em] w-fit rounded-full px-[1em] py-[0.3em] text-[0.5625em] font-semibold" :class="pill[s.tone ?? 'ok']">{{ s.label }}</p>
      <!-- 막대 -->
      <ul v-else-if="s.t === 'bars'" class="space-y-[0.55em] px-[1.1em] py-[0.4em]">
        <li v-for="r in s.rows" :key="r[0]">
          <p class="flex justify-between text-[0.5625em] whitespace-nowrap"><b class="text-highlighted">{{ r[0] }}</b><span class="font-mono text-toned">{{ r[1] }}</span></p>
          <div class="mt-[0.2em] h-[0.3em] rounded-full bg-muted"><i class="block h-full rounded-full bg-primary" :style="{ width: `${r[2]}%` }" /></div>
        </li>
      </ul>
      <!-- 파일 -->
      <ul v-else-if="s.t === 'files'" class="space-y-[0.45em] px-[1.1em] py-[0.4em]">
        <li v-for="r in s.rows" :key="r[1]" class="flex items-center gap-[0.55em] text-[0.625em] whitespace-nowrap">
          <span class="grid h-[1.8em] w-[1.8em] shrink-0 place-items-center rounded-[0.35em] text-[0.5em] font-bold" :class="fileTone[r[0]] ?? 'bg-muted text-muted'">{{ r[0] }}</span>
          <span class="flex-1 font-semibold text-highlighted">{{ r[1] }}</span><span v-if="r[2]" class="text-[0.9em] text-muted">{{ r[2] }}</span>
        </li>
      </ul>
      <!-- 요약 숫자 -->
      <div v-else-if="s.t === 'stats'" class="grid gap-[0.4em] px-[1.1em] py-[0.4em]" :style="{ gridTemplateColumns: `repeat(${s.rows.length}, 1fr)` }">
        <div v-for="r in s.rows" :key="r[0]" class="rounded-[0.55em] px-[0.6em] py-[0.45em] ring-1 ring-default"><p class="text-[0.5em] text-muted">{{ r[0] }}</p><p class="text-[0.75em] font-bold whitespace-nowrap" :class="r[2] ? txt[r[2]] : 'text-highlighted'">{{ r[1] }}</p></div>
      </div>
      <!-- 글 -->
      <p v-else-if="s.t === 'text'" class="mx-[1.1em] my-[0.3em] text-[0.625em] leading-[1.6] whitespace-pre-line" :class="[s.muted ? 'text-muted' : 'text-default', s.box && 'rounded-[0.5em] px-[0.7em] py-[0.5em] ring-1 ring-default']">{{ s.text }}</p>
      <!-- 표지 띠(알림톡 도착 · 브랜드 메시지) -->
      <div v-else-if="s.t === 'cover'" class="px-[1.1em] py-[0.8em]" :class="s.tone === 'brand' ? 'bg-gradient-to-br from-violet-600 to-fuchsia-500 text-white' : 'bg-amber-300 text-slate-900'">
        <p v-if="s.label" class="w-fit rounded-full bg-white/90 px-[0.7em] py-[0.1em] text-[0.5em] font-bold text-violet-700" :class="s.tone !== 'brand' && 'hidden'">{{ s.label }}</p>
        <p class="text-[0.75em] font-bold whitespace-pre-line" :class="s.tone === 'brand' && 'mt-[0.4em] text-[0.95em] leading-[1.3]'">
          <UIcon v-if="s.tone !== 'brand'" name="i-tabler-message-circle-filled" class="mr-[0.3em] size-[1.1em] align-[-0.15em]" />{{ s.title }}
        </p>
      </div>
      <!-- 전 → 후 -->
      <div v-else-if="s.t === 'flow'" class="flex items-center gap-[0.5em] px-[1.1em] py-[0.3em] text-[0.5625em] whitespace-nowrap">
        <span v-if="s.label" class="w-[5.5em] font-bold text-highlighted">{{ s.label }}</span>
        <span class="rounded-full bg-emerald-50 px-[0.7em] py-[0.15em] font-semibold text-emerald-700">{{ s.from }}</span>
        <UIcon name="i-tabler-arrow-right" class="size-[1.1em] text-dimmed" />
        <span class="rounded-full px-[0.7em] py-[0.15em] font-semibold" :class="pill[s.toTone ?? 'warn']">{{ s.to }}</span>
      </div>
    </template>
  </div>
</template>
