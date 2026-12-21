/**
 * 상품 페이지 이미지(이미지 박스) 내용 — 화면설계서 12-09 사본의 각 상품 Hero · 02 '우리 회사에 맞는 API 활용 방법' 카드 기준.
 * 회사명 · 금액 · 번호는 모두 가상 예시. 실제 API 경로 · 필드 이름 · 키 · 단가는 쓰지 않는다.
 * embed/resell은 모든 상품 공통 그림(IllustEmbed · IllustResell)에 상품 이름만 바꿔 넣는다.
 */
import type { IllustSceneConfig } from '~/components/illust/types'

export interface ProductIllust {
  code: string, name: string, slug: string
  hero: IllustSceneConfig
  cards: { title: string, scene: IllustSceneConfig }[]
  embed?: { item: string, icon: string, title: string, fields: [string, string][], button: string }
  resell?: string
}

const ok = 'ok' as const
const warn = 'warn' as const

export const productIllusts: ProductIllust[] = [
  {
    code: '1-2', name: '현금영수증 발행', slug: 'cash-receipt',
    hero: {
      label: '바로빌 API로 현금영수증을 발급하고 소비자에게 알림톡까지 보낸 모습', seal: true,
      code: { status: '200 OK', lines: [[['발급', 'k'], ['(현금영수증, {', 't']], [['  용도: ', 'm'], ['"소득공제"', 's']], [['  휴대폰: ', 'm'], ['"010-****-1234"', 's']], [['  거래금액: ', 'm'], ['33000', 'n']], [['})', 't']]], result: '발급 완료 · 소비자에게 알림톡 전송' },
      tiles: [{ label: '국세청 전송', icon: 'i-tabler-building-bank' }, { label: '소비자 알림톡 전송', icon: 'i-tabler-message-chatbot' }],
      front: { kind: 'doc', title: '현금영수증', icon: 'i-tabler-receipt', badge: '소득공제용', fields: [['가맹점', '(주)바로상사'], ['승인번호', '1234****'], ['거래일시', '12.21 10:24']], total: ['거래금액', '33,000원'] },
      chip: { label: '국세청 전송 완료' }
    },
    cards: [
      { title: '현금 결제 시 바로 발급', scene: {
        label: '주문 관리 목록에서 현금 결제 주문을 골라 현금영수증을 바로 발행하는 모습',
        back: { kind: 'list', window: '주문 관리', windowIcon: 'i-tabler-shopping-cart', rows: [{ label: 'ORD-1221-08 · 무통장입금', value: '29,000원', tag: '현금 결제', on: true }, { label: 'ORD-1221-07 · 카드 결제', value: '58,000원', tag: '결제 완료', tone: 'muted' }, { label: 'ORD-1221-06 · 계좌이체', value: '120,000원', tag: '발급 완료', tone: 'muted' }] },
        front: { kind: 'form', window: '현금 결제 주문', windowIcon: 'i-tabler-cash', title: 'ORD-1221-08', fields: [['결제 수단', '무통장입금'], ['결제 금액', '29,000원']], button: '현금영수증 발행' } } },
      { title: '별도 단말기 없이 현금영수증 발급', scene: {
        label: '단말기 없이 우리 시스템의 발급 창에서 현금영수증을 발급하고 국세청 전송을 기다리는 모습',
        back: { kind: 'form', window: '현금영수증 발급', windowIcon: 'i-tabler-receipt', title: '소득공제용 · 지출증빙용', fields: [['식별번호', '010-****-1234'], ['금액', '29,000원'], ['공급가액 · 부가세', '26,364 · 2,636']], button: '발급하기' },
        front: { kind: 'list', title: '발급 단계', icon: 'i-tabler-list-check', rows: [{ label: '발급 정보 등록', tag: '완료', tone: ok }, { label: '현금영수증 발급', tag: '완료', tone: ok }, { label: '국세청 전송', tag: '대기', tone: 'muted', on: true }] } } }
    ],
    embed: { item: '현금영수증', icon: 'i-tabler-receipt', title: '현금영수증 발급', fields: [['휴대폰 번호', '010-****-1234'], ['거래금액', '33,000원']], button: '발급하기' },
    resell: '현금영수증'
  },
  {
    code: '1-3', name: '홈택스 매입매출조회', slug: 'hometax',
    hero: {
      label: '바로빌 API로 홈택스 매입·매출 내역을 우리 ERP에 가져온 모습',
      back: { kind: 'list', window: '우리 ERP', windowIcon: 'i-tabler-device-desktop', title: '12월 매입·매출 내역', rows: [{ label: '(주)한빛유통', sub: '매출 · 세금계산서', value: '1,100,000' }, { label: '그린푸드', sub: '매입 · 세금계산서', value: '352,000' }, { label: '(주)누리테크', sub: '매출 · 세금계산서', value: '2,420,000' }, { label: '바로마트', sub: '매입 · 현금영수증', value: '48,000' }] },
      code: { status: '200 OK', lines: [[['조회', 'k'], ['(홈택스 매입, {', 't']], [['  기간: ', 'm'], ['"2026-12"', 's']], [['})', 't']]], result: '새 내역 120건 수집' },
      tiles: [{ label: '홈택스', icon: 'i-tabler-building-community' }, { label: '국세청', icon: 'i-tabler-building-bank' }],
      front: { kind: 'status', title: '홈택스 자동 수집', sub: '세금계산서 · 현금영수증', icon: 'i-tabler-refresh' }
    },
    cards: [
      { title: '매입·매출 내역 자동수집', scene: {
        label: '홈택스 접속 없이 매입·매출 내역이 우리 ERP에 자동으로 모이는 모습',
        back: { kind: 'list', window: '우리 ERP', windowIcon: 'i-tabler-device-desktop', title: '12월 매입·매출', rows: [{ label: '(주)한빛유통', sub: '매출', value: '1,100,000' }, { label: '그린푸드', sub: '매입', value: '352,000' }, { label: '(주)누리테크', sub: '매출', value: '2,420,000' }] },
        front: { kind: 'list', title: '홈택스 자동 수집', icon: 'i-tabler-refresh', badge: '새 내역 120건', rows: [{ label: '세금계산서 매출', value: '64건' }, { label: '세금계산서 매입', value: '41건' }, { label: '현금영수증 매입', value: '15건' }] } } },
      { title: '대금 지급 전 세금계산서 확인', scene: {
        label: '지급 예정 거래처의 홈택스 매입 세금계산서를 확인하고 지급을 승인하는 모습',
        back: { kind: 'list', window: '지급 관리', windowIcon: 'i-tabler-cash', title: '12월 지급 예정', rows: [{ label: '그린푸드', value: '352,000', tag: '확인 중', tone: 'muted', on: true }, { label: '오름물산', value: '880,000', tag: '지급 승인', tone: ok }, { label: '새봄인쇄', value: '120,000', tag: '미발급', tone: warn }] },
        front: { kind: 'doc', title: '홈택스 매입 세금계산서', icon: 'i-tabler-file-invoice', fields: [['공급자', '그린푸드'], ['작성일', '2026.12.18']], total: ['합계금액', '352,000원'] },
        chip: { label: '지급 승인' } } },
      { title: '월말 마감 및 부가세 신고 준비', scene: {
        label: '홈택스 내역과 장부를 대조해 누락 자료를 찾는 모습',
        back: { kind: 'list', window: '부가세 신고 준비', windowIcon: 'i-tabler-report', title: '홈택스 ↔ 장부 대조', rows: [{ label: '(주)한빛유통 매출', tag: '일치', tone: ok }, { label: '그린푸드 매입', tag: '일치', tone: ok }, { label: '새봄인쇄 매입', tag: '장부 누락', tone: warn }] },
        front: { kind: 'status', title: '누락된 매입 자료 1건', sub: '신고 전에 장부에 반영하세요', icon: 'i-tabler-alert-circle-filled', tone: warn } } }
    ],
    embed: { item: '매입·매출', icon: 'i-tabler-receipt-tax', title: '홈택스 매입·매출 조회', fields: [['기간', '2026-12'], ['구분', '매입 · 매출 전체']], button: '조회하기' },
    resell: '홈택스 매입매출조회'
  },
  {
    code: '1-4', name: '카드 통합 조회', slug: 'card',
    hero: {
      label: '바로빌 API로 여러 카드사의 승인·매입 내역을 우리 ERP에 모은 모습',
      back: { kind: 'list', window: '우리 ERP', windowIcon: 'i-tabler-device-desktop', title: '카드 사용내역', rows: [{ label: '클라우드 이용료', sub: '법인카드 · 승인', value: '330,000' }, { label: '사무용품 구매', sub: '법인카드 · 매입', value: '48,000' }, { label: '교통비', sub: '법인카드 · 승인', value: '18,400' }, { label: '거래처 식대', sub: '법인카드 · 매입', value: '86,000' }] },
      code: { status: '200 OK', lines: [[['조회', 'k'], ['(카드 사용내역, {', 't']], [['  카드사: ', 'm'], ['"전체"', 's']], [['  기간: ', 'm'], ['"2026-12"', 's']], [['})', 't']]], result: '승인 · 매입 내역 수집' },
      tiles: [{ label: '법인카드 ··1234', icon: 'i-tabler-credit-card' }, { label: '법인카드 ··5678', icon: 'i-tabler-credit-card' }, { label: '법인카드 ··9012', icon: 'i-tabler-credit-card' }],
      front: { kind: 'status', title: '여러 카드사 한 번에', sub: '승인 · 매입 내역 자동 수집', icon: 'i-tabler-credit-card' }
    },
    cards: [
      { title: '지출결의서 작성 간소화', scene: {
        label: '수집된 카드 사용내역으로 지출결의서를 바로 작성하는 모습',
        back: { kind: 'list', window: '카드 사용내역', windowIcon: 'i-tabler-credit-card', rows: [{ label: '클라우드 이용료', value: '330,000', check: true, on: true }, { label: '사무용품 구매', value: '48,000', check: true }, { label: '교통비', value: '18,400', check: false }] },
        front: { kind: 'doc', title: '지출결의서', icon: 'i-tabler-file-pencil', fields: [['사용처', '클라우드 이용료'], ['계정과목', '지급수수료']], total: ['금액', '330,000원'] },
        chip: { label: '자동 작성' } } },
      { title: '월말 카드 정산 및 회계 마감', scene: {
        label: '월말에 카드 승인·매입 내역과 장부를 대조해 마감하는 모습',
        back: { kind: 'calendar', day: 31, note: '31일 · 카드 정산 마감' },
        front: { kind: 'list', title: '카드 정산 대조', rows: [{ label: '승인 내역', value: '128건', tag: '일치', tone: ok }, { label: '매입 내역', value: '126건', tag: '일치', tone: ok }, { label: '장부 미반영', value: '2건', tag: '확인', tone: warn }] } } },
      { title: '부서·지점별 카드 사용내역 통합 관리', scene: {
        label: '여러 부서와 지점의 카드 사용내역을 한 화면에서 보는 모습',
        back: { kind: 'list', window: '카드 통합 관리', windowIcon: 'i-tabler-building', title: '부서·지점별 사용', rows: [{ label: '영업팀', sub: '카드 4장', value: '2,140,000' }, { label: '개발팀', sub: '카드 3장', value: '980,000' }, { label: '부산지점', sub: '카드 5장', value: '1,560,000' }] },
        front: { kind: 'status', title: '여러 카드사 한 번에 조회', sub: '부서·지점 카드를 한 화면에서', icon: 'i-tabler-credit-card' } } }
    ],
    embed: { item: '카드 내역', icon: 'i-tabler-credit-card', title: '카드 사용내역 조회', fields: [['카드사', '전체'], ['기간', '2026-12']], button: '조회하기' },
    resell: '카드 통합 조회'
  },
  {
    code: '1-5', name: '계좌 통합 조회', slug: 'bank-account',
    hero: {
      label: '바로빌 API로 여러 은행의 입출금 내역을 우리 ERP에 모은 모습',
      back: { kind: 'list', window: '우리 ERP', windowIcon: 'i-tabler-device-desktop', title: '입출금 내역', rows: [{ label: '(주)한빛유통', sub: '입금 · 바로은행', value: '+1,100,000' }, { label: '임대료', sub: '출금 · 누리은행', value: '-1,500,000' }, { label: '그린푸드', sub: '입금 · 바로은행', value: '+352,000' }, { label: '오름물산', sub: '입금 · 한빛은행', value: '+880,000' }] },
      code: { status: '200 OK', lines: [[['조회', 'k'], ['(계좌 입출금, {', 't']], [['  은행: ', 'm'], ['"전체"', 's']], [['  기간: ', 'm'], ['"오늘"', 's']], [['})', 't']]], result: '입출금 내역 수집' },
      tiles: [{ label: '바로은행', icon: 'i-tabler-building-bank' }, { label: '누리은행', icon: 'i-tabler-building-bank' }, { label: '한빛은행', icon: 'i-tabler-building-bank' }, { label: '+17', more: true }],
      front: { kind: 'status', title: '입출금 자동 수집', sub: '은행 접속 없이 한 화면에서', icon: 'i-tabler-refresh' }
    },
    cards: [
      { title: '무통장 입금 확인 및 주문 처리', scene: {
        label: '무통장 입금 대기 주문이 계좌 입금내역 수집으로 자동 확인되는 모습',
        back: { kind: 'list', window: '주문 관리', windowIcon: 'i-tabler-shopping-cart', title: '무통장 입금 대기', rows: [{ label: 'ORD-1221-08 · 김바로', value: '58,000원', tag: '입금 확인', tone: ok, on: true }, { label: 'ORD-1221-07 · 이하나', value: '32,000원', tag: '입금 확인', tone: ok }, { label: 'ORD-1221-06 · 박누리', value: '120,000원', tag: '입금 확인', tone: ok }, { label: 'ORD-1221-05 · 최바다', value: '45,000원', tag: '입금 대기', tone: 'muted' }] },
        front: { kind: 'status', title: '새 입금 3건 자동 확인', sub: 'BAROBILL API · 계좌 입금내역 수집 완료', icon: 'i-tabler-building-bank' } } },
      { title: '회계전표 작성 간소화', scene: {
        label: '수집된 계좌 거래내역으로 회계전표를 작성하는 모습',
        back: { kind: 'list', window: '계좌 거래내역', windowIcon: 'i-tabler-building-bank', rows: [{ label: '(주)한빛유통 입금', value: '+1,100,000', on: true }, { label: '임대료 출금', value: '-1,500,000' }, { label: '그린푸드 입금', value: '+352,000' }] },
        front: { kind: 'doc', title: '회계전표', icon: 'i-tabler-notebook', fields: [['차변', '보통예금'], ['대변', '외상매출금']], total: ['금액', '1,100,000원'] },
        chip: { label: '자동 작성' } } },
      { title: '수납 내역 및 미수금 관리', scene: {
        label: '청구 금액과 실제 입금액을 대조해 미수금을 확인하는 모습',
        back: { kind: 'list', window: '수납 관리', windowIcon: 'i-tabler-report-money', title: '거래처별 수납 현황', rows: [{ label: '(주)한빛유통', sub: '청구 1,100,000', tag: '완납', tone: ok }, { label: '그린푸드', sub: '청구 352,000', tag: '완납', tone: ok }, { label: '오름물산', sub: '청구 880,000', tag: '미수', tone: warn }] },
        front: { kind: 'status', title: '미수금 1건', sub: '오름물산 · 880,000원', icon: 'i-tabler-alert-circle-filled', tone: warn } } }
    ],
    embed: { item: '계좌 내역', icon: 'i-tabler-building-bank', title: '계좌 입출금 조회', fields: [['은행', '전체'], ['기간', '오늘']], button: '조회하기' },
    resell: '계좌 통합 조회'
  },
  {
    code: '1-6', name: '사업자등록상태조회', slug: 'business-status',
    hero: {
      label: '바로빌 API로 거래처들의 사업자 상태를 한 번에 조회하고 폐업 거래처를 찾은 모습',
      back: { kind: 'list', window: '거래처 관리', windowIcon: 'i-tabler-users', title: '사업자 상태 조회', rows: [{ label: '(주)한빛유통', sub: '123-45-*****', tag: '계속', tone: ok }, { label: '그린푸드', sub: '214-86-*****', tag: '계속', tone: ok }, { label: '오름물산', sub: '305-81-*****', tag: '폐업', tone: warn }, { label: '(주)누리테크', sub: '120-87-*****', tag: '계속', tone: ok }] },
      code: { status: '200 OK', lines: [[['일괄 조회', 'k'], ['(사업자 상태, {', 't']], [['  거래처: ', 'm'], ['120', 'n'], ['곳', 't']], [['})', 't']]], result: '조회 완료 · 폐업 1곳' },
      front: { kind: 'verify', title: '폐업 사업자', icon: 'i-tabler-alert-triangle', inputs: [['상호', '오름물산'], ['사업자번호', '305-81-*****']], result: '폐업 · 거래 전 확인', detail: '폐업일 2026.11.30', tone: warn }
    },
    cards: [
      { title: '세금계산서 발급 전 사업자 상태 확인', scene: {
        label: '세금계산서 작성 화면에서 거래처가 폐업 상태임을 미리 알려 주는 모습',
        back: { kind: 'doc', title: '세금계산서 작성', icon: 'i-tabler-file-invoice', fields: [['공급받는자', '오름물산'], ['사업자번호', '305-81-*****']], total: ['합계금액', '880,000원'] },
        front: { kind: 'verify', title: '발급 전 확인 필요', icon: 'i-tabler-alert-triangle', result: '폐업 사업자', detail: '폐업일 2026.11.30 · 발급 전 확인', tone: warn } } },
      { title: '기존 거래처 사업자 상태 관리', scene: {
        label: '거래처 관리 화면에서 사업자 상태가 바뀐 거래처 2곳을 알려 주는 모습',
        back: { kind: 'list', window: '거래처 관리', windowIcon: 'i-tabler-users', rows: [{ label: '(주)한빛유통', sub: '일반과세자', tag: '계속', tone: ok }, { label: '그린푸드', sub: '간이과세자', tag: '계속', tone: ok }, { label: '새봄인쇄', sub: '일반과세자', tag: '휴업', tone: warn }, { label: '오름물산', sub: '일반과세자', tag: '폐업', tone: warn }] },
        front: { kind: 'status', title: '사업자 상태 변경 2건', sub: '새봄인쇄 휴업 · 오름물산 폐업', icon: 'i-tabler-alert-circle-filled', tone: warn } } },
      { title: '신규 거래처·기업회원 등록 시 확인', scene: {
        label: '기업회원 가입 화면에서 사업자번호로 영업 상태를 확인하는 모습',
        back: { kind: 'form', window: '기업회원 가입', windowIcon: 'i-tabler-user-plus', title: '사업자 정보 입력', fields: [['상호', '(주)누리테크'], ['사업자번호', '214-86-*****']], button: '가입하기' },
        front: { kind: 'verify', title: '영업 상태 확인', icon: 'i-tabler-id-badge-2', result: '영업 중인 사업자', detail: '가입을 계속할 수 있어요' } } }
    ],
    embed: { item: '사업자 조회', icon: 'i-tabler-id-badge-2', title: '사업자 상태 조회', fields: [['사업자번호', '123-45-*****'], ['상호', '(주)한빛유통']], button: '조회하기' },
    resell: '사업자등록상태조회'
  },
  {
    code: '1-7', name: '문자 전송', slug: 'sms',
    hero: {
      label: '바로빌 API로 고객 휴대폰에 안내 문자를 보낸 모습',
      code: { status: '200 OK', lines: [[['전송', 'k'], ['(문자, {', 't']], [['  받는 사람: ', 'm'], ['"010-****-5678"', 's']], [['  내용: ', 'm'], ['"전자세금계산서 발급 안내"', 's']], [['})', 't']]], result: '접수 완료' },
      front: { kind: 'phone', kind2: '문자 메시지', sender: '바로상사', text: '[바로상사] 전자세금계산서가 발급되었습니다.\n12월 21일 · (주)한빛유통', time: '오전 10:24' },
      tiles: [{ label: 'SMS', icon: 'i-tabler-message' }, { label: 'LMS', icon: 'i-tabler-message-2' }, { label: 'MMS', icon: 'i-tabler-photo' }],
      chip: { label: '전송 완료' }
    },
    cards: [
      { title: '고객 안내 문자 자동 발송', scene: {
        label: '자동 발송 설정을 켜 두면 주문·배송 단계마다 안내 문자가 나가는 모습',
        back: { kind: 'list', window: '자동 발송 설정', windowIcon: 'i-tabler-settings', rows: [{ label: '주문 접수 안내', check: true }, { label: '결제 완료 안내', check: true }, { label: '배송 시작 안내', check: true, on: true }, { label: '구매 확정 안내', check: false }] },
        front: { kind: 'phone', kind2: '문자 메시지', sender: '바로상사', text: '[바로상사] 김바로님, 주문하신 상품이 출발했어요.' } } },
      { title: '여러 고객에게 한 번에 문자 발송', scene: {
        label: '공지 문자를 248명에게 LMS로 한 번에 보내는 모습',
        back: { kind: 'list', window: '단체 문자 발송', windowIcon: 'i-tabler-message-2', title: '받는 사람', badge: '248명', rows: [{ label: '김바로', sub: '010-****-5678', check: true }, { label: '이하나', sub: '010-****-2231', check: true }, { label: '박누리', sub: '010-****-9014', check: true }], action: 'LMS로 보내기' },
        front: { kind: 'status', title: '248명 발송 완료', sub: 'LMS · 전송 결과까지 한 화면에서', icon: 'i-tabler-send' } } },
      { title: '원하는 날짜와 시간에 예약 발송', scene: {
        label: '안내 문자를 12월 24일 오전 10시에 예약해 두는 모습',
        back: { kind: 'calendar', day: 24, note: '12.24(목) 오전 10:00 예약' },
        front: { kind: 'phone', kind2: '예약 문자', sender: '바로상사', text: '[바로상사] 연말 휴무 안내드립니다. 12월 31일은 쉬어요.', time: '12.24 오전 10:00' } } }
    ],
    embed: { item: '문자 발송', icon: 'i-tabler-message-2', title: '안내 문자 보내기', fields: [['받는 사람', '010-****-5678'], ['내용', '주문하신 상품이 출발했어요']], button: '보내기' },
    resell: '문자 전송'
  },
  {
    code: '1-8', name: '카카오 메시지 전송', slug: 'kakao',
    hero: {
      label: '바로빌 API로 고객에게 발행 안내 알림톡을 보낸 모습',
      code: { status: '200 OK', lines: [[['전송', 'k'], ['(알림톡, {', 't']], [['  받는 사람: ', 'm'], ['"010-****-5678"', 's']], [['  템플릿: ', 'm'], ['"발행 안내"', 's']], [['})', 't']]], result: '접수 완료' },
      tiles: [{ label: '알림톡', icon: 'i-tabler-message-chatbot' }, { label: '브랜드 메시지', icon: 'i-tabler-speakerphone' }],
      front: { kind: 'phone', kind2: '알림톡', sender: '바로상사', title: '전자세금계산서 발행 안내', text: '(주)한빛유통님, 12월 세금계산서가\n발행되었습니다.', button: '세금계산서 보기' },
      chip: { label: '전송 완료' }
    },
    cards: [
      { title: '거래 및 결제 안내 자동 발송', scene: {
        label: '결제가 끝나면 결제 안내 알림톡이 자동으로 나가는 모습',
        back: { kind: 'list', window: '주문 관리', windowIcon: 'i-tabler-shopping-cart', rows: [{ label: 'ORD-1211-08 · 김바로', value: '58,000원', tag: '결제 완료', tone: ok, on: true }, { label: 'ORD-1211-07 · 이하나', value: '32,000원', tag: '배송 중', tone: 'muted' }, { label: 'ORD-1211-06 · 박누리', value: '120,000원', tag: '배송 완료', tone: 'muted' }] },
        front: { kind: 'phone', kind2: '알림톡', sender: '바로상사', title: '결제 완료 안내', text: '결제 금액: 58,000원\n결제 수단: 신용카드', button: '주문 내역 보기' } } },
      { title: '예약 및 일정 안내 자동 발송', scene: {
        label: '예약이 확정되면 예약 확정 알림톡이 자동으로 나가는 모습',
        back: { kind: 'calendar', day: 24, note: '24일 · 예약 확정' },
        front: { kind: 'phone', kind2: '알림톡', sender: '바로클리닉', title: '예약이 확정되었습니다', text: '방문일: 12월 24일 오후 2:00\n내용: 정기 검진', button: '예약 변경하기' },
        chip: { label: '예약 확정 시 자동 발송', icon: 'i-tabler-bolt' } } },
      { title: '고객 혜택 및 이벤트 안내', scene: {
        label: '쿠폰과 이벤트 소식을 이미지와 버튼이 있는 브랜드 메시지로 보내는 모습',
        back: { kind: 'list', window: '마케팅 메시지', windowIcon: 'i-tabler-speakerphone', title: '12월 캠페인', rows: [{ label: '연말 감사 쿠폰', sub: '브랜드 메시지 · 이미지형', tag: '발송 중', tone: ok, on: true }, { label: '신규 회원 혜택', sub: '브랜드 메시지 · 버튼형', tag: '예약', tone: 'muted' }] },
        front: { kind: 'phone', kind2: '브랜드 메시지', sender: '바로상사', title: '연말 감사 쿠폰 도착', text: '전 상품 10% 할인 쿠폰을 드려요.', button: '쿠폰 받기', image: true } } }
    ],
    embed: { item: '알림톡', icon: 'i-tabler-message-chatbot', title: '알림톡 보내기', fields: [['템플릿', '주문 완료 안내'], ['받는 사람', '010-****-5678']], button: '보내기' },
    resell: '카카오 메시지 전송'
  },
  {
    code: '1-9', name: '팩스 전송', slug: 'fax',
    hero: {
      label: '바로빌 API로 팩스기기 없이 견적서를 팩스로 보낸 모습',
      code: { status: '200 OK', lines: [[['전송', 'k'], ['(팩스, {', 't']], [['  받는 번호: ', 'm'], ['"02-***-1234"', 's']], [['  파일: ', 'm'], ['"견적서.pdf"', 's']], [['})', 't']]], result: '접수 완료' },
      tiles: [{ label: 'PDF' }, { label: 'DOCX' }, { label: 'XLSX' }, { label: 'PPTX' }, { label: 'HWP' }, { label: 'JPG' }],
      front: { kind: 'doc', title: '견적서', icon: 'i-tabler-file-text', badge: '팩스', fields: [['받는 곳', '(주)한빛유통'], ['받는 번호', '02-***-1234'], ['페이지', '2장']], total: ['견적금액', '2,420,000원'] },
      chip: { label: '팩스 전송 완료' }
    },
    cards: [
      { title: '각종 신청서 및 증빙서류 제출', scene: {
        label: '신청서와 증빙서류 3개 파일을 출력 없이 팩스로 제출하는 모습',
        back: { kind: 'list', window: '팩스로 제출', windowIcon: 'i-tabler-files', badge: '3개 파일 · 4장', rows: [{ label: '보험금 청구서.pdf', sub: '2장', check: true, on: true }, { label: '진단서 사본.pdf', sub: '1장', check: true }, { label: '통장 사본.jpg', sub: '1장', check: true }], action: '팩스로 제출' },
        front: { kind: 'status', title: '팩스 제출 완료', sub: '3개 파일 · 4장 · 출력 없이', icon: 'i-tabler-printer-off' } } },
      { title: '거래처 업무 문서 발송', scene: {
        label: '발주서 보내기 메뉴에서 팩스를 골라 거래처 수신번호로 보내는 모습',
        back: { kind: 'form', window: '발주서 보내기', windowIcon: 'i-tabler-send', title: '보내는 방법', fields: [['방법', '팩스'], ['수신번호', '02-***-1234']], button: '보내기' },
        front: { kind: 'doc', title: '발주서', icon: 'i-tabler-file-text', fields: [['받는 곳', '(주)한빛유통'], ['페이지', '1장']] },
        chip: { label: '전송 완료' } } },
      { title: '여러 거래처·기관에 일괄 발송', scene: {
        label: '같은 안내문을 수신처 1,000곳에 한 번에 보내고 결과를 확인하는 모습',
        back: { kind: 'doc', title: '연말 휴무 안내문', icon: 'i-tabler-file-text', fields: [['보내는 곳', '(주)바로상사'], ['수신처', '1,000곳']] },
        front: { kind: 'list', title: '일괄 발송 결과', badge: '1,000건 전송 완료', rows: [{ label: '(주)한빛유통', sub: '02-***-1234', tag: '성공', tone: ok }, { label: '그린푸드', sub: '031-***-5678', tag: '성공', tone: ok }, { label: '오름물산', sub: '051-***-9012', tag: '성공', tone: ok }] } } }
    ],
    embed: { item: '팩스 발송', icon: 'i-tabler-printer', title: '팩스 보내기', fields: [['받는 번호', '02-***-1234'], ['파일', '발주서.pdf']], button: '보내기' },
    resell: '팩스 전송'
  },
  {
    code: '1-10', name: '예금주 성명 조회', slug: 'account-holder',
    hero: {
      label: '우리 ERP 지급 등록 화면에서 바로빌 API로 예금주를 확인한 모습',
      back: { kind: 'form', window: '우리 ERP · 지급 등록', windowIcon: 'i-tabler-device-desktop', title: '거래처 지급 정보', fields: [['거래처', '(주)한빛유통'], ['계좌', '바로은행 110-***-123456'], ['지급액', '1,100,000원']], button: '예금주 조회' },
      code: { status: '200 OK', lines: [[['조회', 'k'], ['(예금주, {', 't']], [['  은행: ', 'm'], ['"바로은행"', 's']], [['  계좌번호: ', 'm'], ['"110-***-123456"', 's']], [['})', 't']]] },
      front: { kind: 'verify', title: '예금주 확인', icon: 'i-tabler-user-check', result: '예금주 (주)한빛유통', detail: '거래처명과 일치 · 지급 가능' }
    },
    cards: [
      { title: '거래처 계좌를 등록할 때', scene: {
        label: '거래처 계좌를 변경할 때 예금주가 거래처명과 같은지 확인하는 모습',
        back: { kind: 'form', window: '거래처 계좌 변경', windowIcon: 'i-tabler-users', title: '새 계좌 정보', fields: [['거래처명', '(주)한빛유통'], ['계좌', '바로은행 110-***-123456']], button: '변경하기' },
        front: { kind: 'verify', title: '예금주 확인', icon: 'i-tabler-user-check', result: '거래처명과 일치', detail: '예금주 (주)한빛유통' } } },
      { title: '입점사·기사의 정산 계좌를 받을 때', scene: {
        label: '판매자 4명의 정산 계좌 예금주를 확인하고 1명을 다시 확인하도록 알려 주는 모습',
        back: { kind: 'list', window: '정산 계좌 예금주 확인', windowIcon: 'i-tabler-wallet', title: '판매자 4명', rows: [{ label: '김바로', sub: '바로은행 110-***-9876', tag: '일치', tone: ok }, { label: '이하나', sub: '누리은행 302-***-1122', tag: '일치', tone: ok }, { label: '박누리', sub: '한빛은행 845-***-3344', tag: '불일치', tone: warn }, { label: '최바다', sub: '바로은행 110-***-5566', tag: '일치', tone: ok }] },
        front: { kind: 'status', title: '1명 확인 필요', sub: '박누리 · 예금주가 가입자와 달라요', icon: 'i-tabler-alert-circle-filled', tone: warn } } },
      { title: '거래처에 대금을 보내기 직전', scene: {
        label: '환불 계좌의 예금주가 신청자 명의와 같은지 확인한 뒤 환불하는 모습',
        back: { kind: 'form', window: '환불 신청', windowIcon: 'i-tabler-receipt-refund', title: '환불 받을 계좌', fields: [['신청자', '김바로'], ['계좌', '바로은행 110-***-987654'], ['환불 금액', '58,000원']], button: '환불하기' },
        front: { kind: 'verify', title: '환불 계좌 확인', icon: 'i-tabler-user-check', result: '신청자 명의와 일치', detail: '예금주 김바로' } } }
    ],
    embed: { item: '계좌 확인', icon: 'i-tabler-user-check', title: '예금주 조회', fields: [['은행', '바로은행'], ['계좌번호', '110-***-123456']], button: '조회하기' },
    resell: '예금주 성명 조회'
  },
  {
    code: '1-11', name: '제3자세금계산서발급사실조회', slug: 'third-party-issuance',
    hero: {
      label: '심사 서류의 세금계산서를 바로빌 API로 조회해 국세청 발급 사실을 확인한 모습',
      back: { kind: 'list', window: '심사 대상 서류', windowIcon: 'i-tabler-files', rows: [{ label: '세금계산서 · (주)한빛유통', sub: '승인번호 20261211-****', on: true }, { label: '세금계산서 · 그린푸드', sub: '승인번호 20261210-****' }, { label: '세금계산서 · 오름물산', sub: '승인번호 20261209-****' }] },
      code: { status: '200 OK', lines: [[['조회', 'k'], ['(발급사실, {', 't']], [['  승인번호: ', 'm'], ['"20261211-****"', 's']], [['})', 't']]], result: '국세청 발급 확인' },
      front: { kind: 'list', title: '국세청 발급 내역', icon: 'i-tabler-file-search', rows: [{ label: '(주)한빛유통', sub: '작성일 12.11', tag: '확인', tone: ok }, { label: '그린푸드', sub: '작성일 12.10', tag: '확인', tone: ok }, { label: '오름물산', sub: '작성일 12.09', tag: '확인', tone: ok }] },
      chip: { label: '발급 사실 확인' }
    },
    cards: [
      { title: '선정산·팩토링·대출을 심사할 때', scene: {
        label: '신청 채권의 세금계산서를 한 번에 조회해 발행이 확인된 건만 심사하는 모습',
        back: { kind: 'list', window: '채권 심사', windowIcon: 'i-tabler-report-money', title: '신청 채권', rows: [{ label: '(주)한빛유통', value: '1,100,000', tag: '발행 확인', tone: ok }, { label: '그린푸드', value: '352,000', tag: '발행 확인', tone: ok }, { label: '새봄인쇄', value: '880,000', tag: '미확인', tone: warn }] },
        front: { kind: 'status', title: '100건씩 한 번에 조회', sub: '발행이 확인된 채권만 심사', icon: 'i-tabler-list-check' } } },
      { title: '입찰·협력사 등록 서류를 검토할 때', scene: {
        label: '참가 업체가 낸 실적 증빙 세금계산서의 발행 여부를 확인하는 모습',
        back: { kind: 'list', window: '협력사 등록 심사', windowIcon: 'i-tabler-briefcase', title: '실적 증빙 세금계산서', rows: [{ label: '2026.10 납품 실적', tag: '발행 확인', tone: ok }, { label: '2026.11 납품 실적', tag: '발행 확인', tone: ok }, { label: '2026.11 용역 실적', tag: '발행 확인', tone: ok }] },
        front: { kind: 'status', title: '실적 증빙 3건 확인', sub: '발행이 확인된 서류만 인정' } } },
      { title: '회계감사에서 매출을 확인할 때', scene: {
        label: '매출 세금계산서 전체를 조회해 발행 여부와 발행일자를 확인하는 모습',
        back: { kind: 'list', window: '회계감사', windowIcon: 'i-tabler-clipboard-check', title: '매출 세금계산서', rows: [{ label: '(주)한빛유통', sub: '발행일 12.11', tag: '확인', tone: ok }, { label: '(주)누리테크', sub: '발행일 12.10', tag: '확인', tone: ok }, { label: '오름물산', sub: '발행일 12.09', tag: '확인', tone: ok }] },
        front: { kind: 'status', title: '전체 매출 조회 완료', sub: '수동 확인 없이 발행일자까지' } } }
    ]
  },
  {
    code: '1-12', name: '전자문서', slug: 'e-document',
    hero: {
      label: '문서 관리 화면에서 바로빌 API로 거래명세서를 보내고 열람·승인을 기다리는 모습',
      back: { kind: 'list', window: '문서 관리', windowIcon: 'i-tabler-files', title: '승인 대기 문서', badge: '문서 6종', rows: [{ label: '거래명세서 · (주)한빛유통', tag: '열람', tone: 'muted', on: true }, { label: '견적서 · (주)누리테크', tag: '승인 대기', tone: 'muted' }, { label: '청구서 · 그린푸드', tag: '승인', tone: ok }, { label: '발주서 · 오름물산', tag: '승인', tone: ok }] },
      code: { status: '200 OK', lines: [[['발행', 'k'], ['(거래명세서, {', 't']], [['  받는 곳: ', 'm'], ['"(주)한빛유통"', 's']], [['  합계금액: ', 'm'], ['1100000', 'n']], [['})', 't']]], result: '전송 완료' },
      front: { kind: 'doc', title: '거래명세서', icon: 'i-tabler-file-certificate', fields: [['받는 곳', '(주)한빛유통'], ['품목', '사무용 의자 외 2건']], total: ['합계금액', '1,100,000원'] },
      chip: { label: '열람 · 승인 대기', icon: 'i-tabler-clock' }
    },
    cards: [
      { title: '납품할 때마다 거래명세서를 보내고 확인받을 때', scene: {
        label: '출고 관리 화면에서 거래처별 거래명세서 발행 이력을 보는 모습',
        back: { kind: 'list', window: '출고 관리', windowIcon: 'i-tabler-truck-delivery', rows: [{ label: '12.21 · (주)한빛유통', value: '1,100,000', tag: '출고', tone: 'muted', on: true }, { label: '12.18 · (주)한빛유통', value: '660,000', tag: '출고', tone: 'muted' }, { label: '12.15 · 그린푸드', value: '352,000', tag: '출고', tone: 'muted' }] },
        front: { kind: 'list', title: '(주)한빛유통 발행 이력', icon: 'i-tabler-history', rows: [{ label: '거래명세서 발행', sub: '12.21 10:24', tag: '전송', tone: ok }, { label: '거래처 열람', sub: '12.21 11:02', tag: '열람', tone: ok }, { label: '거래처 승인', sub: '12.21 13:40', tag: '승인', tone: ok, on: true }] } } },
      { title: '대금을 받기 전에 청구서를 보낼 때', scene: {
        label: '청구서 열람 현황에서 미열람 거래처를 찾아 다시 보내는 모습',
        back: { kind: 'list', window: '청구서 열람 현황', windowIcon: 'i-tabler-file-dollar', title: '전체 5 · 열람 4 · 미열람 1', rows: [{ label: '(주)한빛유통', tag: '열람', tone: ok }, { label: '그린푸드', tag: '열람', tone: ok }, { label: '오름물산', tag: '미열람 3일째', tone: warn, on: true }, { label: '(주)누리테크', tag: '열람', tone: ok }] },
        front: { kind: 'status', title: '오름물산 · 미열람 3일째', sub: '청구서를 다시 보낼까요? · 재전송', icon: 'i-tabler-send', tone: warn } } },
      { title: '거래 전에 견적서·발주서를 주고받을 때', scene: {
        label: '견적서가 발행·전송·열람을 거쳐 승인되고 발주서 작성으로 이어지는 모습',
        back: { kind: 'list', window: '견적서 · (주)누리테크', windowIcon: 'i-tabler-file-text', title: '발행 → 전송 → 열람 → 승인', rows: [{ label: '업무용 노트북', sub: '2대', value: '2,000,000' }, { label: '모니터', sub: '2대', value: '420,000' }], action: '발주서 작성' },
        front: { kind: 'doc', title: '견적서', icon: 'i-tabler-file-text', fields: [['받는 곳', '(주)누리테크'], ['유효기간', '2026.12.31']], total: ['견적금액', '2,420,000원'], stamp: '승인 완료' } } }
    ],
    embed: { item: '전자문서', icon: 'i-tabler-file-certificate', title: '거래명세서 보내기', fields: [['받는 곳', '(주)한빛유통'], ['합계금액', '1,100,000원']], button: '보내기' },
    resell: '전자문서'
  }
]
