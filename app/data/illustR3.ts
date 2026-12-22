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
      [{ icon: 'i-tabler-shopping-cart', label: 'ORD-1021 · 누리테크' }, { icon: 'i-tabler-shopping-cart', label: 'ORD-1022 · 오름유통' }, { icon: 'i-tabler-shopping-cart', label: 'ORD-1023 · 대성물산' }],
      [{ icon: 'i-tabler-file-invoice', label: '청구 #2041 · 바른인쇄' }, { icon: 'i-tabler-shopping-cart', label: 'ORD-1024 · 한빛상사' }, { icon: 'i-tabler-file-invoice', label: '청구 #2042 · 세광전기' }],
      [{ icon: 'i-tabler-shopping-cart', label: 'ORD-1025 · 하늘소프트' }, { icon: 'i-tabler-file-invoice', label: '청구 #2043 · 초록농산' }, { icon: 'i-tabler-shopping-cart', label: 'ORD-1026 · 온담식품' }]
    ],
    tag: { label: '발행 → 국세청 전송 완료', icon: 'i-tabler-file-check', at: 'top-[44%] left-[22%]', rotate: -7 },
    cursor: { label: '재무팀', at: 'top-[66%] left-[70%]' }
  } },
  { id: 'r3-batch', title: '여러 거래처 세금계산서 일괄 발행', label: '월별 발행 건수 막대에서 이번 달 일괄 발행 건을 가리키는 모습', scene: {
    variant: 'bars',
    bars: [62, 48, 74, 56, 80, 44, 66],
    ticks: ['한빛상사', '대성물산', '누리테크', '오름유통', '바른인쇄', '세광전기', '초록농산'],
    hl: 4,
    hlAll: true,
    tooltip: { label: '월말 · 거래처 7곳 일괄 발행', at: 'top-[10%] left-[30%]' },
    cursor: { label: '정산 담당', at: 'top-[20%] left-[62%]', tone: 'violet' }
  } },
  { id: 'r3-reverse', title: '공급받는자가 작성하는 역발행', label: '역발행 요청 태그를 공급자에게 보내고 공급자가 승인하는 모습', scene: {
    variant: 'tag',
    tag: { label: '역발행 요청', icon: 'i-tabler-arrow-back-up', at: 'top-[24%] left-[26%]', rotate: -8 },
    target: '공급자 승인 대기',
    steps: [{ label: '공급받는자 작성', done: true }, { label: '역발행 요청', done: true }, { label: '공급자 승인', cur: true }],
    cursor: { label: '공급자', at: 'top-[80%] left-[78%]' }
  } }
]

/* ── 상품별 02 카드 · 공통 카드 ───────────────────────────── */
type Chip = { icon: string, label: string }
const c = (icon: string, label: string): Chip => ({ icon: `i-tabler-${icon}`, label })
/** 칩 12개를 4개씩 3줄로 */
const rows = (...cs: Chip[]) => [cs.slice(0, 4), cs.slice(4, 8), cs.slice(8, 12)]
const chips = (list: Chip[], tag: string, icon: string, cursor: string): R3Scene => ({ variant: 'chips', rows: rows(...list), tag: { label: tag, icon: `i-tabler-${icon}` }, cursor: { label: cursor } })
const bars = (values: number[], ticks: string[], hl: number, tip: string, cursor: string): R3Scene => ({ variant: 'bars', bars: values, ticks, hl, tooltip: { label: tip }, cursor: { label: cursor, tone: 'violet' } })
const P = { blue: 'bg-[#2962ff]', green: 'bg-[#10b981]', violet: 'bg-[#8b5cf6]', amber: 'bg-[#f59e0b]', navy: 'bg-[#17307a]' }
const drag = (tag: string, icon: string, people: [string, string][], cursor: string, target?: string): R3Scene => ({ variant: 'tag', target, tag: { label: tag, icon: `i-tabler-${icon}` }, people: people.map(([initial, tone]) => ({ initial, tone })), cursor: { label: cursor } })
const months = ['7월', '8월', '9월', '10월', '11월', '12월', '1월']

export const r3Cards: Record<string, { title: string, scene: R3Scene }[]> = {
  'cash-receipt': [
    { title: '주문 관리에서 현금영수증 발행', scene: chips([c('credit-card', 'ORD-3101 · 카드'), c('cash', 'ORD-3102 · 현금 29,000원'), c('credit-card', 'ORD-3103 · 카드'), c('building-bank', 'ORD-3104 · 계좌이체'), c('credit-card', 'ORD-3105 · 카드'), c('cash', 'ORD-3106 · 현금 12,000원'), c('credit-card', 'ORD-3107 · 카드'), c('building-bank', 'ORD-3108 · 계좌이체'), c('cash', 'ORD-3109 · 현금 54,000원'), c('credit-card', 'ORD-3110 · 카드'), c('credit-card', 'ORD-3111 · 카드'), c('cash', 'ORD-3112 · 현금')], '현금영수증 발행', 'receipt', '주문 담당') },
    { title: '단말기 없이 관리자 화면에서 발급', scene: drag('현금영수증 발급', 'receipt', [['김', P.blue], ['이', P.green], ['박', P.violet]], '관리자', '국세청 전송') }
  ],
  hometax: [
    { title: '매입·매출 내역 자동수집', scene: bars([64, 41, 15, 28, 92, 36, 22], ['매출 세금', '매입 세금', '현금 매입', '카드 매입', '새 내역', '수정', '취소'], 4, '홈택스 새 내역 120건 자동 수집', '회계팀') },
    { title: '대금 지급 전 세금계산서 확인', scene: chips([c('building', '(주)한빛상사'), c('building-factory', '대성물산'), c('cpu', '누리테크'), c('truck', '오름유통'), c('tools', '새벽설비'), c('printer', '바른인쇄'), c('leaf', '초록농산'), c('device-laptop', '하늘소프트'), c('car', '대한물류'), c('bolt', '세광전기'), c('paint', '미래디자인'), c('coffee', '온담식품')], '지급 전 매입 세금계산서 확인', 'file-check', '재무팀') },
    { title: '월말 마감 및 부가세 신고 준비', scene: bars([60, 64, 58, 66, 70, 74, 40], months, 5, '12월 마감 · 홈택스↔장부 누락 1건', '회계팀') }
  ],
  card: [
    { title: '지출결의서 작성 간소화', scene: chips([c('tools-kitchen-2', '식대'), c('bus', '교통비'), c('plane', '출장'), c('pencil', '소모품'), c('glass-full', '접대비'), c('gas-station', '주유'), c('bed', '숙박'), c('book', '도서'), c('parking', '주차'), c('device-mobile', '통신비'), c('school', '교육비'), c('package', '택배')], '지출결의서 자동 작성', 'file-dollar', '영업팀') },
    { title: '월말 카드 정산 및 회계 마감', scene: bars([48, 56, 52, 86, 44, 50, 38], ['1주', '2주', '3주', '4주', '5주', '이월', '보류'], 3, '승인·매입·장부 대조 · 미매입 3건', '재무팀') },
    { title: '부서·지점별 카드 사용내역 통합 관리', scene: bars([88, 62, 48, 40, 56, 36, 44], ['영업', '개발', '재무', '인사', '부산', '대구', '마케팅'], 0, '영업팀 42%', '관리자') }
  ],
  'bank-account': [
    { title: '무통장 입금 확인 및 주문 처리', scene: chips([c('user', '김민수'), c('building', '바로상사'), c('user', '이서연'), c('user', '박지훈'), c('building', '누리테크'), c('user', '최유진'), c('user', '정하늘'), c('building', '오름유통'), c('user', '한지민'), c('user', '윤도현'), c('building', '대성물산'), c('user', '서예린')], '새 입금 3건 자동 확인', 'circle-check', '쇼핑몰') },
    { title: '회계전표 작성 간소화', scene: drag('전표 자동 작성', 'notebook', [['차', P.blue], ['대', P.amber], ['적', P.green]], '회계팀', '보통예금 / 외상매출금') },
    { title: '수납 내역 및 미수금 관리', scene: bars([84, 90, 76, 30, 88, 80, 72], ['한빛상사', '대성물산', '누리테크', '오름유통', '바른인쇄', '세광전기', '초록농산'], 3, '12월 수납 · 오름유통 미입금', '수납 담당') }
  ],
  'business-status': [
    { title: '세금계산서 발급 전 사업자 상태 확인', scene: drag('발급 전 확인 필요 · 폐업자', 'alert-triangle', [['거', P.blue], ['래', P.violet], ['처', P.amber]], '발행 담당', '세금계산서 작성') },
    { title: '기존 거래처 사업자 상태 관리', scene: chips([c('circle-check', '계속사업자'), c('building', '법인'), c('user', '개인'), c('receipt-tax', '간이과세'), c('player-pause', '휴업'), c('ban', '폐업'), c('discount', '면세'), c('circle-check', '일반과세'), c('building-community', '단체'), c('map-pin', '지점'), c('refresh', '재개업'), c('clock', '확인 대기')], '상태 변경 2건', 'bell-ringing', '관리자') },
    { title: '신규 거래처·기업회원 등록 시 확인', scene: drag('사업자 확인 · 계속사업자', 'id-badge-2', [['신', P.blue], ['규', P.green], ['+', P.violet]], '신규 회원', '기업회원 가입 2단계') }
  ],
  sms: [
    { title: '고객 안내 문자 자동 발송', scene: chips([c('shopping-cart', '주문 접수'), c('credit-card', '결제 완료'), c('truck', '배송 시작'), c('package', '배송 완료'), c('arrow-back-up', '반품 접수'), c('calendar', '예약 확인'), c('key', '인증번호'), c('bell', '재입고'), c('cash', '환불 완료'), c('clock', '방문 안내'), c('gift', '쿠폰 지급'), c('star', '리뷰 요청')], '자동 발송 4개 켜짐', 'toggle-right', '운영팀') },
    { title: '여러 고객에게 한 번에 문자 발송', scene: drag('단체 문자 248명 · LMS', 'send', [['고', P.blue], ['객', P.green], ['+', P.violet]], '마케팅팀', '고객 248명') },
    { title: '날짜와 시간 지정하여 예약 발송', scene: bars([30, 88, 40, 52, 36, 44, 32], ['09시', '10시', '11시', '12시', '13시', '14시', '15시'], 1, '12.24(목) 오전 10:00 예약', '운영팀') }
  ],
  kakao: [
    { title: '거래 및 결제 안내 자동 발송', scene: chips([c('credit-card', '결제 완료'), c('truck', '배송 출발'), c('receipt', '영수증'), c('cash', '환불 완료'), c('shopping-cart', '주문 확인'), c('package', '도착 예정'), c('calendar', '결제 예정'), c('file-invoice', '청구 안내'), c('discount', '할인 적용'), c('bell', '입금 요청'), c('gift', '포인트 적립'), c('repeat', '정기 결제')], '결제 완료 알림톡', 'message-circle', '고객') },
    { title: '예약 및 일정 안내 자동 발송', scene: bars([40, 52, 46, 90, 50, 62, 34], ['21', '22', '23', '24', '25', '26', '27'], 3, '24일 예약 확정 → 알림톡 자동 발송', '예약 담당') },
    { title: '고객 혜택 및 이벤트 안내', scene: drag('브랜드 메시지 · 10% 쿠폰', 'gift', [['V', P.violet], ['I', P.blue], ['P', P.amber]], '마케팅팀', '채널 친구') }
  ],
  fax: [
    { title: '각종 서류 팩스 제출 간편화', scene: chips([c('id', '사업자등록증'), c('building-bank', '통장 사본'), c('file-text', '계약서'), c('writing-sign', '인감증명'), c('file-invoice', '견적서'), c('file-certificate', '납세증명'), c('file-description', '신청서'), c('photo', '영수증'), c('file-check', '위임장'), c('report', '재무제표'), c('file-dollar', '청구서'), c('file-pencil', '확인서')], '팩스로 제출 · 3개 파일 4장', 'printer', '총무팀') },
    { title: '거래문서 팩스 시스템에서 발송', scene: drag('발주서 → 팩스 보내기', 'printer', [['발', P.blue], ['주', P.green], ['처', P.amber]], '구매팀', '수신 02-1234-5678') },
    { title: '대량 및 일괄 발송', scene: bars([34, 40, 92, 38, 46, 42, 36], ['09시', '10시', '11시', '12시', '13시', '14시', '15시'], 2, '일괄 발송 1,000건 전송 완료', '운영팀') }
  ],
  'account-holder': [
    { title: '거래처 계좌의 예금주 확인', scene: drag('예금주 = 거래처명 일치', 'user-check', [['바', P.blue], ['로', P.green], ['+', P.violet]], '재무팀', '계좌 변경 등록') },
    { title: '판매자·입점사 정산 계좌 확인', scene: chips([c('building-store', '누리샵'), c('building-store', '오름마켓'), c('building-store', '하늘상회'), c('building-store', '바른스토어'), c('building-store', '온담몰'), c('building-store', '세광상점'), c('building-store', '초록마켓'), c('building-store', '미래샵'), c('building-store', '대한상회'), c('building-store', '새벽몰'), c('building-store', '한빛스토어'), c('building-store', '별빛상점')], '판매자 4명 · 1명 확인 필요', 'users', '정산팀') },
    { title: '송금·환불 전 예금주 확인', scene: drag('송금 전 예금주 확인', 'send', [['거', P.blue], ['래', P.green], ['처', P.violet]], '재무팀', '대금 지급') }
  ],
  'third-party-issuance': [
    { title: '매출채권 팩토링 심사', scene: bars([44, 52, 48, 56, 90, 50, 46], months, 4, '발급 확인 12건', '심사역') },
    { title: '입찰 실적 심사', scene: chips([c('file-certificate', '2024 납품'), c('file-certificate', '2025 용역'), c('building', '공사 계약'), c('truck', '물품 공급'), c('tools', '유지보수'), c('device-desktop', 'SI 구축'), c('school', '교육 용역'), c('printer', '인쇄 납품'), c('leaf', '조경 공사'), c('bolt', '전기 공사'), c('car', '차량 임대'), c('coffee', '급식 납품')], '발급 사실 확인', 'gavel', '심사위원') },
    { title: '지원금 심사 및 회계감사', scene: drag('국세청 발급 확인', 'building-bank', [['감', P.navy], ['사', P.blue], ['+', P.violet]], '감사인', '감사 자료') }
  ],
  'e-document': [
    { title: '견적·발주 업무 간소화', scene: chips([c('file-description', '견적서'), c('file-check', '발주서'), c('truck-delivery', '거래명세서'), c('file-text', '계약서'), c('package', '인수증'), c('file-dollar', '청구서'), c('receipt', '영수증'), c('file-certificate', '검수확인서'), c('clipboard', '작업지시서'), c('file-pencil', '변경계약'), c('report', '정산서'), c('file-invoice', '납품서')], '견적서 → 발주 전환', 'arrows-right-left', '구매팀') },
    { title: '납품 내역 및 발행 이력 관리', scene: bars([50, 58, 54, 62, 66, 90, 44], months, 5, '이번 달 86건 발행', '영업팀') },
    { title: '청구 누락 및 입금 지연 방지', scene: drag('미열람 3일째 · 재전송', 'bell-ringing', [['거', P.blue], ['래', P.amber], ['처', P.violet]], '수금 담당', '열람 4 / 전체 5') }
  ]
}

/** 전 상품 공통 카드 — 자사 서비스에 넣기 · 재판매 */
export const r3Common: { id: string, title: string, scene: R3Scene }[] = [
  { id: 'r3-embed', title: '서비스에 기능 추가', scene: chips([c('layout-dashboard', '대시보드'), c('users', '고객 관리'), c('shopping-cart', '주문'), c('chart-bar', '리포트'), c('settings', '설정'), c('calendar', '일정'), c('package', '재고'), c('message', '메시지'), c('credit-card', '결제'), c('file-text', '문서'), c('bell', '알림'), c('lock', '권한')], 'API로 기능 추가', 'code', '개발팀') },
  { id: 'r3-resell', title: 'API 재판매', scene: bars([30, 38, 46, 56, 66, 78, 92], months, 6, '재판매 수익 증가', '사업팀') }
]
