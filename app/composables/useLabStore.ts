/**
 * Design Lab 상태 — 슬롯 배치(assignments)와 저장한 조합(presets)
 * - 브라우저 localStorage에 저장(검토 도구 · 서버 없음). JSON 내보내기/가져오기로 팀과 공유.
 * - 슬롯 key = 와이어프레임 페이지 id + DOM 경로(예: p-main:2.0.1.3) — 원본 HTML 구조 기준이라
 *   화면설계서가 바뀌면 fingerprint 비교로 '위치 확인 필요'를 표시한다.
 */
import { labComponent, labDefaults } from '~/utils/lab-registry'

export interface LabLook {
  component: string
  variant: string
  tone: string
  grain: boolean | null
  radius: number
  values: Record<string, unknown>
}

export interface LabAssignment extends LabLook {
  key: string
  pageId: string
  pageTitle: string
  section: string
  label: string
  fingerprint: string
  size: string
  updatedAt: number
}

export interface LabPreset extends LabLook {
  id: string
  name: string
  createdAt: number
}

interface LabState {
  version: 1
  assignments: Record<string, LabAssignment>
  presets: LabPreset[]
}

const KEY = 'bbl-lab-v1'
let state: LabState | null = null

function load(): LabState {
  const empty: LabState = { version: 1, assignments: {}, presets: [] }
  if (typeof window === 'undefined') return empty
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return empty
    const parsed = JSON.parse(raw)
    return { ...empty, ...parsed }
  } catch { return empty }
}

export function newLook(component: string, over: Partial<LabLook> = {}): LabLook {
  const def = labComponent(component)
  return {
    component,
    variant: def?.variants[0]?.id ?? '',
    tone: def?.defaultTone ?? 'blue',
    grain: null,
    radius: 8,
    values: { ...labDefaults(component) },
    ...over
  }
}

export function useLabStore() {
  if (!state) {
    state = reactive(load()) as LabState
    if (typeof window !== 'undefined') {
      watch(() => state, (v) => {
        try { localStorage.setItem(KEY, JSON.stringify(v)) } catch { /* 용량 초과 무시 */ }
      }, { deep: true })
      window.addEventListener('storage', (e) => {
        if (e.key === KEY && e.newValue && state) {
          try { Object.assign(state, JSON.parse(e.newValue)) } catch { /* noop */ }
        }
      })
    }
  }
  const s = state

  function assign(slot: Omit<LabAssignment, keyof LabLook | 'updatedAt'>, look: LabLook) {
    s.assignments[slot.key] = { ...slot, ...JSON.parse(JSON.stringify(look)), updatedAt: Date.now() }
  }
  function update(key: string, patch: Partial<LabLook>) {
    const a = s.assignments[key]
    if (!a) return
    Object.assign(a, patch, { updatedAt: Date.now() })
  }
  function remove(key: string) { delete s.assignments[key] }
  function clearAll() { s.assignments = {} }

  function savePreset(name: string, look: LabLook) {
    const id = `pr_${Date.now().toString(36)}`
    s.presets.unshift({ id, name, createdAt: Date.now(), ...JSON.parse(JSON.stringify(look)) })
    return id
  }
  function removePreset(id: string) { s.presets = s.presets.filter(p => p.id !== id) }

  function exportJson() {
    return JSON.stringify({ ...s, exportedAt: new Date().toISOString(), source: 'BAROBILL Design Lab' }, null, 2)
  }
  function importJson(text: string, mode: 'merge' | 'replace' = 'merge') {
    const data = JSON.parse(text) as Partial<LabState>
    if (!data || typeof data !== 'object' || !('assignments' in data)) throw new Error('Design Lab 내보내기 파일이 아닙니다.')
    if (mode === 'replace') {
      s.assignments = data.assignments ?? {}
      s.presets = data.presets ?? []
    } else {
      Object.assign(s.assignments, data.assignments ?? {})
      const ids = new Set(s.presets.map(p => p.id))
      s.presets.push(...(data.presets ?? []).filter(p => !ids.has(p.id)))
    }
  }

  return { state: s, assign, update, remove, clearAll, savePreset, removePreset, exportJson, importJson }
}

export function downloadText(name: string, text: string) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }))
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}
