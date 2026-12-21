/**
 * 레퍼런스 3 스타일 카드 이미지(사용자 2026-12-22 · Watchlist 온보딩 카드 레퍼런스).
 * 칩 목록 · 막대 차트 · 태그 끌어 놓기 세 가지 틀에 상품 단어만 바꿔 쓴다. 회사·사람·금액은 모두 가상.
 */
import type { R3Scene } from '~/components/illust/r3/types'

export interface R3Card { id: string, title: string, label: string, scene: R3Scene }

export const r3Tax: R3Card[] = [
  { id: 'r3-order', title: '주문·거래 내역으로 바로 발행', label: '주문 내역 칩 위로 세금계산서 발행 태그를 끌어다 놓는 모습', scene: {
    variant: 'chips',
    rows: [
      [{ icon: 'i-tabler-shopping-bag', label: '온라인 주문' }, { icon: 'i-tabler-truck-delivery', label: '납품 완료' }, { icon: 'i-tabler-receipt-2', label: '정기 결제' }, { icon: 'i-tabler-building-warehouse', label: '입고 확정' }],
      [{ icon: 'i-tabler-building-store', label: '도매 거래' }, { icon: 'i-tabler-file-invoice', label: '청구서' }, { icon: 'i-tabler-repeat', label: '월 구독' }, { icon: 'i-tabler-truck', label: '출고' }, { icon: 'i-tabler-calendar-dollar', label: '분할 청구' }],
      [{ icon: 'i-tabler-package', label: '반품 정산' }, { icon: 'i-tabler-briefcase', label: '용역 계약' }, { icon: 'i-tabler-coin', label: '선수금' }, { icon: 'i-tabler-tool', label: '유지보수' }]
    ],
    tag: { label: '세금계산서 발행', icon: 'i-tabler-file-check', at: 'top-[44%] left-[30%]', rotate: -7 },
    cursor: { label: '재무팀', at: 'top-[66%] left-[70%]' }
  } },
  { id: 'r3-batch', title: '여러 거래처 세금계산서 일괄 발행', label: '월별 발행 건수 막대에서 이번 달 일괄 발행 건을 가리키는 모습', scene: {
    variant: 'bars',
    bars: [38, 30, 88, 34, 46, 40, 32],
    ticks: ['7월', '8월', '9월', '10월', '11월', '12월', '1월'],
    hl: 2,
    tooltip: { label: '월말 일괄 248건', at: 'top-[24%] left-[40%]' },
    cursor: { label: '김대리', at: 'top-[42%] left-[41%]', tone: 'violet' }
  } },
  { id: 'r3-reverse', title: '공급받는자가 작성하는 역발행', label: '역발행 요청 태그를 공급자에게 보내고 공급자가 승인하는 모습', scene: {
    variant: 'tag',
    tag: { label: '역발행 요청', icon: 'i-tabler-arrow-back-up', at: 'top-[24%] left-[26%]', rotate: -8 },
    people: [{ initial: '공', tone: 'bg-[#2962ff]' }, { initial: '수', tone: 'bg-[#10b981]' }, { initial: '세', tone: 'bg-[#8b5cf6]' }],
    cursor: { label: '공급자', at: 'top-[70%] left-[50%]' }
  } }
]
