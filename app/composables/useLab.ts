/**
 * Design Lab 상태 — 브라우저(localStorage)에만 저장되는 검토 메모.
 * 서버로 보내지 않는다. '답변 복사'로 텍스트를 만들어 Claude 대화창에 붙이면 에이전트가 원본 데이터에 반영한다.
 */
import { useStorage } from '@vueuse/core'
import refs from '~/data/lab/references.json'

export type PinMark = 'core' | 'detail' | 'exclude'
export interface PinNote { mark?: PinMark, attrs: string[], memo?: string }

export const MARKS: { id: PinMark, label: string }[] = [
  { id: 'core', label: '핵심' },
  { id: 'detail', label: '디테일만' },
  { id: 'exclude', label: '제외' }
]

export function useLabNotes() {
  const notes = useStorage<Record<string, PinNote>>('bb-lab-pins-v1', {}, undefined, { initOnMounted: true })
  const get = (id: string): PinNote => notes.value[id] ?? { attrs: [] }
  function setMark(id: string, m: PinMark) {
    const n = get(id)
    notes.value = { ...notes.value, [id]: { ...n, mark: n.mark === m ? undefined : m } }
  }
  function toggleAttr(id: string, a: string) {
    const n = get(id)
    const attrs = n.attrs.includes(a) ? n.attrs.filter(x => x !== a) : [...n.attrs, a]
    notes.value = { ...notes.value, [id]: { ...n, attrs } }
  }
  function setMemo(id: string, memo: string) { notes.value = { ...notes.value, [id]: { ...get(id), memo } } }
  const count = computed(() => Object.values(notes.value).filter(n => n.mark || n.attrs.length || n.memo).length)
  const exportText = computed(() => {
    const A = refs.attrs as Record<string, string>
    const lines = refs.pins.flatMap((p) => {
      const n = notes.value[p.id]
      if (!n || (!n.mark && !n.attrs.length && !n.memo)) return []
      const mark = MARKS.find(m => m.id === n.mark)?.label ?? '—'
      return [`${p.id} ${p.title} · ${mark}${n.attrs.length ? ' · 좋은 점: ' + n.attrs.map(a => A[a]).join(', ') : ''}${n.memo ? ' · 메모: ' + n.memo : ''}`]
    })
    return lines.length ? '[레퍼런스 주석]\n' + lines.join('\n') : ''
  })
  return { notes, get, setMark, toggleAttr, setMemo, count, exportText }
}

export function useLabProbe() {
  return useStorage<Record<string, string | string[]>>('bb-lab-probe-v1', {}, undefined, { initOnMounted: true })
}

export async function copyText(t: string) {
  try { await navigator.clipboard.writeText(t); return true } catch { return false }
}

/** 핀 이미지 경로: 정적 패키지(아티팩트) 빌드에서는 로컬 사본, 그 외에는 원본 URL */
export function pinSrc(p: { src: string, local: string }) {
  const cfg = useRuntimeConfig()
  return cfg.public.labLocalPins ? `${cfg.app.baseURL.replace(/\/$/, '')}${p.local}` : p.src
}

/** 핀 이미지를 못 불러올 때(정적 패키지에 이미지 미포함 등) 측정 팔레트 띠로 대체 */
export function pinPlaceholder(p: { title: string, w: number, h: number, palette: (string | number)[][] }) {
  let x = 0
  const bands = p.palette.map(([hex, pct]) => {
    const w = (Number(pct) / 100) * p.w
    const r = `<rect x="${x.toFixed(1)}" y="0" width="${(w + 1).toFixed(1)}" height="${p.h}" fill="${hex}"/>`
    x += w
    return r
  }).join('')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${p.w} ${p.h}">${bands}<rect x="0" y="${p.h - 64}" width="${p.w}" height="64" fill="rgba(0,0,0,.55)"/><text x="24" y="${p.h - 26}" font-family="sans-serif" font-size="22" fill="#fff">이미지 미포함 · 측정 팔레트</text></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}
export function onPinError(e: Event, p: Parameters<typeof pinPlaceholder>[0]) {
  const img = e.target as HTMLImageElement
  if (!img.src.startsWith('data:')) img.src = pinPlaceholder(p)
}

/** Lab 화면 테마 — 사이트 컬러 모드와 분리. 기본 다크(참고 사이트 기본 셋팅) */
export function useLabTheme() {
  const theme = useStorage<'dark' | 'light'>('bb-lab-theme', 'dark', undefined, { initOnMounted: true })
  const isDark = computed(() => theme.value === 'dark')
  const toggle = () => { theme.value = isDark.value ? 'light' : 'dark' }
  const overlay = computed(() => (isDark.value ? 'lab' : 'lab lab-light'))
  return { theme, isDark, toggle, overlay }
}
