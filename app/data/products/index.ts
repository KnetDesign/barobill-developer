/**
 * 상품 상세 데이터 목록 — slug로 찾는다.
 * - tax-invoice: 기준 페이지(손으로 작성, 검토 표시 포함)
 * - generated.json: 화면설계서에서 자동 추출(scripts/wireframe/products.py) — 1-1과 같은 골격인 11개 상품
 * - 숫자 띠(01)와 연동·보안(03-2)은 전 상품 공통 블록이라 1-1 값을 함께 쓴다(화면설계서 '전 상품 공통 블록').
 */
import type { ProductPage } from './types'
import { taxInvoice } from './tax-invoice'
import generated from './generated.json'

const common = { stats: taxInvoice.stats, security: taxInvoice.security }

export const products: Record<string, ProductPage> = {
  [taxInvoice.slug]: taxInvoice,
  ...Object.fromEntries(Object.entries(generated as unknown as Record<string, ProductPage>).map(([k, v]) => [k, { ...common, ...v }]))
}
export type { ProductPage }
