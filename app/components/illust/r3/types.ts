/** 레퍼런스 3 장면 타입 */
export interface R3Scene {
  variant: 'chips' | 'bars' | 'tag'
  ratio?: number
  rows?: { icon: string, label: string }[][]
  bars?: number[]
  ticks?: string[]
  hl?: number
  people?: { initial: string, tone?: string }[]
  tooltip?: { label: string, at?: string }
  tag?: { label: string, icon: string, at?: string, rotate?: number }
  cursor?: { label: string, at?: string, tone?: 'blue' | 'violet' }
  check?: boolean
  target?: string
  hlAll?: boolean
  steps?: { label: string, done?: boolean, cur?: boolean }[]
}
