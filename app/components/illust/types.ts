/** 상품 이미지 장면 설정 — app/data/illustrations.ts에서 상품별로 채운다 */
import type { IllustRow } from './IllustList.vue'

type Tok = [string, ('k' | 's' | 'n' | 'm' | 't')?]
export type IllustBlock =
  | { kind: 'code', title?: string, lines: Tok[][], status?: string }
  | { kind: 'list', window?: string, windowIcon?: string, title?: string, icon?: string, badge?: string, rows: IllustRow[], action?: string }
  | { kind: 'form', window: string, windowIcon?: string, title: string, fields: [string, string][], button?: string }
  | { kind: 'calendar', day?: number, note?: string }
  | { kind: 'doc', title: string, icon?: string, badge?: string, fields?: [string, string][], total?: [string, string], stamp?: string }
  | { kind: 'phone', kind2?: string, sender: string, title?: string, text: string, button?: string, image?: boolean, time?: string }
  | { kind: 'verify', title: string, icon?: string, inputs?: [string, string][], result: string, detail?: string, tone?: 'ok' | 'warn' }
  | { kind: 'status', title: string, sub?: string, icon?: string, tone?: 'ok' | 'warn' }

/** Hero 구도(설계서 v64 · REF-119·146·148·149·153·157·161·165·169·176·183): 업무 화면(뒤) + 짙은 남색 API 코드 창 + 결과 카드(앞) + 기관·형식 타일 */
export interface IllustHeroCode { title?: string, status?: string, lines: Tok[][], result?: string }
export interface IllustTile { label: string, icon?: string, more?: boolean }

export interface IllustSceneConfig {
  label: string, back?: IllustBlock, front: IllustBlock, seal?: boolean, chip?: { label: string, icon?: string }
  code?: IllustHeroCode, tiles?: IllustTile[]
}

/** 레이어 장면(IllustLayers) — 설계서 v64 기획팀 AI 시안 구도 */
import type { IllustApp } from './IllustAppBackdrop.vue'
import type { IllustSec } from './IllustPanel.vue'
type LTone = 'ok' | 'warn' | 'bad' | 'accent' | 'muted'
type CTok = [string, ('k' | 'p' | 's' | 'n' | 'm' | 'c' | 't')?]
type At = { at?: string, float?: boolean }
export type IllustLayer = At & (
  | { kind: 'app', app: IllustApp }
  | { kind: 'panel', secs: IllustSec[] }
  | { kind: 'code', lines: CTok[][], result?: string, tabs?: boolean, numbers?: boolean, title?: string }
  | { kind: 'lift', cells: string[], sub?: string, tag?: [string, LTone?], amount?: string, button?: string, cursor?: boolean }
  | { kind: 'toast', title: string, sub?: string, sub2?: string, dark?: boolean, mark?: string, check?: boolean }
  | { kind: 'phone', sender: string, from?: string, bubble?: string, secs?: IllustSec[] }
  | { kind: 'tiles', items: { label: string, icon?: string, tone?: string, mark?: string, file?: string, card?: string }[], size?: string, justify?: string }
  | { kind: 'chip', label: string, icon?: string, tone?: 'primary' | 'default' | 'soft' }
  | { kind: 'calendar', days: { n: number, tag?: string, tone?: string }[], sel?: number, selLabel?: string }
  | { kind: 'doc', doc: { title: string, icon?: string, badge?: string, fields?: [string, string][], total?: [string, string], stamp?: string } }
  | { kind: 'receipt', receipt: { title: string, sub?: string, rows: [string, string][], item?: [string, string], amounts?: [string, string][], total: [string, string], foot?: [string, string] } }
  | { kind: 'seal' }
  | { kind: 'path', d: string, dashed?: boolean, muted?: boolean }
  | { kind: 'orbit', cx: number, cy: number, rx: number, ry: number }
  | { kind: 'dot' }
)
export interface IllustLayersConfig { label: string, layers: IllustLayer[], units?: number }
