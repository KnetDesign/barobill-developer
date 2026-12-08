/**
 * Design Lab 워크스페이스 — 페이지·섹션·시안 정의 (검토 도구 전용, 운영 코드와 분리)
 * 섹션 순서·이름은 화면설계 원본(docs/wireframe/source.html → app/data/lab/wireframe-spec.json)을 따른다.
 * A/B = 화면설계서의 컨셉 A판·B판을 구현한 것, C = 스타일 DNA v0.1을 입힌 제안(문구·구조 동일).
 */
import spec from '~/data/lab/wireframe-spec.json'
import { pageRegistry } from '~/utils/site'

export type VariantId = 'a' | 'b' | 'c' | 'base'
export interface WsVariant { id: VariantId, label: string, kind: '설계안' | '제안' | '공통', basis: string, component: string, concept?: 'a' | 'b' }
export interface WsSection { id: string, specId: string, no: string, name: string, dark?: boolean, variants: WsVariant[] }
export interface WsPage { id: string, name: string, group: string, route: string | null, ready: boolean, sections: WsSection[] }

const A = (component: string, basis: string): WsVariant => ({ id: 'a', label: 'A', kind: '설계안', basis, component, concept: 'a' })
const B = (component: string, basis: string): WsVariant => ({ id: 'b', label: 'B', kind: '설계안', basis, component, concept: 'b' })
const C = (component: string, basis: string): WsVariant => ({ id: 'c', label: 'C', kind: '제안', basis, component })
const BASE = (component: string, basis = '컨셉 공통 · 화면설계서 단일안'): WsVariant => ({ id: 'base', label: '공통', kind: '공통', basis, component })

export const mainSections: WsSection[] = [
  { id: 'm00', specId: 'm00', no: '00', name: 'GNB · 메가메뉴', variants: [BASE('AppHeader', '공통 헤더 · 메가메뉴 · 1024 미만 햄버거 패널')] },
  { id: 'm01', specId: 'm01', no: '01', name: 'Hero', dark: true, variants: [
    A('HomeHero', '컨셉 A판 = 안 C · 가운데 정렬 면 + 흐르는 로고 띠'),
    B('HomeHero', '컨셉 B판 = 안 A · 6:6 + 연결 도식 + 정지 로고 2줄'),
    C('HomeHeroC', '딥 블루 필드 + 적층 글래스 판 · 6:6 · 로고 띠는 A판 방식 · 영문 Inter 혼용')
  ] },
  { id: 'm02', specId: 'm02', no: '02', name: '왜 바로빌인가', variants: [BASE('HomeWhy', '세 기둥 카드 3장 · 컨셉 공통')] },
  { id: 'm02-1', specId: 'm02-1', no: '02-1', name: '운영 안정성', dark: true, variants: [
    A('HomeStability', '시각 패널 + 아코디언 (7:5)'),
    B('HomeStability', '머리말 + 숫자 칸 + 근거 4칸'),
    C('HomeStabilityC', '필드 면 위 글래스 패널 · 패널 칸과 아코디언이 함께 움직임 · 영문 Inter 혼용')
  ] },
  { id: 'm02-2', specId: 'm02-2', no: '02-2', name: '연동 편의성', variants: [A('HomeIntegration', '문서 화면 + 터미널 이미지 + 아코디언'), B('HomeIntegration', '머리말 + 그래픽 칸 셋 + 지원 한 줄')] },
  { id: 'm02-3', specId: 'm02-3', no: '02-3', name: '비용 경쟁력', variants: [A('HomeCost', '설문 결과 카드 + 아코디언'), B('HomeCost', '머리말 + 0원 카드 · 비교 카드 2칸')] },
  { id: 'm02-4', specId: 'm02-4', no: '02-4', name: '시작 절차', variants: [BASE('HomeStart', 'Stepper 3단계 · 컨셉 공통')] },
  { id: 'm03', specId: 'm03', no: '03', name: '상황별 솔루션', variants: [A('HomeSolutions', '텍스트 카드 목록'), B('HomeSolutions', '아이콘 칸이 붙은 카드 목록')] },
  { id: 'm04', specId: 'm04', no: '04', name: '고객 사례', variants: [A('HomeCases', '피처 카드 + 인터뷰 카드 2'), B('HomeCases', '큰 인용 + 로고 탭')] },
  { id: 'm05', specId: 'main-s10', no: '05', name: '자주 묻는 질문', variants: [BASE('HomeFaq', 'FAQ 아코디언 · 컨셉 공통')] },
  { id: 'm06', specId: 'main-s11', no: '06', name: '하단 CTA', dark: true, variants: [
    A('HomeCta', '다크 면 가운데 정렬 · 버튼 3개'),
    B('HomeCta', '다크 면 + 곡선 장식'),
    C('HomeCtaC', '코발트 필드 + 글래스 판 장식 · 흰 주 버튼 · 영문 Inter 혼용')
  ] },
  { id: 'mft', specId: 'mft', no: 'FT', name: '푸터', variants: [BASE('AppFooter', '공통 푸터')] }
]

type SpecPage = (typeof spec.pages)[number]
export type SpecSection = SpecPage['sections'][number]
const specPages = spec.pages as SpecPage[]
export const specPage = (id: string) => specPages.find(p => p.id === id)
export const specSection = (pageId: string, secId: string) => specPage(pageId)?.sections.find(s => s.id === secId)

/** GNB — 화면설계서 IA 그룹 순서 그대로. 메인만 구현, 나머지는 설계 주석 열람 */
export const wsPages: WsPage[] = pageRegistry.map((p) => {
  const sp = specPage(p.id)
  const sections: WsSection[] = p.id === 'main'
    ? mainSections
    : (sp?.sections ?? []).map((s, i) => ({ id: s.id, specId: s.id, no: String(i + 1).padStart(2, '0'), name: s.name, variants: [] }))
  return { id: p.id, name: p.name, group: p.group, route: p.route, ready: p.id === 'main', sections }
})
export const wsGroups = [...new Set(wsPages.map(p => p.group))].map(g => ({ label: g, pages: wsPages.filter(p => p.group === g) }))

export const WS_WIDTHS = [360, 768, 1024, 1280, 1440, 1920] as const
export const variantKey = (sec: string, v: VariantId) => `${sec}:${v}`
