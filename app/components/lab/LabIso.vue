<script setup lang="ts">
/**
 * 아이소메트릭 라인 일러스트 — Design Lab 섹션 카드의 시그니처 그래픽.
 * 바로빌 심볼의 캡슐·겹친 판 모티프를 30° 아이소메트릭 박스로 표현한다.
 */
type Box = { x: number, y: number, z: number, w: number, d: number, h: number, inset?: number, lines?: number, accent?: boolean }
type Scene = { boxes: Box[], links?: [number, number][] }

const props = withDefaults(defineProps<{ scene?: string, align?: 'center' | 'right' }>(), { scene: 'plates', align: 'right' })

const scenes: Record<string, Scene> = {
  plates: { boxes: [0, 1, 2].map(i => ({ x: 0, y: 0, z: i * 34, w: 120, d: 120, h: 8, inset: 14, accent: i === 2 })), links: [[0, 1], [1, 2]] },
  board: { boxes: Array.from({ length: 12 }, (_, i) => ({ x: (i % 4) * 58, y: Math.floor(i / 4) * 58, z: (i * 7) % 3 === 0 ? 14 : 0, w: 48, d: 48, h: 5, inset: 8, accent: i === 5 })), links: [[5, 2], [5, 9], [5, 4]] },
  dna: { boxes: [{ x: 0, y: 0, z: 0, w: 150, d: 110, h: 6, lines: 5 }, { x: 18, y: 18, z: 40, w: 60, d: 60, h: 6, inset: 10, accent: true }, { x: 92, y: 30, z: 26, w: 44, d: 44, h: 6, inset: 8 }], links: [[1, 0], [2, 0]] },
  materials: { boxes: [...[0, 1, 2, 3, 4].map((i): Box => ({ x: i * 34, y: 0, z: 0, w: 28, d: 28, h: 10 + i * 9, accent: i === 3 })), { x: 0, y: 60, z: 0, w: 164, d: 70, h: 6, inset: 12 }] },
  probe: { boxes: [{ x: 0, y: 0, z: 0, w: 90, d: 110, h: 6, inset: 10 }, { x: 112, y: 0, z: 0, w: 90, d: 110, h: 6, inset: 10, accent: true }, { x: 66, y: 130, z: 0, w: 70, d: 22, h: 6 }], links: [[0, 2], [1, 2]] },
  ledger: { boxes: [0, 1, 2, 3, 4].map(i => ({ x: 0, y: 0, z: i * 14, w: 150, d: 96, h: 3, lines: i === 4 ? 4 : 0, accent: i === 4 })) },
  verify: { boxes: [0, 1, 2, 3].map(i => ({ x: i * 54, y: 0, z: i * 16, w: 44, d: 90, h: 8, inset: 8, accent: i === 3 })), links: [[0, 1], [1, 2], [2, 3]] },
  loop: { boxes: Array.from({ length: 6 }, (_, i) => { const a = i / 6 * Math.PI * 2; return { x: 90 + Math.cos(a) * 90, y: 90 + Math.sin(a) * 90, z: 0, w: 40, d: 40, h: 8, inset: 8, accent: i === 0 } }), links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]] }
}

const C = Math.cos(Math.PI / 6), S = Math.sin(Math.PI / 6)
const r1 = (v: number) => Math.round(v * 10) / 10
const P = (x: number, y: number, z: number) => [r1((x - y) * C), r1((x + y) * S - z)] as const
type Pt = readonly [number, number]
const pts = (a: Pt[]) => a.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')

const drawn = computed(() => {
  const sc = scenes[props.scene] ?? scenes.plates!
  const order = sc.boxes.map((b, i) => ({ b, i })).sort((p, q) => (p.b.z - q.b.z) || ((p.b.x + p.b.y) - (q.b.x + q.b.y)))
  const all: (readonly [number, number])[] = []
  const shapes = order.map(({ b, i }) => {
    const t = b.z + b.h
    const top = [P(b.x, b.y, t), P(b.x + b.w, b.y, t), P(b.x + b.w, b.y + b.d, t), P(b.x, b.y + b.d, t)]
    const right = [P(b.x + b.w, b.y, b.z), P(b.x + b.w, b.y + b.d, b.z), P(b.x + b.w, b.y + b.d, t), P(b.x + b.w, b.y, t)]
    const front = [P(b.x, b.y + b.d, b.z), P(b.x + b.w, b.y + b.d, b.z), P(b.x + b.w, b.y + b.d, t), P(b.x, b.y + b.d, t)]
    all.push(...top, ...right, ...front)
    const k = b.inset ?? 0
    const inner = k ? [P(b.x + k, b.y + k, t), P(b.x + b.w - k, b.y + k, t), P(b.x + b.w - k, b.y + b.d - k, t), P(b.x + k, b.y + b.d - k, t)] : null
    const rows = Array.from({ length: b.lines ?? 0 }, (_, r): [Pt, Pt] => { const yy = b.y + (b.d / ((b.lines ?? 0) + 1)) * (r + 1); return [P(b.x + 12, yy, t), P(b.x + b.w * (r % 2 ? .55 : .8), yy, t)] })
    return { i, top: pts(top), right: pts(right), front: pts(front), inner: inner && pts(inner), rows, accent: !!b.accent, center: P(b.x + b.w / 2, b.y + b.d / 2, t) }
  })
  const byIdx = Object.fromEntries(shapes.map(s => [s.i, s]))
  const links = (sc.links ?? []).map(([a, b]) => [byIdx[a]!.center, byIdx[b]!.center] as const)
  const xs = all.map(p => p[0]), ys = all.map(p => p[1])
  const pad = 14
  const vb = [Math.min(...xs) - pad, Math.min(...ys) - pad, Math.max(...xs) - Math.min(...xs) + pad * 2, Math.max(...ys) - Math.min(...ys) + pad * 2]
  return { shapes, links, vb: vb.map(v => v.toFixed(1)).join(' ') }
})
</script>

<template>
  <svg :viewBox="drawn.vb" :preserveAspectRatio="align === 'right' ? 'xMaxYMid meet' : 'xMidYMid meet'" class="block size-full" fill="none" aria-hidden="true">
    <line v-for="(l, k) in drawn.links" :key="'l' + k" :x1="l[0][0]" :y1="l[0][1]" :x2="l[1][0]" :y2="l[1][1]" stroke="var(--lab-iso-dim)" stroke-width="1" stroke-dasharray="2 3" />
    <g v-for="s in drawn.shapes" :key="s.i" stroke-linejoin="round" vector-effect="non-scaling-stroke">
      <polygon :points="s.right" fill="var(--lab-panel-2)" stroke="var(--lab-iso-dim)" stroke-width="1" />
      <polygon :points="s.front" fill="var(--lab-panel-2)" stroke="var(--lab-iso-dim)" stroke-width="1" />
      <polygon :points="s.top" fill="var(--lab-panel-2)" :stroke="s.accent ? 'var(--lab-accent)' : 'var(--lab-iso)'" stroke-width="1.1" />
      <polygon v-if="s.inner" :points="s.inner" :stroke="s.accent ? 'var(--lab-accent)' : 'var(--lab-iso-dim)'" stroke-width="1" />
      <line v-for="(r, k) in s.rows" :key="k" :x1="r[0][0]" :y1="r[0][1]" :x2="r[1][0]" :y2="r[1][1]" stroke="var(--lab-iso-dim)" stroke-width="1" />
    </g>
    <circle v-for="(l, k) in drawn.links" :key="'n' + k" :cx="l[1][0]" :cy="l[1][1]" r="2.2" fill="var(--lab-ink)" />
  </svg>
</template>
