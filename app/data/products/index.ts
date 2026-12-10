/** 상품 상세 데이터 목록 — slug로 찾는다. 새 상품은 같은 형식의 파일을 추가하고 여기에 등록한다. */
import type { ProductPage } from './types'
import { taxInvoice } from './tax-invoice'

export const products: Record<string, ProductPage> = {
  [taxInvoice.slug]: taxInvoice
}
export type { ProductPage }
