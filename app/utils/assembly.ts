/**
 * Design Lab 조립도 — 재료 → 부품 → 섹션 시안 → 페이지 관계를 materials-index에서 계산한다.
 * 참고한 방식: 화면을 먼저 그리지 않고 문서 → 재료 → 조립 순으로 쌓고, 조립 관계를 한 장의 지도로 본다.
 * (출처: 디자이너DDD 영상 'Claude Code로 AI 티 안 나게…' 설명·챕터, vibedesignlab.net/showcase/lumenstate 레시피)
 */
import index from '~/data/lab/materials-index.json'
import { mainSections, type VariantId } from '~/utils/workspace'
import { materialsOf, MAT_GROUPS, type MatKind } from '~/composables/useWorkspace'

export type Layer = 'token' | 'ui' | 'part' | 'section' | 'page'
export interface AsmNode { id: string, layer: Layer, label: string, sub?: string, kind?: MatKind, sec?: string, v?: VariantId, reviewOnly?: boolean }

export const LAYERS: { id: Layer, no: string, label: string, hint: string }[] = [
  { id: 'token', no: '01', label: '재료', hint: '문구 · 토큰 · 타이포 · 레이아웃 · 레시피' },
  { id: 'ui', no: '02', label: 'Nuxt UI', hint: '공식 컴포넌트' },
  { id: 'part', no: '03', label: '부품', hint: '프로젝트 컴포넌트 · 그래픽' },
  { id: 'section', no: '04', label: '섹션 시안', hint: '화면설계 섹션 × A/B/C' },
  { id: 'page', no: '05', label: '페이지', hint: '채택안 조합' }
]

const TOKEN_KINDS: MatKind[] = ['copy', 'color', 'typo', 'layout', 'recipe']
const REVIEW_ONLY = new Set(['ConfirmTag', 'ReviewMockBadge'])
type Buckets = Record<'common' | 'a' | 'b', string[]>
const comps = index.components as unknown as Record<string, Record<MatKind, Buckets>>
const all = (b: Buckets) => [...b.common, ...b.a, ...b.b]

export function buildAssembly() {
  const nodes = new Map<string, AsmNode>()
  const edges = new Map<string, Set<string>>()
  const link = (a: string, b: string) => {
    if (a === b) return
    if (!edges.has(a)) edges.set(a, new Set())
    if (!edges.has(b)) edges.set(b, new Set())
    edges.get(a)!.add(b); edges.get(b)!.add(a)
  }
  const sectionComps = new Set(mainSections.flatMap(s => s.variants.map(v => v.component)))
  const matId = (kind: MatKind, name: string) => {
    if (kind === 'ui') return 'ui:' + name
    if (kind === 'local') return 'part:' + name
    return 'token:' + kind + ':' + name
  }
  const ensureMat = (kind: MatKind, name: string) => {
    if (kind === 'icon') return null
    if (kind === 'local' && sectionComps.has(name)) return null
    const id = matId(kind, name)
    if (!nodes.has(id)) {
      const layer: Layer = kind === 'ui' ? 'ui' : kind === 'local' ? 'part' : 'token'
      nodes.set(id, { id, layer, label: name, kind, sub: MAT_GROUPS.find(g => g.kind === kind)?.label, reviewOnly: REVIEW_ONLY.has(name) })
    }
    return id
  }

  nodes.set('page:main', { id: 'page:main', layer: 'page', label: '메인', sub: `${mainSections.length}개 섹션` })
  for (const sec of mainSections) for (const v of sec.variants) {
    const id = `sec:${sec.id}:${v.id}`
    nodes.set(id, { id, layer: 'section', label: `${sec.no} ${sec.name}`, sub: v.label === '공통' ? '공통' : `${v.label}안 · ${v.component}`, sec: sec.id, v: v.id })
    link(id, 'page:main')
    const m = materialsOf(v)
    for (const g of MAT_GROUPS) for (const name of m[g.kind]) {
      const mid = ensureMat(g.kind, name)
      if (mid) link(id, mid)
    }
  }
  // 부품 → 재료 (부품이 직접 쓰는 것)
  for (const n of [...nodes.values()].filter(n => n.layer === 'part')) {
    const c = comps[n.label]
    if (!c) continue
    for (const kind of [...TOKEN_KINDS, 'ui', 'local'] as MatKind[]) for (const name of all(c[kind])) {
      const mid = ensureMat(kind, name)
      if (mid) link(n.id, mid)
    }
  }
  const byLayer = Object.fromEntries(LAYERS.map(l => [l.id, [] as AsmNode[]])) as Record<Layer, AsmNode[]>
  for (const n of nodes.values()) byLayer[n.layer].push(n)
  const deg = (id: string) => edges.get(id)?.size ?? 0
  for (const l of LAYERS) {
    byLayer[l.id].sort(l.id === 'section'
      ? () => 0
      : l.id === 'token'
        ? (a, b) => TOKEN_KINDS.indexOf(a.kind!) - TOKEN_KINDS.indexOf(b.kind!) || deg(b.id) - deg(a.id)
        : (a, b) => deg(b.id) - deg(a.id) || a.label.localeCompare(b.label))
  }
  return { nodes, edges, byLayer, deg }
}
