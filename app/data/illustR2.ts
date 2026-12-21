/**
 * 상품 02 카드 이미지 — 레퍼런스 2(REF-138~142) 스타일. 설계서 v65 카드 제목 기준(사용자 2026-12-21).
 * 상세 화면 대신 스켈레톤 막대 + 핵심 요소 1~2개로 '한눈에 인지'. 라벨은 상품·상황을 알리는 최소 단어만.
 * 로고: 은행·카드사·홈택스 로고 없음(허가 미확인) → 일반 타일.
 */
import type { R2Layer } from '~/components/illust/r2/types'

export interface R2Card { title: string, label: string, layers: R2Layer[] }

const rows = (hl = 2, n = 5): { w: number, hl?: boolean }[] => Array.from({ length: n }, (_, i) => ({ w: [62, 50, 72, 44, 58, 66][i]!, hl: i === hl }))

export const r2Cards: Record<string, R2Card[]> = {
  'cash-receipt': [
    { title: '주문 관리에서 현금영수증 발행', label: '현금 결제 주문 한 줄에서 현금영수증이 바로 발행되는 모습', layers: [
      { kind: 'window', at: 'top-[12%] left-[8%] w-[52%]', title: '주문 관리', icon: 'i-tabler-shopping-cart', plate: true, rows: [{ w: 60 }, { w: 48 }, { w: 70, hl: true, pill: ['현금', 'amber'] }, { w: 44 }, { w: 56 }] },
      { kind: 'receipt', at: 'top-[18%] left-[62%] w-[27%]', z: 2 },
      { kind: 'check', at: 'top-[72%] left-[83%] w-[9%]', z: 3 }
    ] },
    { title: '단말기 없이 관리자 화면에서 발급', label: '관리자 화면의 발급 창에서 현금영수증을 발급하고 국세청으로 전송하는 모습', layers: [
      { kind: 'window', at: 'top-[20%] left-[8%] w-[46%]', title: '현금영수증 발급', icon: 'i-tabler-receipt', fields: [{ w: 46, ok: true }, { w: 62, active: true }], button: '발급하기' },
      { kind: 'arrow', d: 'M 90 47 C 98 47 100 47 108 47', dashed: true },
      { kind: 'tile', at: 'top-[30%] left-[69%] w-[18%]', icon: 'i-tabler-building-bank', label: '국세청', tone: 'navy' },
      { kind: 'badge', at: 'top-[66%] left-[67%]', label: '전송 완료', tone: 'green', icon: 'i-tabler-circle-check-filled', z: 3 }
    ] }
  ],
  hometax: [
    { title: '매입·매출 내역 자동수집', label: '홈택스의 매입·매출 내역이 우리 회사 시스템으로 자동으로 모이는 모습', layers: [
      { kind: 'tile', at: 'top-[33%] left-[7%] w-[17%]', icon: 'i-tabler-building-community', label: '홈택스', tone: 'white' },
      { kind: 'arrow', d: 'M 42 53 C 48 53 50 53 56 53', dashed: true },
      { kind: 'window', at: 'top-[14%] left-[37%] w-[54%]', title: '매입·매출', icon: 'i-tabler-arrows-exchange', rows: [{ w: 64, pill: ['매출', 'blue'] }, { w: 50, pill: ['매입', 'gray'] }, { w: 70, pill: ['매출', 'blue'] }, { w: 46, pill: ['매입', 'gray'] }] },
      { kind: 'chip', at: 'top-[80%] left-[47%]', label: '자동 수집', icon: 'i-tabler-refresh', z: 3 }
    ] },
    { title: '대금 지급 전 세금계산서 확인', label: '지급 전에 거래처의 매입 세금계산서가 있는지 확인하고 지급을 승인하는 모습', layers: [
      { kind: 'window', at: 'top-[12%] left-[7%] w-[50%]', title: '지급 예정', icon: 'i-tabler-calendar-dollar', plate: true, noValues: true, rows: [{ w: 56 }, { w: 70, hl: true }, { w: 48 }, { w: 60 }] },
      { kind: 'invoice', at: 'top-[30%] left-[50%] w-[36%]', z: 2 },
      { kind: 'button', at: 'top-[83%] left-[56%]', label: '지급 승인', icon: 'i-tabler-check', tone: 'green', z: 3 }
    ] },
    { title: '월말 마감 및 부가세 신고 준비', label: '월말에 홈택스 자료와 장부를 맞춰 보고 빠진 한 건을 찾는 모습', layers: [
      { kind: 'window', at: 'top-[16%] left-[8%] w-[60%]', title: '홈택스 ↔ 장부 대조', icon: 'i-tabler-scale', rows: [{ w: 60, pill: ['일치', 'green'] }, { w: 52, pill: ['일치', 'green'] }, { w: 66, hl: true, pill: ['누락', 'red'] }, { w: 48, pill: ['일치', 'green'] }] },
      { kind: 'chip', at: 'top-[4%] left-[58%]', label: '12월 마감', icon: 'i-tabler-calendar-event', z: 3 },
      { kind: 'tile', at: 'top-[44%] left-[74%] w-[16%]', icon: 'i-tabler-file-analytics', label: '부가세 신고', tone: 'blue', z: 3 }
    ] }
  ],
  card: [
    { title: '지출결의서 작성 간소화', label: '법인카드 사용 내역이 지출결의서에 자동으로 채워지는 모습', layers: [
      { kind: 'card', at: 'top-[24%] left-[7%] w-[26%]', z: 2 },
      { kind: 'arrow', d: 'M 56 50 C 62 50 64 50 70 50', dashed: true },
      { kind: 'window', at: 'top-[8%] left-[45%] w-[46%]', title: '지출결의서', icon: 'i-tabler-file-dollar', fields: [{ w: 50, ok: true }, { w: 64, ok: true }, { w: 40, ok: true }] },
      { kind: 'button', at: 'top-[80%] left-[56%]', label: '결의서 상신', icon: 'i-tabler-send', z: 3 }
    ] },
    { title: '월말 카드 정산 및 회계 마감', label: '월말에 카드 승인·매입 내역과 장부를 대조해 미매입 건을 찾는 모습', layers: [
      { kind: 'window', at: 'top-[16%] left-[8%] w-[60%]', title: '카드 정산', icon: 'i-tabler-credit-card', rows: [{ w: 60, pill: ['일치', 'green'] }, { w: 70, hl: true, pill: ['미매입', 'amber'] }, { w: 52, pill: ['일치', 'green'] }, { w: 58, pill: ['일치', 'green'] }] },
      { kind: 'card', at: 'top-[52%] left-[66%] w-[24%]', z: 3 },
      { kind: 'chip', at: 'top-[4%] left-[58%]', label: '월말 마감', icon: 'i-tabler-calendar-event', z: 3 }
    ] },
    { title: '부서·지점별 카드 사용내역 통합 관리', label: '부서와 지점의 법인카드 사용 내역을 한 화면에서 모아 보는 모습', layers: [
      { kind: 'window', at: 'top-[12%] left-[8%] w-[50%]', title: '부서별 사용 현황', icon: 'i-tabler-chart-donut', rows: [{ w: 60, pill: ['영업팀', 'blue'] }, { w: 48, pill: ['개발팀', 'navy'] }, { w: 54, pill: ['부산지점', 'gray'] }, { w: 40, pill: ['재무팀', 'gray'] }] },
      { kind: 'donut', at: 'top-[22%] left-[64%] w-[25%]', z: 2 },
      { kind: 'card', at: 'top-[66%] left-[58%] w-[17%]', z: 3 }
    ] }
  ],
  'bank-account': [
    { title: '무통장 입금 확인 및 주문 처리', label: '계좌 입금이 확인되면 입금 대기 주문이 자동으로 처리되는 모습', layers: [
      { kind: 'tile', at: 'top-[30%] left-[6%] w-[16%]', icon: 'i-tabler-building-bank', label: '입금', tone: 'white' },
      { kind: 'arrow', d: 'M 38 50 C 44 50 46 50 52 50', dashed: true },
      { kind: 'window', at: 'top-[12%] left-[35%] w-[56%]', title: '입금 대기 주문', icon: 'i-tabler-shopping-cart', rows: [{ w: 56, pill: ['대기', 'gray'] }, { w: 70, hl: true, pill: ['입금 확인', 'green'] }, { w: 48, pill: ['대기', 'gray'] }, { w: 60, pill: ['대기', 'gray'] }] },
      { kind: 'button', at: 'top-[83%] left-[50%]', label: '주문 처리', icon: 'i-tabler-check', z: 3 }
    ] },
    { title: '회계전표 작성 간소화', label: '계좌 입금 한 건으로 회계전표가 만들어지는 모습', layers: [
      { kind: 'window', at: 'top-[14%] left-[7%] w-[44%]', title: '계좌 거래내역', icon: 'i-tabler-building-bank', plate: true, rows: [{ w: 54 }, { w: 70, hl: true }, { w: 46 }, { w: 60 }] },
      { kind: 'arrow', d: 'M 82 50 C 88 50 90 50 96 50' },
      { kind: 'doc', at: 'top-[22%] left-[62%] w-[30%]', title: '전표', icon: 'i-tabler-notebook', lines: 3, total: true, z: 2 },
      { kind: 'check', at: 'top-[72%] left-[86%] w-[8.5%]', z: 3 }
    ] },
    { title: '수납 내역 및 미수금 관리', label: '청구·입금·미수 금액을 한눈에 보고 미입금 거래처를 찾는 모습', layers: [
      { kind: 'window', at: 'top-[10%] left-[10%] w-[80%]', title: '수납 현황', icon: 'i-tabler-report-money', stats: ['gray', 'blue', 'red'], rows: [{ w: 56, pill: ['완납', 'green'] }, { w: 66, hl: true, pill: ['미입금', 'red'] }, { w: 48, pill: ['완납', 'green'] }] }
    ] }
  ],
  'business-status': [
    { title: '세금계산서 발급 전 사업자 상태 확인', label: '세금계산서를 발급하기 전에 거래처가 폐업자인지 확인해 알려 주는 모습', layers: [
      { kind: 'invoice', at: 'top-[16%] left-[8%] w-[46%]' },
      { kind: 'arrow', d: 'M 92 50 C 98 50 100 50 106 50', dashed: true },
      { kind: 'person', at: 'top-[20%] left-[68%] w-[24%]', title: '거래처', icon: 'i-tabler-building', z: 2 },
      { kind: 'badge', at: 'top-[58%] left-[71%]', label: '폐업자', tone: 'red', icon: 'i-tabler-alert-circle-filled', z: 3 }
    ] },
    { title: '기존 거래처 사업자 상태 관리', label: '거래처 목록에서 상태가 바뀐 거래처를 표시해 주는 모습', layers: [
      { kind: 'window', at: 'top-[14%] left-[7%] w-[58%]', title: '거래처 관리', icon: 'i-tabler-building-store', rows: [{ w: 60, pill: ['계속', 'green'] }, { w: 66, hl: true, pill: ['휴업', 'amber'] }, { w: 50, pill: ['계속', 'green'] }, { w: 56, pill: ['간이', 'blue'] }] },
      { kind: 'person', at: 'top-[22%] left-[70%] w-[22%]', title: 'C COMPANY', icon: 'i-tabler-building', z: 2 },
      { kind: 'badge', at: 'top-[54%] left-[72%]', label: '휴업자', tone: 'amber', icon: 'i-tabler-alert-triangle-filled', z: 3 },
      { kind: 'chip', at: 'top-[80%] left-[14%]', label: '상태 변경 2건', icon: 'i-tabler-bell-ringing', z: 3 }
    ] },
    { title: '신규 거래처·기업회원 등록 시 확인', label: '가입 단계에서 사업자등록번호로 영업 상태를 바로 확인하는 모습', layers: [
      { kind: 'steps', at: 'top-[14%] left-[22%] w-[56%]', n: 3, cur: 2 },
      { kind: 'window', at: 'top-[36%] left-[22%] w-[56%]', title: '사업자 확인', icon: 'i-tabler-id-badge-2', fields: [{ w: 58, ok: true }] },
      { kind: 'badge', at: 'top-[72%] left-[39%]', label: '계속사업자', tone: 'green', icon: 'i-tabler-circle-check-filled', z: 3 }
    ] }
  ],
  sms: [
    { title: '고객 안내 문자 자동 발송', label: '주문·배송 상황이 바뀌면 고객에게 안내 문자가 자동으로 가는 모습', layers: [
      { kind: 'window', at: 'top-[12%] left-[7%] w-[50%]', title: '자동 발송', icon: 'i-tabler-settings-automation', toggles: [true, true, false, true] },
      { kind: 'arrow', d: 'M 94 50 C 100 50 102 50 108 50', dashed: true },
      { kind: 'phone', at: 'top-[10%] left-[70%] h-[80%] w-[21%]', title: '배송 안내', rows: 3, z: 2 }
    ] },
    { title: '여러 고객에게 한 번에 문자 발송', label: '고객 목록에서 여러 명을 골라 문자를 한 번에 보내는 모습', layers: [
      { kind: 'window', at: 'top-[12%] left-[8%] w-[50%]', title: '고객 목록', icon: 'i-tabler-users', rows: [{ w: 56, hl: true }, { w: 48, hl: true }, { w: 62, hl: true }, { w: 44, hl: true }] },
      { kind: 'arrow', d: 'M 96 50 C 102 50 104 50 110 50', dashed: true },
      { kind: 'tile', at: 'top-[28%] left-[71%] w-[18%]', icon: 'i-tabler-message-2', label: '단체 문자', tone: 'blue', badge: '248', z: 2 }
    ] },
    { title: '날짜와 시간 지정하여 예약 발송', label: '달력에서 날짜와 시간을 골라 문자를 예약하는 모습', layers: [
      { kind: 'calendar', at: 'top-[10%] left-[10%] w-[40%]', hl: 15 },
      { kind: 'chip', at: 'top-[30%] left-[55%]', label: '오전 10:00', icon: 'i-tabler-clock', z: 2 },
      { kind: 'button', at: 'top-[68%] left-[56%]', label: '예약 발송', icon: 'i-tabler-send', z: 2 }
    ] }
  ],
  kakao: [
    { title: '거래 및 결제 안내 자동 발송', label: '결제가 끝나면 고객에게 결제 완료 알림톡이 자동으로 가는 모습', layers: [
      { kind: 'window', at: 'top-[14%] left-[7%] w-[46%]', title: '결제 내역', icon: 'i-tabler-credit-card', plate: true, rows: [{ w: 54 }, { w: 68, hl: true, pill: ['결제 완료', 'green'] }, { w: 46 }, { w: 58 }] },
      { kind: 'arrow', d: 'M 88 50 C 96 50 98 50 104 50', dashed: true },
      { kind: 'phone', at: 'top-[10%] left-[68%] h-[80%] w-[21%]', title: '알림톡', yellow: true, rows: 3, button: '주문 상세', z: 2 }
    ] },
    { title: '예약 및 일정 안내 자동 발송', label: '예약이 확정되면 예약 확정 알림톡이 휴대폰으로 가는 모습', layers: [
      { kind: 'calendar', at: 'top-[14%] left-[8%] w-[38%]', hl: 15 },
      { kind: 'arrow', d: 'M 78 50 C 88 50 92 50 100 50', dashed: true },
      { kind: 'phone', at: 'top-[10%] left-[66%] h-[80%] w-[21%]', title: '예약 확정', yellow: true, rows: 2, button: '예약 변경', z: 2 }
    ] },
    { title: '고객 혜택 및 이벤트 안내', label: '쿠폰이 담긴 브랜드 메시지를 고객에게 보내는 모습', layers: [
      { kind: 'coupon', at: 'top-[10%] left-[30%] w-[40%]', title: '연말 감사 쿠폰\n10% 할인' },
      { kind: 'tile', at: 'top-[54%] left-[10%] w-[14%]', icon: 'i-tabler-message-circle-filled', tone: 'yellow', z: 2 },
      { kind: 'badge', at: 'top-[22%] left-[72%]', label: '이벤트', tone: 'blue', icon: 'i-tabler-gift', z: 2 }
    ] }
  ],
  fax: [
    { title: '각종 서류 팩스 제출 간편화', label: '여러 파일을 골라 팩스로 한 번에 제출하는 모습', layers: [
      { kind: 'files', at: 'top-[36%] left-[7%]', types: ['PDF', 'JPG', 'HWP'] },
      { kind: 'arrow', d: 'M 62 50 C 68 50 72 50 78 50', dashed: true },
      { kind: 'tile', at: 'top-[24%] left-[52%] w-[20%]', icon: 'i-tabler-printer', label: '팩스', tone: 'blue', z: 2 },
      { kind: 'check', at: 'top-[18%] left-[67%] w-[8%]', z: 3 },
      { kind: 'button', at: 'top-[76%] left-[46%]', label: '팩스로 제출', icon: 'i-tabler-send', z: 2 }
    ] },
    { title: '거래문서 팩스 시스템에서 발송', label: '발주서 보내기에서 팩스를 골라 바로 보내는 모습', layers: [
      { kind: 'doc', at: 'top-[14%] left-[8%] w-[34%]', title: '발주서', icon: 'i-tabler-file-invoice', lines: 3, total: true },
      { kind: 'window', at: 'top-[12%] left-[50%] w-[42%]', title: '보내기', icon: 'i-tabler-send', rows: [{ w: 40, dim: true }, { w: 46, dim: true }, { label: '팩스', hl: true }], button: '발송', z: 2 }
    ] },
    { title: '대량 및 일괄 발송', label: '안내문 한 장을 1,000곳에 팩스로 일괄 발송하는 모습', layers: [
      { kind: 'doc', at: 'top-[16%] left-[10%] w-[30%]', title: '안내문', icon: 'i-tabler-file-text', lines: 4 },
      { kind: 'arrow', d: 'M 68 46 C 76 30 84 26 96 24', dashed: true },
      { kind: 'arrow', d: 'M 68 50 C 78 50 86 50 96 50', dashed: true },
      { kind: 'arrow', d: 'M 68 54 C 76 70 84 74 96 76', dashed: true },
      { kind: 'tile', at: 'top-[34%] left-[64%] w-[16%]', icon: 'i-tabler-printer', label: '1,000곳', tone: 'blue', z: 2 },
      { kind: 'badge', at: 'top-[76%] left-[64%]', label: '전송 완료', tone: 'green', icon: 'i-tabler-circle-check-filled', z: 3 }
    ] }
  ],
  'account-holder': [
    { title: '거래처 계좌의 예금주 확인', label: '거래처 계좌를 등록할 때 예금주가 거래처명과 같은지 확인하는 모습', layers: [
      { kind: 'window', at: 'top-[12%] left-[8%] w-[46%]', title: '거래처 계좌', icon: 'i-tabler-building-bank', fields: [{ w: 46 }, { w: 64, ok: true }] },
      { kind: 'arrow', d: 'M 90 50 C 96 50 98 50 104 50', dashed: true },
      { kind: 'person', at: 'top-[20%] left-[68%] w-[23%]', title: '예금주', icon: 'i-tabler-user-check', z: 2 },
      { kind: 'badge', at: 'top-[56%] left-[67%]', label: '거래처명 일치', tone: 'green', icon: 'i-tabler-circle-check-filled', z: 3 }
    ] },
    { title: '판매자·입점사 정산 계좌 확인', label: '판매자 정산 계좌의 예금주를 한 번에 확인하고 한 명을 다시 확인하는 모습', layers: [
      { kind: 'window', at: 'top-[14%] left-[7%] w-[58%]', title: '정산 계좌 확인', icon: 'i-tabler-users', rows: [{ w: 56, pill: ['일치', 'green'] }, { w: 50, pill: ['일치', 'green'] }, { w: 64, hl: true, pill: ['확인 필요', 'amber'] }, { w: 46, pill: ['일치', 'green'] }] },
      { kind: 'person', at: 'top-[22%] left-[70%] w-[22%]', title: '판매자 4명', icon: 'i-tabler-users', z: 2 },
      { kind: 'badge', at: 'top-[55%] left-[72%]', label: '3명 일치', tone: 'green', icon: 'i-tabler-circle-check-filled', z: 3 }
    ] },
    { title: '송금·환불 전 예금주 확인', label: '환불하기 전에 환불 계좌 예금주가 신청자와 같은지 확인하는 모습', layers: [
      { kind: 'window', at: 'top-[14%] left-[16%] w-[46%]', title: '환불 계좌', icon: 'i-tabler-arrow-back-up', fields: [{ w: 44 }, { w: 60, ok: true }], button: '환불 진행' },
      { kind: 'person', at: 'top-[30%] left-[67%] w-[20%]', title: '신청자', z: 2 },
      { kind: 'check', at: 'top-[24%] left-[82%] w-[8%]', z: 3 }
    ] }
  ],
  'third-party-issuance': [
    { title: '매출채권 팩토링 심사', label: '팩토링 심사 단계에서 세금계산서가 실제 발급됐는지 조회하는 모습', layers: [
      { kind: 'steps', at: 'top-[9%] left-[18%] w-[64%]', n: 4, cur: 3 },
      { kind: 'invoice', at: 'top-[34%] left-[14%] w-[34%]' },
      { kind: 'arrow', d: 'M 82 62 C 88 62 90 62 96 62', dashed: true },
      { kind: 'tile', at: 'top-[38%] left-[63%] w-[16%]', icon: 'i-tabler-building-bank', label: '국세청', tone: 'navy', z: 2 },
      { kind: 'check', at: 'top-[32%] left-[76%] w-[8%]', z: 3 }
    ] },
    { title: '입찰 실적 심사', label: '입찰 실적 증빙 세금계산서 3건이 모두 발급 확인된 모습', layers: [
      { kind: 'window', at: 'top-[16%] left-[7%] w-[56%]', title: '입찰 실적 심사', icon: 'i-tabler-gavel', rows: [{ w: 58, pill: ['발급 확인', 'green'] }, { w: 50, pill: ['발급 확인', 'green'] }, { w: 64, pill: ['발급 확인', 'green'] }] },
      { kind: 'invoice', at: 'top-[30%] left-[60%] w-[32%]', stack: '3', z: 2 },
      { kind: 'check', at: 'top-[74%] left-[86%] w-[8%]', z: 3 }
    ] },
    { title: '지원금 심사 및 회계감사', label: '전자세금계산서가 국세청에 발급된 것이 확인된 모습', layers: [
      { kind: 'invoice', at: 'top-[16%] left-[18%] w-[40%]' },
      { kind: 'tile', at: 'top-[44%] left-[58%] w-[18%]', icon: 'i-tabler-building-bank', label: '국세청', tone: 'navy', z: 2 },
      { kind: 'badge', at: 'top-[22%] left-[60%]', label: '발급 확인', tone: 'green', icon: 'i-tabler-circle-check-filled', z: 3 }
    ] }
  ],
  'e-document': [
    { title: '견적·발주 업무 간소화', label: '견적서가 전송·열람·승인을 거쳐 발주로 이어지는 모습', layers: [
      { kind: 'steps', at: 'top-[12%] left-[16%] w-[68%]', n: 4, cur: 4 },
      { kind: 'doc', at: 'top-[38%] left-[14%] w-[34%]', title: '견적서', icon: 'i-tabler-file-description', lines: 2, total: true },
      { kind: 'arrow', d: 'M 82 68 C 88 68 90 68 96 68' },
      { kind: 'doc', at: 'top-[42%] left-[62%] w-[26%]', title: '발주서', icon: 'i-tabler-file-check', lines: 2, z: 2 },
      { kind: 'check', at: 'top-[36%] left-[84%] w-[8%]', z: 3 }
    ] },
    { title: '납품 내역 및 발행 이력 관리', label: '거래처별로 거래명세서 발행 이력을 모아 보는 모습', layers: [
      { kind: 'window', at: 'top-[14%] left-[7%] w-[56%]', title: '발행 이력', icon: 'i-tabler-history', rows: [{ w: 60, hl: true, pill: ['열람', 'blue'] }, { w: 50, pill: ['승인', 'green'] }, { w: 56, pill: ['승인', 'green'] }, { w: 44, pill: ['승인', 'green'] }] },
      { kind: 'doc', at: 'top-[30%] left-[60%] w-[32%]', title: '거래명세서', icon: 'i-tabler-truck-delivery', lines: 3, total: true, z: 2 }
    ] },
    { title: '청구 누락 및 입금 지연 방지', label: '청구서를 열지 않은 거래처에 알림을 다시 보내는 모습', layers: [
      { kind: 'window', at: 'top-[12%] left-[7%] w-[58%]', title: '청구서 열람', icon: 'i-tabler-mail-opened', rows: [{ w: 56, pill: ['열람', 'green'] }, { w: 66, hl: true, pill: ['미열람', 'red'] }, { w: 48, pill: ['열람', 'green'] }, { w: 60, pill: ['열람', 'green'] }] },
      { kind: 'tile', at: 'top-[24%] left-[72%] w-[17%]', icon: 'i-tabler-mail-forward', label: '알림', tone: 'blue', z: 2 },
      { kind: 'button', at: 'top-[72%] left-[52%]', label: '재전송', icon: 'i-tabler-send', cursor: true, z: 3 }
    ] }
  ]
}
