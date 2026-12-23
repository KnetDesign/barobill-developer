import type { SceneSpec } from './IllustR21Scene.vue'

/** Light-2 02 업무 효율화 카드 장면 — 페이지별 3장(287·335·310). 의미는 v67 화면설계서 02 섹션, 레퍼런스 REF-143~186 구도. */
export const W = [287, 335, 310]
export const PAGES: Record<string, { product: string, cards: SceneSpec[] }> = {
  '1-3': { product: '홈택스', cards: [
    { back: { icon: 'i-tabler-table', title: '매입·매출 내역' }, front: { icon: 'i-tabler-cloud-download', title: '홈택스 자동 수집', lines: [{ t: 'check', text: '세금계산서', tag: '64건' }, { t: 'check', text: '현금영수증', tag: '15건' }, { t: 'sk', w: 55 }], button: '새 내역 120건' }, fw: 52 },
    { back: { icon: 'i-tabler-file-invoice', title: '지급 예정', hi: 2 }, front: { icon: 'i-tabler-receipt', title: '매입 세금계산서', pill: '확인 완료', lines: [{ t: 'kv', w: 40 }, { t: 'kv', w: 34 }, { t: 'kv', w: 46, hi: true }], button: '지급 승인' }, fw: 46 },
    { back: { icon: 'i-tabler-calendar-check', title: '12월 마감' }, front: { icon: 'i-tabler-arrows-exchange', title: '홈택스 ↔ 장부 대조', lines: [{ t: 'row' }, { t: 'row', hi: true, tag: '누락' }, { t: 'row' }], button: '부가세 신고 준비' }, fw: 54 },
  ] },
  '1-4': { product: '카드', cards: [
    { back: { icon: 'i-tabler-credit-card', title: '카드 내역' }, front: { icon: 'i-tabler-file-text', title: '지출결의서', pill: '자동 입력', lines: [{ t: 'input', w: 50 }, { t: 'input', w: 38, hi: true }, { t: 'input', w: 60 }], button: '결의서 상신' }, fw: 48 },
    { back: { icon: 'i-tabler-calendar-check', title: '12월 카드 정산' }, front: { icon: 'i-tabler-arrows-exchange', title: '승인 ↔ 매입 대조', lines: [{ t: 'row' }, { t: 'row', hi: true, tag: '미매입' }, { t: 'row' }, { t: 'row' }], button: '회계 마감' }, fw: 50 },
    { back: { icon: 'i-tabler-chart-donut', title: '카드 사용 대시보드' }, front: { icon: 'i-tabler-users-group', title: '부서별 사용 현황', lines: [{ t: 'bar', w: 82, hi: true }, { t: 'bar', w: 64 }, { t: 'bar', w: 48 }, { t: 'bar', w: 30 }] }, fw: 50 },
  ] },
  '1-5': { product: '계좌', cards: [
    { back: { icon: 'i-tabler-shopping-cart', title: '주문 관리' }, front: { icon: 'i-tabler-building-bank', title: '입금 확인', pill: '자동', lines: [{ t: 'kv', w: 44 }, { t: 'kv', w: 36, hi: true }, { t: 'sk', w: 50 }], button: '주문 처리', badge: true }, fw: 46 },
    { back: { icon: 'i-tabler-list-details', title: '계좌 거래내역' }, front: { icon: 'i-tabler-notebook', title: '전표 자동 작성', pill: '작성 완료', lines: [{ t: 'row', tag: '차변' }, { t: 'row', tag: '대변' }, { t: 'sk', w: 60, hi: true }] }, fw: 50 },
    { back: { icon: 'i-tabler-report-money', title: '12월 수납 현황', hi: 3 }, front: { icon: 'i-tabler-coins', title: '수납 · 미수금', lines: [{ t: 'tiles' }, { t: 'row' }, { t: 'row', hi: true, tag: '미수' }], button: '미수금 안내' }, fw: 54 },
  ] },
  '1-6': { product: '사업자 상태', cards: [
    { back: { icon: 'i-tabler-file-invoice', title: '세금계산서 작성' }, front: { icon: 'i-tabler-alert-circle', title: '발급 전 확인 필요', lines: [{ t: 'kv', w: 42 }, { t: 'kv', w: 36 }, { t: 'check', text: '사업자 상태', on: false, tag: '폐업자' }], button: '발급 보류' }, fw: 48 },
    { back: { icon: 'i-tabler-building-store', title: '거래처 관리' }, front: { icon: 'i-tabler-refresh', title: '사업자 상태 변경', pill: '2건', lines: [{ t: 'row', tag: '휴업자' }, { t: 'row', hi: true, tag: '간이과세자' }, { t: 'row' }] }, fw: 50 },
    { back: { icon: 'i-tabler-user-plus', title: '기업회원 가입' }, front: { icon: 'i-tabler-id', title: '사업자등록번호', lines: [{ t: 'input', text: '123-45-*****', hi: true }, { t: 'check', text: '계속사업자', tag: '일반과세자' }], button: '확인 완료' }, fw: 50 },
  ] },
  '1-7': { product: '문자', cards: [
    { back: { icon: 'i-tabler-shopping-cart', title: '주문 관리' }, front: { icon: 'i-tabler-message-2-bolt', title: '자동 발송 설정', lines: [{ t: 'toggle', text: '주문 접수' }, { t: 'toggle', text: '결제 완료' }, { t: 'toggle', text: '배송 시작' }, { t: 'toggle', text: '휴면 안내', on: false }] }, fw: 46 },
    { back: { icon: 'i-tabler-users', title: '고객 목록' }, front: { icon: 'i-tabler-messages', title: '단체 문자 발송', pill: 'LMS', lines: [{ t: 'input', text: '선택한 고객 248명', hi: true }, { t: 'input', w: 70 }, { t: 'sk', w: 50 }], button: '248명에게 발송' }, fw: 48 },
    { back: { icon: 'i-tabler-calendar', title: '발송 일정' }, front: { icon: 'i-tabler-clock', title: '예약 발송', lines: [{ t: 'toggle', text: '예약 사용' }, { t: 'input', text: '12.24 (목) 오전 10:00', hi: true }, { t: 'sk', w: 60 }], button: '예약하기' }, fw: 50 },
  ] },
  '1-8': { product: '카카오 메시지', cards: [
    { back: { icon: 'i-tabler-receipt', title: '주문·결제' }, front: { icon: 'i-tabler-message-circle', title: '알림톡 도착', lines: [{ t: 'sk', w: 70, hi: true }, { t: 'kv', w: 36 }, { t: 'kv', w: 42 }], button: '주문 상세 보기' }, fw: 46 },
    { back: { icon: 'i-tabler-calendar-event', title: '예약 관리' }, front: { icon: 'i-tabler-message-circle', title: '예약 확정 안내', lines: [{ t: 'kv', w: 40 }, { t: 'kv', w: 32, hi: true }, { t: 'kv', w: 44 }], button: '예약 변경하기' }, fw: 48 },
    { back: { icon: 'i-tabler-users', title: '고객 목록' }, front: { icon: 'i-tabler-gift', title: '브랜드 메시지', pill: '이벤트', lines: [{ t: 'tiles' }, { t: 'sk', w: 80 }, { t: 'sk', w: 55 }], button: '혜택 받기' }, fw: 50 },
  ] },
  '1-9': { product: '팩스', cards: [
    { back: { icon: 'i-tabler-folder', title: '문서함' }, front: { icon: 'i-tabler-files', title: '팩스로 제출', pill: '3개 파일', lines: [{ t: 'file', text: 'PDF' }, { t: 'file', text: 'JPG' }, { t: 'file', text: 'HWP' }], button: '팩스로 제출' }, fw: 48 },
    { back: { icon: 'i-tabler-file-text', title: '발주서' }, front: { icon: 'i-tabler-send', title: '보내기', lines: [{ t: 'radio', text: '인쇄' }, { t: 'radio', text: '이메일' }, { t: 'radio', text: '팩스', on: true }], button: '발송' }, fw: 44 },
    { back: { icon: 'i-tabler-history', title: '발송 내역' }, front: { icon: 'i-tabler-printer', title: '일괄 발송 결과', pill: '전송 완료', lines: [{ t: 'file', text: 'PDF' }, { t: 'bar', w: 100, hi: true }, { t: 'check', text: '1,000건 전송 완료' }] }, fw: 52 },
  ] },
  '1-12': { product: '전자문서', cards: [
    { back: { icon: 'i-tabler-file-dollar', title: '견적서' }, front: { icon: 'i-tabler-file-check', title: '견적 → 발주', pill: '승인 완료', lines: [{ t: 'steps', items: ['발행', '전송', '열람', '승인'], w: 4 }, { t: 'kv', w: 40 }, { t: 'kv', w: 30, hi: true }], button: '발주서 작성' }, fw: 54 },
    { back: { icon: 'i-tabler-truck-delivery', title: '출고 관리' }, front: { icon: 'i-tabler-history', title: '발행 이력', lines: [{ t: 'tl', hi: true, tag: '열람' }, { t: 'tl', tag: '승인 완료' }, { t: 'tl', tag: '승인 완료' }] }, fw: 48 },
    { back: { icon: 'i-tabler-file-invoice', title: '청구서 열람 현황', hi: 2 }, front: { icon: 'i-tabler-bell-ringing', title: '미열람 청구서', pill: '1건', lines: [{ t: 'row', hi: true, tag: '미열람' }, { t: 'kv', w: 40 }, { t: 'sk', w: 50 }], button: '재전송' }, fw: 50 },
  ] },
}
