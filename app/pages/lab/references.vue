<script setup lang="ts">
import refs from '~/data/lab/references.json'

definePageMeta({ layout: 'lab' })
const { overlay } = useLabTheme()
useHead({ title: '레퍼런스 · BAROBILL Design Lab' })

type Pin = typeof refs.pins[number]
const A = refs.attrs as Record<string, string>
const { get, setMark, toggleAttr, setMemo, count, exportText } = useLabNotes()

const tab = ref<string>('all')
const tabs = computed(() => [
  { id: 'all', label: '전체', n: refs.pins.length },
  ...refs.families.map(f => ({ id: f.id, label: `${f.id} · ${f.name}`, n: refs.pins.filter(p => p.family === f.id).length })),
  { id: 'mine', label: '주석 단 핀', n: count.value }
])
const list = computed(() => tab.value === 'all' ? refs.pins : tab.value === 'mine' ? refs.pins.filter(p => { const n = get(p.id); return n.mark || n.attrs.length || n.memo }) : refs.pins.filter(p => p.family === tab.value))
const family = computed(() => refs.families.find(f => f.id === tab.value))

const active = ref<Pin | null>(null)
const open = computed({ get: () => !!active.value, set: (v: boolean) => { if (!v) active.value = null } })
const copied = ref(false)
async function copy() { copied.value = await copyText(exportText.value); setTimeout(() => (copied.value = false), 1800) }
const markTone = (m?: string) => m === 'core' ? 'accent' : m === 'exclude' ? 'warn' : undefined
</script>

<template>
  <div>
    <section class="lab-wrap pt-16 md:pt-24">
      <div class="lab-label"><span>Reference Board</span></div>
      <div class="grid gap-8 py-14 md:grid-cols-[minmax(0,1fr)_minmax(0,.8fr)] md:py-16">
        <div>
          <h1 class="lab-h1">레퍼런스 보드</h1>
          <p class="lab-lead mt-6">Pinterest 보드의 핀을 한 장씩 측정했습니다. 각 핀에 <b class="text-[var(--lab-ink)]">핵심 · 디테일만 · 제외</b>를 표시하고, 좋았던 속성을 고르면 스타일 DNA의 근거로 쓰입니다. 말로 설명하지 않아도 됩니다.</p>
        </div>
        <div class="lab-small lab-mute self-end border-l border-[var(--lab-line)] pl-6">
          <p><span class="lab-badge mr-2">출처</span>보드 RSS · {{ refs.meta.fetchedAt }} 수집 · RSS {{ refs.meta.rssItems }}개 중 이미지 {{ refs.meta.withImage }}장</p>
          <p class="mt-3">{{ refs.meta.note }}</p>
        </div>
      </div>
    </section>

    <section class="lab-wrap">
      <div class="lab-tabs" role="tablist" aria-label="레퍼런스 가족">
        <button v-for="t in tabs" :key="t.id" type="button" role="tab" :aria-selected="tab === t.id" @click="tab = t.id">{{ t.label }}<small>{{ t.n }}</small></button>
      </div>
      <p v-if="family" class="lab-small lab-mute mt-6 max-w-[48em]">{{ family.desc }}</p>
      <p v-if="tab === 'mine' && !list.length" class="lab-small lab-mute py-16 text-center">아직 주석을 단 핀이 없습니다. 핀 카드에서 핵심·디테일만·제외를 눌러 보세요.</p>

      <div class="mt-8 gap-4 [column-fill:_balance] sm:columns-2 lg:columns-3 xl:columns-4">
        <article v-for="p in list" :key="p.id" class="lab-card mb-4 break-inside-avoid">
          <button type="button" class="block w-full text-left" :aria-label="`${p.id} ${p.title} 자세히 보기`" @click="active = p">
            <img :src="pinSrc(p)" @error="onPinError($event, p)" :alt="p.title" :width="p.w" :height="p.h" loading="lazy" referrerpolicy="no-referrer" class="block h-auto w-full bg-[var(--lab-panel-2)]">
          </button>
          <LabPalette :palette="p.palette" />
          <div class="p-5">
            <div class="flex items-center justify-between gap-2">
              <span class="lab-mono lab-dim text-[12.5px]">{{ p.id.toUpperCase() }} · {{ p.family }}</span>
              <span v-if="get(p.id).mark" class="lab-badge" :data-tone="markTone(get(p.id).mark)">{{ MARKS.find(m => m.id === get(p.id).mark)?.label }}</span>
            </div>
            <h2 class="mt-3 text-[16px] font-semibold leading-snug">{{ p.title }}</h2>
            <p class="lab-cap lab-mute mt-2">{{ p.note }}</p>
            <div class="mt-4 flex flex-wrap gap-1.5" role="group" :aria-label="`${p.id} 판단`">
              <button v-for="m in MARKS" :key="m.id" type="button" class="lab-chip !min-h-8 !px-2.5 !text-[12.5px]" :data-tone="m.id === 'core' ? 'accent' : undefined" :aria-pressed="get(p.id).mark === m.id" @click="setMark(p.id, m.id)">{{ m.label }}</button>
              <button type="button" class="lab-chip !min-h-8 !px-2.5 !text-[12.5px] ml-auto" @click="active = p">속성·메모</button>
            </div>
          </div>
        </article>
      </div>
    </section>

    <div v-if="count" class="sticky bottom-0 z-30 border-t border-[var(--lab-line)] bg-[color-mix(in_srgb,var(--lab-bg)_92%,transparent)] backdrop-blur-md">
      <div class="lab-wrap flex flex-wrap items-center gap-3 py-3">
        <span class="lab-small">주석 <b class="lab-mono">{{ count }}</b>건 · 이 브라우저에 저장됨</span>
        <button type="button" class="lab-btn ml-auto" @click="copy">{{ copied ? '복사됨 — 대화창에 붙여 주세요' : '주석 답변 복사' }}</button>
      </div>
    </div>

    <USlideover v-model:open="open" :title="active ? `${active.id.toUpperCase()} · ${active.title}` : ''" :description="active?.note" :ui="{ content: `${overlay} max-w-xl`, header: 'border-b border-[var(--lab-line)]', title: 'text-[var(--lab-ink)]', description: 'text-[var(--lab-mute)]' }">
      <template #body>
        <div v-if="active" class="space-y-8">
          <img :src="pinSrc(active)" @error="onPinError($event, active)" :alt="active.title" referrerpolicy="no-referrer" class="block h-auto w-full">
          <div>
            <p class="lab-kicker">측정 팔레트 <span class="lab-dim font-normal">면적 비율</span></p>
            <div class="mt-3"><LabPalette :palette="active.palette" labels /></div>
          </div>
          <div>
            <p class="lab-kicker">판단</p>
            <div class="mt-3 flex flex-wrap gap-2">
              <button v-for="m in MARKS" :key="m.id" type="button" class="lab-chip" :data-tone="m.id === 'core' ? 'accent' : undefined" :aria-pressed="get(active.id).mark === m.id" @click="setMark(active.id, m.id)">{{ m.label }}</button>
            </div>
          </div>
          <div>
            <p class="lab-kicker">좋았던 속성 <span class="lab-dim font-normal">여러 개 · 에이전트 관찰: {{ active.attrs.map(a => A[a]).join(', ') }}</span></p>
            <div class="mt-3 flex flex-wrap gap-2">
              <button v-for="(label, k) in A" :key="k" type="button" class="lab-chip" :aria-pressed="get(active.id).attrs.includes(String(k))" @click="toggleAttr(active.id, String(k))">{{ label }}</button>
            </div>
          </div>
          <div>
            <label :for="`memo-${active.id}`" class="lab-kicker">메모</label>
            <textarea :id="`memo-${active.id}`" :value="get(active.id).memo" rows="3" placeholder="예: 판 가장자리 빛만 좋음, 색은 너무 밝음" class="mt-3 w-full border border-[var(--lab-line-strong)] bg-transparent p-3 text-[16px] outline-none focus:border-[var(--lab-accent)]" @change="setMemo(active.id, ($event.target as HTMLTextAreaElement).value)" />
          </div>
          <a :href="active.link" target="_blank" rel="noopener" class="lab-small lab-mute inline-flex items-center gap-1 hover:text-[var(--lab-ink)]">Pinterest에서 원본 보기<UIcon name="i-lucide-arrow-up-right" class="size-3.5" /></a>
        </div>
      </template>
    </USlideover>
  </div>
</template>
