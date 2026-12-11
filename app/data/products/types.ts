/**
 * API 상품 상세(1-1 ~ 1-13) 공통 데이터 형식.
 * 화면설계서 1-1 전자세금계산서가 골격의 기준 페이지 — 다른 상품은 같은 형식으로 문구만 채운다.
 * review: 근거·동의·사실 확인이 필요한 항목(ConfirmTag, ?clean=1이면 숨김)
 */
export interface Link { label: string, to: string, external?: boolean }
export interface ImageBox { caption: string, ref?: string, icon?: string }

export interface ProductPage {
  slug: string
  name: string
  seo: { title: string, description: string }
  hero: {
    badge?: { label: string, logo?: 'nts' }
    eyebrow?: string
    title: string
    description: string
    primary: Link
    secondary: Link
    image: ImageBox
  }
  logos?: { title: string, items: string[], review?: string }
  stats?: { items: { label: string, value: string, mark?: string, desc: string, review?: string }[], footnote?: string }
  useCases?: {
    eyebrow?: string
    title: string[]
    scenes: { label: string, title: string, desc: string, image: ImageBox }[]
    structures: { label: string, title: string, desc: string, to: string, image: ImageBox }[]
    review?: string
  }
  features?: {
    eyebrow?: string
    title: string
    items: { title: string, desc: string, icon: string }[]
    spec: { label: string, lines: (string | Link)[] }[]
    note?: string
    link?: Link
  }
  security?: {
    eyebrow: string
    title: string[]
    lead: string
    cards: { title: string, desc: string, icon: string, chips?: string[], list?: string[], link?: Link, image?: ImageBox, wide?: 'image-left' | 'image-right' }[]
    review?: string
  }
  related?: {
    title: string[]
    stages: { label: string, items: { title: string, desc: string, icon: string, to?: string, current?: boolean }[] }[]
  }
  /** FAQ 답: content(첫 문장) + 선택 defs(정의 목록, 항목별 하위 목록) · list(글머리 목록) · note(덧붙임). 화면설계서 .a 구조 그대로 */
  faq?: { title: string, items: FaqItem[] }
  cta: { title: string[], lead?: string, primary: Link, secondary?: Link, docs?: Link, checks?: string[] }
}

export interface FaqItem {
  label: string
  content: string
  defs?: { term: string, desc: string, list?: string[] }[]
  list?: string[]
  note?: string
}
