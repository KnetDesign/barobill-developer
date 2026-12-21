/** 레퍼런스 2 장면 레이어 타입 */
export type R2Tone = 'blue' | 'green' | 'red' | 'amber' | 'gray' | 'navy' | 'yellow'
export interface R2Row { w?: number, hl?: boolean, pill?: [string, R2Tone], dim?: boolean, label?: string }
export type R2Layer =
  | { kind: 'window', at: string, title: string, icon?: string, tag?: string, plate?: boolean, rows?: R2Row[], fields?: { label?: string, w?: number, active?: boolean, ok?: boolean, text?: string }[], toggles?: boolean[], stats?: R2Tone[], button?: string, noValues?: boolean, z?: number }
  | { kind: 'invoice', at: string, stack?: string, z?: number }
  | { kind: 'receipt', at: string, z?: number }
  | { kind: 'doc', at: string, title: string, icon?: string, lines?: number, total?: boolean, z?: number }
  | { kind: 'button', at: string, label: string, icon?: string, tone?: 'blue' | 'green', cursor?: boolean, z?: number }
  | { kind: 'check', at: string, z?: number }
  | { kind: 'chip', at: string, label: string, icon?: string, z?: number }
  | { kind: 'badge', at: string, label: string, tone: R2Tone, icon?: string, z?: number }
  | { kind: 'tile', at: string, icon?: string, label?: string, sub?: string, tone?: R2Tone | 'white', badge?: string, z?: number }
  | { kind: 'person', at: string, title: string, icon?: string, button?: string, buttonTone?: 'blue' | 'green', z?: number }
  | { kind: 'phone', at: string, title: string, yellow?: boolean, rows?: number, button?: string, z?: number }
  | { kind: 'calendar', at: string, hl?: number, z?: number }
  | { kind: 'arrow', d: string, dashed?: boolean, head?: boolean, z?: number }
  | { kind: 'dot', at: string, z?: number }
  | { kind: 'card', at: string, z?: number }
  | { kind: 'bars', at: string, values: number[], z?: number }
  | { kind: 'donut', at: string, z?: number }
  | { kind: 'coupon', at: string, title: string, z?: number }
  | { kind: 'files', at: string, types: string[], z?: number }
  | { kind: 'faxmachine', at: string, z?: number }
  | { kind: 'bubble', at: string, title: string, tone?: 'yellow' | 'blue', lines?: number, button?: string, stack?: number, z?: number }
  | { kind: 'passbook', at: string, holder?: string, ok?: boolean, amount?: string, z?: number }
  | { kind: 'cert', at: string, stamp?: string, stampTone?: 'red' | 'green' | 'amber', z?: number }
  | { kind: 'envelope', at: string, z?: number }
  | { kind: 'steps', at: string, n: number, cur: number, z?: number }
