/**
 * Design Lab 워크스페이스 상태 — 시안 판정(채택·비채택·보류)과 재료 계산.
 * 판정은 이 브라우저(localStorage)에만 저장된다. '판정 복사'로 텍스트를 만들어 Claude에게 전달한다.
 */
import { useStorage } from '@vueuse/core'
import index from '~/data/lab/materials-index.json'
import spec from '~/data/lab/wireframe-spec.json'
import { mainSections, type VariantId, type WsVariant, variantKey } from '~/utils/workspace'

export type Verdict = 'adopt' | 'reject' | 'hold'
export interface WsPick { verdict: Verdict, memo?: string, at: string }
export const VERDICTS: { id: Verdict, label: string, icon: string }[] = [
  { id: 'adopt', label: '채택', icon: 'i-lucide-check' },
  { id: 'reject', label: '비채택', icon: 'i-lucide-x' },
  { id: 'hold', label: '보류', icon: 'i-lucide-pause' }
]

export function useWsPicks() {
  const picks = useStorage<Record<string, WsPick>>('bb-lab-ws-v1', {}, undefined, { initOnMounted: true })
  const get = (sec: string, v: VariantId) => picks.value[variantKey(sec, v)]
  function setVerdict(sec: string, v: VariantId, verdict: Verdict) {
    const key = variantKey(sec, v)
    const next = { ...picks.value }
    const cur = next[key]
    if (cur?.verdict === verdict) { delete next[key] } else {
      // 섹션당 채택은 하나 — 다른 시안의 채택은 보류로 내린다
      if (verdict === 'adopt') for (const [k, p] of Object.entries(next)) if (k.startsWith(sec + ':') && k !== key && p.verdict === 'adopt') next[k] = { ...p, verdict: 'hold' }
      next[key] = { memo: cur?.memo, verdict, at: new Date().toISOString().slice(0, 16).replace('T', ' ') }
    }
    picks.value = next
  }
  function setMemo(sec: string, v: VariantId, memo: string) {
    const key = variantKey(sec, v)
    const cur = picks.value[key]
    picks.value = { ...picks.value, [key]: { verdict: cur?.verdict ?? 'hold', at: cur?.at ?? new Date().toISOString().slice(0, 16).replace('T', ' '), memo } }
  }
  function clearAll() { picks.value = {} }
  const adoptedMap = computed(() => Object.fromEntries(Object.entries(picks.value).filter(([, p]) => p.verdict === 'adopt').map(([k]) => k.split(':') as [string, VariantId])))
  const count = computed(() => {
    const c = { adopt: 0, reject: 0, hold: 0 }
    for (const p of Object.values(picks.value)) c[p.verdict]++
    return c
  })
  const exportText = computed(() => {
    const lines: string[] = []
    for (const sec of mainSections) for (const v of sec.variants) {
      const p = picks.value[variantKey(sec.id, v.id)]
      if (!p) continue
      lines.push(`메인 ${sec.no} ${sec.name} · ${v.label}(${v.kind}: ${v.basis}) → ${VERDICTS.find(x => x.id === p.verdict)!.label}${p.memo ? ' · 사유: ' + p.memo : ''}`)
    }
    return lines.length ? '[시안 판정 — Design Lab 워크스페이스]\n' + lines.join('\n') : ''
  })
  return { picks, get, setVerdict, setMemo, clearAll, adoptedMap, count, exportText }
}

/* ---------------- 재료 ---------------- */
export type MatKind = 'copy' | 'ui' | 'local' | 'recipe' | 'typo' | 'color' | 'layout' | 'icon'
type Buckets = Record<'common' | 'a' | 'b', string[]>
type CompIndex = { file: string, concepts: string[] } & Record<MatKind, Buckets>
const comps = index.components as unknown as Record<string, CompIndex>

export const MAT_GROUPS: { kind: MatKind, label: string, hint: string }[] = [
  { kind: 'copy', label: '문구 데이터', hint: 'app/data/content/main.json · A/B/C 공용' },
  { kind: 'ui', label: 'Nuxt UI 컴포넌트', hint: 'ui.nuxt.com 공식 컴포넌트' },
  { kind: 'local', label: '프로젝트 컴포넌트', hint: 'app/components' },
  { kind: 'recipe', label: '빛 · 재질 레시피', hint: 'recipes.css · DNA v0.1 제안' },
  { kind: 'typo', label: '타이포그래피', hint: 'text-display ~ text-eyebrow' },
  { kind: 'color', label: '시맨틱 컬러', hint: 'tokens.json → 시맨틱 클래스' },
  { kind: 'layout', label: '레이아웃', hint: 'bb-container · bb-section' },
  { kind: 'icon', label: '아이콘 세트', hint: 'Iconify 로컬 번들' }
]

function bucketsFor(c: CompIndex, kind: MatKind, concept?: 'a' | 'b') {
  const b = c[kind]
  return concept ? [...b.common, ...b[concept]] : [...b.common, ...b.a, ...b.b]
}
/** 시안 하나가 쓰는 재료 — 하위 프로젝트 컴포넌트의 재료까지 포함 */
export function materialsOf(v: Pick<WsVariant, 'component' | 'concept'>) {
  const out = Object.fromEntries(MAT_GROUPS.map(g => [g.kind, new Set<string>()])) as Record<MatKind, Set<string>>
  const seen = new Set<string>()
  const visit = (name: string, concept?: 'a' | 'b') => {
    const c = comps[name]
    if (!c || seen.has(name)) return
    seen.add(name)
    for (const g of MAT_GROUPS) for (const x of bucketsFor(c, g.kind, concept)) out[g.kind].add(x)
    for (const child of bucketsFor(c, 'local', concept)) visit(child)
  }
  out.local.add(v.component)
  visit(v.component, v.concept)
  return out
}

/** LNB 전체 목록 — 항목별로 어느 섹션·시안이 쓰는지 */
export function materialCatalog() {
  const usage = new Map<string, { kind: MatKind, name: string, uses: { sec: string, no: string, secName: string, v: VariantId, label: string }[] }>()
  for (const sec of mainSections) for (const v of sec.variants) {
    const m = materialsOf(v)
    for (const g of MAT_GROUPS) for (const name of m[g.kind]) {
      const key = g.kind + ':' + name
      if (!usage.has(key)) usage.set(key, { kind: g.kind, name, uses: [] })
      usage.get(key)!.uses.push({ sec: sec.id, no: sec.no, secName: sec.name, v: v.id, label: v.label })
    }
  }
  return [...usage.values()]
}

/** 화면설계서가 'Tailwind 대응'에서 지정한 Nuxt UI 컴포넌트(전 페이지) */
export function specNuxtUi() {
  const count = new Map<string, Set<string>>()
  for (const p of spec.pages) for (const s of p.sections) for (const b of s.blocks) {
    const lines = [...b.common, ...Object.values(b.concept as Record<string, { t: string }[]>).flat()]
    for (const l of lines) for (const m of l.t.matchAll(/\bU[A-Z][a-z][A-Za-z]*\b/g)) {
      if (!count.has(m[0])) count.set(m[0], new Set())
      count.get(m[0])!.add(p.id)
    }
  }
  return [...count.entries()].map(([name, pages]) => ({ name, pages: [...pages] })).sort((a, b) => b.pages.length - a.pages.length)
}

export const nuxtUiDoc = (name: string) => `https://ui.nuxt.com/docs/components/${name.replace(/^U/, '').replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()}`
