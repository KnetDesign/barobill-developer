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
