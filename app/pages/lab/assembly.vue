<script setup lang="ts">
/** 조립도 — 재료부터 페이지까지 무엇이 무엇으로 조립되는지 한 장으로. 노드를 누르면 연결된 것만 남는다. */
import { buildAssembly, LAYERS, type AsmNode, type Layer } from '~/utils/assembly'
import { useWsPicks, nuxtUiDoc, MAT_GROUPS } from '~/composables/useWorkspace'
import { mainSections } from '~/utils/workspace'

definePageMeta({ layout: 'lab' })
useHead({ title: 'Design Lab · 조립도' })

const { nodes, edges, byLayer, deg } = buildAssembly()
const { adoptedMap } = useWsPicks()
const sel = ref<string | null>(null)
const adoptedOnly = ref(false)

const isAdopted = (n: AsmNode) => n.layer !== 'section' || n.v === 'base' || adoptedMap.value[n.sec!] === n.v
/** 채택안 기준: 채택(또는 공통)된 섹션과, 그 섹션이 쓰는 것만 남긴다 */
const visible = computed(() => {
  if (!adoptedOnly.value) return null
  const keep = new Set<string>(['page:main'])
  for (const n of byLayer.section) if (isAdopted(n)) { keep.add(n.id); for (const x of edges.get(n.id) ?? []) keep.add(x) }
  for (const id of [...keep]) if (nodes.get(id)?.layer === 'part') for (const x of edges.get(id) ?? []) keep.add(x)
  return keep
})
const columns = computed(() => LAYERS.map(l => ({ ...l, items: byLayer[l.id].filter(n => !visible.value || visible.value.has(n.id)) })))
const related = computed(() => sel.value ? new Set([sel.value, ...(edges.get(sel.value) ?? [])]) : null)
const state = (n: AsmNode) => !related.value ? 'idle' : n.id === sel.value ? 'on' : related.value.has(n.id) ? 'near' : 'off'
const toggle = (id: string) => (sel.value = sel.value === id ? null : id)

const cur = computed(() => (sel.value ? nodes.get(sel.value) : undefined))
const curLinks = computed(() => {
  if (!cur.value) return []
  const ns = [...(edges.get(cur.value.id) ?? [])].map(id => nodes.get(id)!).filter(n => !visible.value || visible.value.has(n.id))
  return LAYERS.map(l => ({ ...l, items: ns.filter(n => n.layer === l.id) })).filter(g => g.items.length)
})
const curAction = computed(() => {
  const n = cur.value
  if (!n) return null
  if (n.layer === 'section') return { to: { path: '/lab', query: { s: n.sec, v: n.v } }, label: '워크스페이스에서 보기', ext: false }
  if (n.layer === 'page') return { to: { path: '/lab', query: { s: 'all' } }, label: '채택안 조합 보기', ext: false }
  if (n.layer === 'ui') return { to: nuxtUiDoc(n.label), label: 'Nuxt UI 문서', ext: true }
  return { to: { path: '/lab/materials' }, label: '재료 페이지', ext: false }
})
const TOKEN_ORDER = ['copy', 'color', 'typo', 'layout', 'recipe']
const tokenGroups = (items: AsmNode[]) => TOKEN_ORDER.map(k => MAT_GROUPS.find(g => g.kind === k)!).filter(g => items.some(n => n.kind === g.kind)).map(g => ({ ...g, items: items.filter(n => n.kind === g.kind) }))
const counts = computed(() => Object.fromEntries(columns.value.map(c => [c.id, c.items.length])) as Record<Layer, number>)
const adoptedCount = computed(() => mainSections.filter(s => s.variants.length > 1 && adoptedMap.value[s.id]).length)
const choiceCount = mainSections.filter(s => s.variants.length > 1).length

const flow = [
  { no: '01', title: '문서', body: '기획(PROJECT) · UX(화면설계서) · 비주얼(스타일 DNA·토큰) 세 문서가 기준', to: '/lab/dna' },
  { no: '02', title: '재료', body: '문구(content JSON)·토큰·타이포·레시피를 화면 밖에서 먼저 정리', to: '/lab/materials' },
  { no: '03', title: '조립', body: '부품 → 섹션 시안 → 페이지 순으로 쌓는다 (이 지도)', to: null },
  { no: '04', title: '판정 · 되채우기', body: '빈 곳은 화면이 아니라 문서에 먼저 쓰고 재료부터 다시', to: '/lab/picks' }
]
</script>

<template>
  <div class="lab-wrap pt-14 md:pt-20">
    <div class="lab-label"><span>Assembly map</span></div>
    <div class="mt-10 grid gap-10 lg:grid-cols-12">
      <div class="lg:col-span-7">
        <h1 class="lab-h1">조립도</h1>
        <p class="lab-lead mt-5">메인 페이지가 어떤 재료와 부품으로 조립되는지 한 장에 펼쳤습니다. 노드를 누르면 그것과 연결된 것만 남습니다. 토큰 하나를 바꿀 때 영향받는 섹션, 섹션 시안 하나가 끌고 오는 부품을 바로 확인할 수 있습니다.</p>
      </div>
      <dl class="grid grid-cols-3 self-end border-y border-[var(--lab-line)] lg:col-span-5">
        <div class="py-5"><dt class="lab-cap lab-mute">재료 + UI</dt><dd class="lab-mono mt-1 text-[32px] font-semibold leading-none">{{ counts.token + counts.ui }}</dd></div>
        <div class="border-l border-[var(--lab-line)] py-5 pl-5"><dt class="lab-cap lab-mute">부품</dt><dd class="lab-mono mt-1 text-[32px] font-semibold leading-none">{{ counts.part }}</dd></div>
        <div class="border-l border-[var(--lab-line)] py-5 pl-5"><dt class="lab-cap lab-mute">채택 섹션</dt><dd class="lab-mono mt-1 text-[32px] font-semibold leading-none">{{ adoptedCount }}<small class="lab-dim text-[16px]">/{{ choiceCount }}</small></dd></div>
      </dl>
    </div>

    <ol class="mt-12 grid border-l border-t border-[var(--lab-line)] sm:grid-cols-2 lg:grid-cols-4">
      <li v-for="f in flow" :key="f.no" class="border-b border-r border-[var(--lab-line)]" :class="f.to ? '' : 'bg-[var(--lab-panel)]'">
        <component :is="f.to ? 'NuxtLink' : 'div'" :to="f.to ?? undefined" class="block h-full px-5 py-5" :class="f.to && 'hover:bg-[var(--lab-panel)]'">
          <p class="lab-mono lab-dim text-[12px]">{{ f.no }}</p>
          <p class="lab-kicker mt-2 flex items-center gap-1">{{ f.title }}<UIcon v-if="f.to" name="i-lucide-arrow-up-right" class="lab-dim size-3.5" /></p>
          <p class="lab-cap lab-mute mt-1.5">{{ f.body }}</p>
        </component>
      </li>
    </ol>

    <div class="mt-12 flex flex-wrap items-center gap-2">
      <button type="button" class="lab-chip" :aria-pressed="adoptedOnly" @click="adoptedOnly = !adoptedOnly"><UIcon name="i-lucide-check-check" class="size-4" />채택안 기준으로 보기</button>
      <button v-if="sel" type="button" class="lab-chip" @click="sel = null"><UIcon name="i-lucide-x" class="size-4" />선택 해제</button>
      <p class="lab-cap lab-dim ml-auto">{{ adoptedOnly && !adoptedCount ? '아직 채택한 시안이 없어 공통 섹션만 보입니다' : '선 대신 강조로 연결을 보여 줍니다 · 숫자는 연결 수' }}</p>
    </div>

    <div class="mt-4 grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
      <div class="overflow-x-auto border border-[var(--lab-line)]">
        <div class="grid min-w-[1040px] grid-cols-5 divide-x divide-[var(--lab-line)]">
          <section v-for="col in columns" :key="col.id" class="flex min-w-0 flex-col" :aria-label="col.label">
            <header class="border-b border-[var(--lab-line)] px-4 py-4">
              <p class="lab-mono lab-dim text-[12px]">{{ col.no }} · {{ col.items.length }}</p>
              <p class="lab-kicker mt-1">{{ col.label }}</p>
              <p class="lab-cap lab-dim mt-0.5">{{ col.hint }}</p>
            </header>
            <div class="max-h-[720px] flex-1 overflow-y-auto p-2">
              <template v-for="grp in (col.id === 'token' ? tokenGroups(col.items) : [{ kind: col.id, label: '', items: col.items }])" :key="grp.kind">
                <p v-if="grp.label" class="lab-cap lab-dim px-2 pb-1 pt-3 first:pt-1">{{ grp.label }}</p>
                <button
                  v-for="n in grp.items" :key="n.id" type="button"
                  class="asm-node" :data-state="state(n)" :aria-pressed="sel === n.id" @click="toggle(n.id)"
                >
                  <span class="min-w-0 flex-1">
                    <span class="block truncate" :class="n.layer === 'token' ? 'lab-mono text-[12.5px]' : 'text-[13.5px]'">{{ n.label }}</span>
                    <span v-if="n.layer === 'section' || n.layer === 'page'" class="lab-cap lab-dim block truncate">{{ n.sub }}</span>
                  </span>
                  <span v-if="n.reviewOnly" class="lab-badge !px-1.5 !py-0 !text-[11px]">검토</span>
                  <UIcon v-if="n.layer === 'section' && n.v !== 'base' && adoptedMap[n.sec!] === n.v" name="i-lucide-check" class="size-3.5 text-[var(--lab-accent)]" aria-label="채택" />
                  <span class="lab-mono lab-dim text-[11.5px]">{{ deg(n.id) }}</span>
                </button>
              </template>
            </div>
          </section>
        </div>
      </div>

      <aside class="xl:sticky xl:top-20 xl:self-start">
        <div class="lab-panel border border-[var(--lab-line)] p-5">
          <template v-if="cur">
            <p class="lab-cap lab-dim">{{ LAYERS.find(l => l.id === cur!.layer)?.label }}{{ cur.layer === 'token' ? ' · ' + cur.sub : '' }}</p>
            <p class="lab-h3 mt-1 break-all">{{ cur.label }}</p>
            <p v-if="cur.layer === 'section' || cur.layer === 'page'" class="lab-cap lab-mute mt-1">{{ cur.sub }}</p>
            <p v-if="cur.reviewOnly" class="lab-cap lab-mute mt-2">검토 전용 요소 — 운영 화면에서는 빠집니다(?clean=1).</p>
            <component
              :is="curAction!.ext ? 'a' : 'NuxtLink'" v-if="curAction"
              v-bind="curAction.ext ? { href: curAction.to, target: '_blank', rel: 'noopener' } : { to: curAction.to }"
              class="lab-btn mt-4 w-full" data-variant="ghost"
            >
              {{ curAction.label }}<UIcon :name="curAction.ext ? 'i-lucide-arrow-up-right' : 'i-lucide-arrow-right'" class="size-4" />
            </component>
            <div v-for="g in curLinks" :key="g.id" class="mt-5">
              <p class="lab-cap lab-dim">{{ g.label }} · {{ g.items.length }}</p>
              <div class="mt-2 flex flex-wrap gap-1.5">
                <button v-for="n in g.items" :key="n.id" type="button" class="lab-badge hover:text-[var(--lab-ink)]" @click="sel = n.id">{{ n.layer === 'section' ? n.label.split(' ')[0] + ' ' + (n.v === 'base' ? '공통' : n.v!.toUpperCase()) : n.label }}</button>
              </div>
            </div>
          </template>
          <template v-else>
            <p class="lab-kicker">노드를 선택하세요</p>
            <p class="lab-cap lab-mute mt-2">재료를 누르면 그걸 쓰는 부품과 섹션이, 섹션 시안을 누르면 그 시안이 끌고 오는 재료와 부품이 남습니다. 채택 표시(✓)는 워크스페이스 판정과 연결돼 있습니다.</p>
            <p class="lab-cap lab-dim mt-4">관계는 코드 정적 스캔(materials-index)에서 계산합니다. 아이콘은 제외했습니다.</p>
          </template>
        </div>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.asm-node {
  display: flex; align-items: center; gap: 8px; width: 100%;
  min-height: 36px; padding: 6px 8px; text-align: left;
  color: var(--lab-ink); border: 1px solid transparent; cursor: pointer;
  transition: opacity .15s, background-color .15s, border-color .15s;
}
.asm-node:hover { background: var(--lab-panel); }
.asm-node[data-state="on"] { background: var(--lab-tag-bg); color: var(--lab-tag-ink); }
.asm-node[data-state="on"] .lab-dim { color: inherit; opacity: .7; }
.asm-node[data-state="near"] { border-color: var(--lab-line-strong); background: var(--lab-panel); }
.asm-node[data-state="off"] { opacity: .28; }
</style>
