import type { FormError } from '@nuxt/ui'

/** 시안용 폼 검증 — 라이브러리 없이 UForm :validate 에 넘긴다. [필드, 통과 조건, 오류 문구] */
type Rule = [name: string, check: (v: any, state: any) => boolean, message: string]

export const isEmail = (v: unknown) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v ?? '').trim())
export const isBizNo = (v: unknown) => /^\d{3}-?\d{2}-?\d{5}$/.test(String(v ?? '').trim())
export const filled = (v: unknown) => Array.isArray(v) ? v.length > 0 : typeof v === 'boolean' ? v : String(v ?? '').trim().length > 0

export function makeValidator(rules: Rule[]) {
  return (state: any): FormError[] => rules.filter(([n, c]) => !c(state[n], state)).map(([name, , message]) => ({ name, message }))
}

/** 사업자번호 입력 시 000-00-00000 형태로 맞춘다 */
export function formatBizNo(v: string) {
  const d = v.replace(/\D/g, '').slice(0, 10)
  return d.length > 5 ? `${d.slice(0, 3)}-${d.slice(3, 5)}-${d.slice(5)}` : d.length > 3 ? `${d.slice(0, 3)}-${d.slice(3)}` : d
}
