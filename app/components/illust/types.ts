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

export interface IllustSceneConfig { label: string, back: IllustBlock, front: IllustBlock, seal?: boolean, chip?: { label: string, icon?: string } }
