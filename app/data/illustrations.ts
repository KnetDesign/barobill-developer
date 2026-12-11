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
      label: '바로빌 API로 현금영수증을 발행하고 국세청 전송까지 완료한 모습', seal: true,
      back: { kind: 'code', title: 'BAROBILL API', status: '200 OK', lines: [[['발행', 'k'], [' 현금영수증 {', 't']], [['  거래구분: ', 't'], ['"소득공제"', 's']], [['  휴대폰: ', 't'], ['"010-****-1234"', 's']], [['  거래금액: ', 't'], ['33000', 'n']], [['}', 't']]] },
      front: { kind: 'doc', title: '현금영수증', icon: 'i-tabler-receipt', fields: [['가맹점', '(주)바로상사'], ['용도', '소득공제'], ['승인번호', '1234****'], ['거래일시', '12.11 10:24']], total: ['거래금액', '33,000원'] },
      chip: { label: '국세청 전송 완료' }
    },
    cards: [
      { title: '현금 결제 시 바로 발급', scene: {
        label: '주문 시스템에서 입금 확인과 함께 현금영수증을 바로 발급하는 모습',
        back: { kind: 'list', window: '주문 관리', windowIcon: 'i-tabler-shopping-cart', rows: [{ label: 'ORD-1211-08 · 무통장입금', value: '33,000원', tag: '입금 확인', on: true }, { label: 'ORD-1211-07 · 무통장입금', value: '58,000원', tag: '발급 완료', tone: 'muted' }, { label: 'ORD-1211-06 · 계좌이체', value: '120,000원', tag: '발급 완료', tone: 'muted' }] },
        front: { kind: 'doc', title: '현금영수증', icon: 'i-tabler-receipt', fields: [['용도', '소득공제'], ['휴대폰', '010-****-1234']], total: ['거래금액', '33,000원'] },
        chip: { label: '자동 발급' } } },
      { title: '별도 단말기 없이 현금영수증 발급', scene: {
        label: '단말기 없이 우리 회사 판매 화면에서 현금영수증을 발급하는 모습',
        back: { kind: 'form', window: '판매 관리 · 우리 시스템', windowIcon: 'i-tabler-device-desktop', title: '현금영수증 발급', fields: [['휴대폰 번호', '010-****-1234'], ['거래금액', '33,000원']], button: '발급하기' },
        front: { kind: 'status', title: '단말기 없이 발급 완료', sub: '국세청 전송까지 자동으로 처리' } } }
    ],
    embed: { item: '현금영수증', icon: 'i-tabler-receipt', title: '현금영수증 발급', fields: [['휴대폰 번호', '010-****-1234'], ['거래금액', '33,000원']], button: '발급하기' },
    resell: '현금영수증'
  },
  {
    code: '1-3', name: '홈택스 매입매출조회', slug: 'hometax',
    hero: {
      label: '바로빌 API로 홈택스 매입·매출 내역을 우리 시스템에 가져온 모습', seal: true,
      back: { kind: 'code', title: 'BAROBILL API', status: '200 OK', lines: [[['조회', 'k'], [' 매입매출 {', 't']], [['  기간: ', 't'], ['"2026-12"', 's']], [['  구분: ', 't'], ['"전체"', 's']], [['}', 't']]] },
      front: { kind: 'list', title: '매입·매출 내역', icon: 'i-tabler-receipt-tax', badge: '홈택스', rows: [{ label: '(주)한빛유통', sub: '매출 · 세금계산서', value: '1,100,000' }, { label: '그린푸드', sub: '매입 · 세금계산서', value: '352,000' }, { label: '(주)누리테크', sub: '매출 · 세금계산서', value: '2,420,000' }] }
    },
    cards: [
      { title: '매입·매출 내역 자동수집', scene: {
        label: '홈택스 접속 없이 매입·매출 내역이 우리 시스템에 자동으로 모이는 모습',
        back: { kind: 'list', window: '우리 회사 시스템', windowIcon: 'i-tabler-device-desktop', title: '12월 매입·매출', rows: [{ label: '(주)한빛유통', sub: '매출', value: '1,100,000' }, { label: '그린푸드', sub: '매입', value: '352,000' }, { label: '(주)누리테크', sub: '매출', value: '2,420,000' }] },
        front: { kind: 'status', title: '홈택스 자료 수집 완료', sub: '홈택스 접속 없이 우리 시스템으로', icon: 'i-tabler-refresh' } } },
      { title: '대금 지급 전 세금계산서 확인', scene: {
        label: '거래처 대금을 지급하기 전에 세금계산서 발급 여부를 확인하는 모습',
        back: { kind: 'list', window: '지급 관리', windowIcon: 'i-tabler-cash', title: '12월 지급 예정', rows: [{ label: '그린푸드', value: '352,000', tag: '발급 확인', tone: ok }, { label: '오름물산', value: '880,000', tag: '발급 확인', tone: ok }, { label: '새봄인쇄', value: '120,000', tag: '미발급', tone: warn }] },
        front: { kind: 'status', title: '세금계산서 확인 · 지급 가능', sub: '홈택스 발급 내역과 대조' } } },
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
      label: '바로빌 API로 여러 카드사의 사용내역을 한곳에 모은 모습',
      back: { kind: 'code', title: 'BAROBILL API', status: '200 OK', lines: [[['조회', 'k'], [' 카드 사용내역 {', 't']], [['  카드사: ', 't'], ['"전체"', 's']], [['  기간: ', 't'], ['"2026-12"', 's']], [['}', 't']]] },
      front: { kind: 'list', title: '카드 사용내역', icon: 'i-tabler-credit-card', badge: '카드사 13곳', rows: [{ label: '클라우드 이용료', sub: '법인카드 · 승인', value: '330,000' }, { label: '사무용품 구매', sub: '법인카드 · 매입', value: '48,000' }, { label: '교통비', sub: '법인카드 · 승인', value: '18,400' }] }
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
      label: '바로빌 API로 여러 은행의 입출금 내역을 한곳에 모은 모습',
      back: { kind: 'code', title: 'BAROBILL API', status: '200 OK', lines: [[['조회', 'k'], [' 입출금 내역 {', 't']], [['  은행: ', 't'], ['"전체"', 's']], [['  기간: ', 't'], ['"오늘"', 's']], [['}', 't']]] },
      front: { kind: 'list', title: '입출금 내역', icon: 'i-tabler-building-bank', badge: '은행 21곳', rows: [{ label: '(주)한빛유통', sub: '입금', value: '+1,100,000' }, { label: '임대료', sub: '출금', value: '-1,500,000' }, { label: '그린푸드', sub: '입금', value: '+352,000' }] }
    },
    cards: [
      { title: '무통장 입금 확인 및 주문 처리', scene: {
        label: '입금 내역을 확인해 주문을 바로 처리하는 모습',
        back: { kind: 'list', window: '주문 관리', windowIcon: 'i-tabler-shopping-cart', rows: [{ label: 'ORD-1211-08 · 김바로', value: '58,000원', tag: '입금 확인', tone: ok, on: true }, { label: 'ORD-1211-07 · 이하나', value: '32,000원', tag: '입금 대기', tone: 'muted' }, { label: 'ORD-1211-06 · 박누리', value: '120,000원', tag: '입금 확인', tone: ok }] },
        front: { kind: 'status', title: '입금 확인 · 주문 처리 완료', sub: '은행 접속 없이 자동 확인' } } },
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
      label: '바로빌 API로 거래처의 사업자 상태를 확인한 모습', seal: true,
      back: { kind: 'code', title: 'BAROBILL API', status: '200 OK', lines: [[['조회', 'k'], [' 사업자 상태 {', 't']], [['  사업자번호: ', 't'], ['"123-45-*****"', 's']], [['}', 't']]] },
      front: { kind: 'verify', title: '사업자 상태', icon: 'i-tabler-id-badge-2', inputs: [['사업자번호', '123-45-*****'], ['상호', '(주)한빛유통']], result: '계속사업자', detail: '일반과세자' }
    },
    cards: [
      { title: '세금계산서 발급 전 사업자 상태 확인', scene: {
        label: '세금계산서를 발급하기 전에 거래처의 휴·폐업 여부를 확인하는 모습',
        back: { kind: 'doc', title: '세금계산서 작성', icon: 'i-tabler-file-invoice', fields: [['공급받는자', '(주)한빛유통'], ['사업자번호', '123-45-*****']], total: ['합계금액', '1,100,000원'] },
        front: { kind: 'verify', title: '발급 전 확인', icon: 'i-tabler-id-badge-2', result: '정상 사업자 · 발급 가능', detail: '계속사업자 · 일반과세자' } } },
      { title: '기존 거래처 사업자 상태 관리', scene: {
        label: '여러 거래처의 사업자 상태를 한 번에 점검하는 모습',
        back: { kind: 'list', window: '거래처 관리', windowIcon: 'i-tabler-users', rows: [{ label: '(주)한빛유통', sub: '일반과세자', tag: '계속', tone: ok }, { label: '그린푸드', sub: '간이과세자', tag: '계속', tone: ok }, { label: '새봄인쇄', sub: '일반과세자', tag: '휴업', tone: warn }, { label: '오름물산', sub: '일반과세자', tag: '폐업', tone: warn }] },
        front: { kind: 'status', title: '휴·폐업 거래처 2곳', sub: '거래 전에 상태를 확인하세요', icon: 'i-tabler-alert-circle-filled', tone: warn } } },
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
      label: '바로빌 API로 고객에게 안내 문자를 보낸 모습',
      back: { kind: 'code', title: 'BAROBILL API', status: '200 OK', lines: [[['전송', 'k'], [' 문자 {', 't']], [['  받는 사람: ', 't'], ['"010-****-5678"', 's']], [['  내용: ', 't'], ['"주문하신 상품이 출발했어요"', 's']], [['}', 't']]] },
      front: { kind: 'phone', kind2: '문자 메시지', sender: '바로상사', text: '[바로상사] 주문하신 상품이 출발했어요.\n도착 예정일: 12월 12일' },
      chip: { label: '전송 완료' }
    },
    cards: [
      { title: '고객 안내 문자 자동 발송', scene: {
        label: '주문·배송 상태가 바뀌면 안내 문자가 자동으로 나가는 모습',
        back: { kind: 'list', window: '주문 관리', windowIcon: 'i-tabler-shopping-cart', rows: [{ label: 'ORD-1211-08 · 김바로', tag: '배송 시작', tone: ok, on: true }, { label: 'ORD-1211-07 · 이하나', tag: '결제 완료', tone: 'muted' }, { label: 'ORD-1211-06 · 박누리', tag: '배송 완료', tone: 'muted' }] },
        front: { kind: 'phone', kind2: '문자 메시지', sender: '바로상사', text: '[바로상사] 김바로님, 주문하신 상품이 출발했어요.' } } },
      { title: '여러 고객에게 한 번에 문자 발송', scene: {
        label: '공지 문자를 여러 고객에게 한 번에 보내는 모습',
        back: { kind: 'list', window: '문자 발송', windowIcon: 'i-tabler-message-2', title: '받는 사람', badge: '1,250명', rows: [{ label: '김바로', sub: '010-****-5678', check: true }, { label: '이하나', sub: '010-****-2231', check: true }, { label: '박누리', sub: '010-****-9014', check: true }], action: '한 번에 보내기' },
        front: { kind: 'status', title: '대량 발송 완료', sub: '전송 결과까지 한 화면에서 확인', icon: 'i-tabler-send' } } },
      { title: '원하는 날짜와 시간에 예약 발송', scene: {
        label: '납부기한 안내 문자를 원하는 날짜에 예약해 두는 모습',
        back: { kind: 'calendar', day: 15, note: '12월 15일 오전 10:00 예약' },
        front: { kind: 'phone', kind2: '예약 문자', sender: '바로상사', text: '[바로상사] 이번 달 이용료 납부기한은 12월 20일입니다.', time: '12.15 오전 10:00' } } }
    ],
    embed: { item: '문자 발송', icon: 'i-tabler-message-2', title: '안내 문자 보내기', fields: [['받는 사람', '010-****-5678'], ['내용', '주문하신 상품이 출발했어요']], button: '보내기' },
    resell: '문자 전송'
  },
  {
    code: '1-8', name: '카카오 메시지 전송', slug: 'kakao',
    hero: {
      label: '바로빌 API로 고객에게 알림톡을 보낸 모습',
      back: { kind: 'code', title: 'BAROBILL API', status: '200 OK', lines: [[['전송', 'k'], [' 알림톡 {', 't']], [['  받는 사람: ', 't'], ['"010-****-5678"', 's']], [['  템플릿: ', 't'], ['"주문 완료 안내"', 's']], [['}', 't']]] },
      front: { kind: 'phone', kind2: '알림톡', sender: '바로상사', title: '주문 완료 안내', text: '김바로님, 주문이 완료되었어요.\n주문번호: ORD-1211-08', button: '주문 확인하기' },
      chip: { label: '전송 완료' }
    },
    cards: [
      { title: '거래 및 결제 안내 자동 발송', scene: {
        label: '결제가 끝나면 결제 안내 알림톡이 자동으로 나가는 모습',
        back: { kind: 'list', window: '주문 관리', windowIcon: 'i-tabler-shopping-cart', rows: [{ label: 'ORD-1211-08 · 김바로', value: '58,000원', tag: '결제 완료', tone: ok, on: true }, { label: 'ORD-1211-07 · 이하나', value: '32,000원', tag: '배송 중', tone: 'muted' }, { label: 'ORD-1211-06 · 박누리', value: '120,000원', tag: '배송 완료', tone: 'muted' }] },
        front: { kind: 'phone', kind2: '알림톡', sender: '바로상사', title: '결제 완료 안내', text: '결제 금액: 58,000원\n결제 수단: 신용카드', button: '주문 내역 보기' } } },
      { title: '예약 및 일정 안내 자동 발송', scene: {
        label: '예약이 확정되면 일정 안내 알림톡이 나가는 모습',
        back: { kind: 'calendar', day: 18, note: '12월 18일 오후 2:00 방문 예약' },
        front: { kind: 'phone', kind2: '알림톡', sender: '바로클리닉', title: '예약 확정 안내', text: '방문 일시: 12월 18일 오후 2:00\n장소: 바로클리닉 본점', button: '예약 변경하기' } } },
      { title: '고객 혜택 및 이벤트 안내', scene: {
        label: '쿠폰과 이벤트 소식을 이미지와 버튼이 있는 브랜드톡으로 보내는 모습',
        back: { kind: 'list', window: '마케팅 메시지', windowIcon: 'i-tabler-speakerphone', title: '12월 캠페인', rows: [{ label: '연말 감사 쿠폰', sub: '브랜드톡 · 이미지형', tag: '발송 중', tone: ok, on: true }, { label: '신규 회원 혜택', sub: '브랜드톡 · 버튼형', tag: '예약', tone: 'muted' }] },
        front: { kind: 'phone', kind2: '브랜드톡', sender: '바로상사', title: '연말 감사 쿠폰 도착', text: '전 상품 10% 할인 쿠폰을 드려요.', button: '쿠폰 받기', image: true } } }
    ],
    embed: { item: '알림톡', icon: 'i-tabler-message-chatbot', title: '알림톡 보내기', fields: [['템플릿', '주문 완료 안내'], ['받는 사람', '010-****-5678']], button: '보내기' },
    resell: '카카오 메시지 전송'
  },
  {
    code: '1-9', name: '팩스 전송', slug: 'fax',
    hero: {
      label: '바로빌 API로 팩스기기 없이 문서를 팩스로 보낸 모습',
      back: { kind: 'code', title: 'BAROBILL API', status: '200 OK', lines: [[['전송', 'k'], [' 팩스 {', 't']], [['  받는 번호: ', 't'], ['"02-***-1234"', 's']], [['  파일: ', 't'], ['"발주서.pdf"', 's']], [['}', 't']]] },
      front: { kind: 'doc', title: '발주서', icon: 'i-tabler-file-text', fields: [['받는 곳', '(주)한빛유통'], ['받는 번호', '02-***-1234'], ['페이지', '2장'], ['보낸 시각', '12.11 10:24']] },
      chip: { label: '팩스 전송 완료' }
    },
    cards: [
      { title: '각종 신청서 및 증빙서류 제출', scene: {
        label: '신청서와 증빙서류를 출력 없이 팩스로 제출하는 모습',
        back: { kind: 'list', window: '제출 서류', windowIcon: 'i-tabler-files', rows: [{ label: '보험금 청구서', sub: 'PDF · 3장', check: true, on: true }, { label: '진단서 사본', sub: 'PDF · 1장', check: true }, { label: '통장 사본', sub: 'PDF · 1장', check: true }], action: '팩스로 제출' },
        front: { kind: 'status', title: '팩스 제출 완료', sub: '출력 없이 우리 시스템에서 바로', icon: 'i-tabler-printer-off' } } },
      { title: '거래처 업무 문서 발송', scene: {
        label: '계약서·발주서·거래명세서를 거래처에 팩스로 보내는 모습',
        back: { kind: 'list', window: '거래처 문서', windowIcon: 'i-tabler-folder', rows: [{ label: '거래명세서_12월.pdf', sub: '(주)한빛유통', on: true }, { label: '발주서_1211.pdf', sub: '그린푸드' }, { label: '계약서_갱신.pdf', sub: '(주)누리테크' }] },
        front: { kind: 'doc', title: '거래명세서', icon: 'i-tabler-file-text', fields: [['받는 곳', '(주)한빛유통'], ['받는 번호', '02-***-1234']] },
        chip: { label: '전송 완료' } } },
      { title: '여러 거래처·기관에 일괄 발송', scene: {
        label: '같은 문서를 여러 수신처에 한 번에 보내고 결과를 확인하는 모습',
        back: { kind: 'doc', title: '연말 휴무 안내문', icon: 'i-tabler-file-text', fields: [['보내는 곳', '(주)바로상사'], ['페이지', '1장']] },
        front: { kind: 'list', title: '수신처 전송 결과', rows: [{ label: '(주)한빛유통', sub: '02-***-1234', tag: '성공', tone: ok }, { label: '그린푸드', sub: '031-***-5678', tag: '성공', tone: ok }, { label: '오름물산', sub: '051-***-9012', tag: '성공', tone: ok }] } } }
    ],
    embed: { item: '팩스 발송', icon: 'i-tabler-printer', title: '팩스 보내기', fields: [['받는 번호', '02-***-1234'], ['파일', '발주서.pdf']], button: '보내기' },
    resell: '팩스 전송'
  },
  {
    code: '1-10', name: '예금주 성명 조회', slug: 'account-holder',
    hero: {
      label: '바로빌 API로 계좌의 예금주 이름을 확인한 모습',
      back: { kind: 'code', title: 'BAROBILL API', status: '200 OK', lines: [[['조회', 'k'], [' 예금주 {', 't']], [['  은행: ', 't'], ['"바로은행"', 's']], [['  계좌번호: ', 't'], ['"110-***-123456"', 's']], [['}', 't']]] },
      front: { kind: 'verify', title: '예금주 확인', icon: 'i-tabler-user-check', inputs: [['은행', '바로은행'], ['계좌번호', '110-***-123456']], result: '예금주 (주)한빛유통', detail: '거래처명과 일치' }
    },
    cards: [
      { title: '거래처 계좌를 등록할 때', scene: {
        label: '거래처 계좌를 등록할 때 예금주가 다르면 등록을 보류하는 모습',
        back: { kind: 'form', window: '거래처 등록', windowIcon: 'i-tabler-users', title: '계좌 정보', fields: [['거래처명', '(주)한빛유통'], ['계좌', '바로은행 110-***-123456']], button: '등록하기' },
        front: { kind: 'verify', title: '예금주 확인', icon: 'i-tabler-user-check', result: '예금주 불일치 · 등록 보류', detail: '조회된 예금주: 한빛상회', tone: warn } } },
      { title: '입점사·기사의 정산 계좌를 받을 때', scene: {
        label: '정산 계좌를 받을 때 가입자 이름과 예금주가 같은지 확인하는 모습',
        back: { kind: 'form', window: '정산 계좌 등록', windowIcon: 'i-tabler-wallet', title: '정산 받을 계좌', fields: [['가입자', '김바로'], ['계좌', '바로은행 110-***-987654']], button: '저장하기' },
        front: { kind: 'verify', title: '예금주 확인', icon: 'i-tabler-user-check', result: '가입자 이름과 일치', detail: '통장 사본 없이 확인 완료' } } },
      { title: '거래처에 대금을 보내기 직전', scene: {
        label: '송금 화면에서 예금주명을 확인한 뒤 대금을 보내는 모습',
        back: { kind: 'form', window: '대금 송금', windowIcon: 'i-tabler-send', title: '송금 정보', fields: [['받는 계좌', '바로은행 110-***-123456'], ['금액', '1,100,000원']], button: '송금하기' },
        front: { kind: 'verify', title: '송금 전 확인', icon: 'i-tabler-user-check', result: '예금주 (주)한빛유통', detail: '확인 후 송금하세요' } } }
    ],
    embed: { item: '계좌 확인', icon: 'i-tabler-user-check', title: '예금주 조회', fields: [['은행', '바로은행'], ['계좌번호', '110-***-123456']], button: '조회하기' },
    resell: '예금주 성명 조회'
  },
  {
    code: '1-11', name: '제3자세금계산서발급사실조회', slug: 'third-party-issuance',
    hero: {
      label: '바로빌 API로 세금계산서가 국세청에 발행됐는지 확인한 모습', seal: true,
      back: { kind: 'code', title: 'BAROBILL API', status: '200 OK', lines: [[['조회', 'k'], [' 발급사실 {', 't']], [['  승인번호: ', 't'], ['"20261211-****"', 's']], [['  공급가액: ', 't'], ['1000000', 'n']], [['}', 't']]] },
      front: { kind: 'verify', title: '발급사실 조회', icon: 'i-tabler-file-search', inputs: [['승인번호', '20261211-****'], ['공급가액', '1,000,000원']], result: '국세청 발행 확인', detail: '작성일자 2026.12.11' }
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
      label: '바로빌 API로 거래명세서를 보내고 거래처 승인까지 받은 모습',
      back: { kind: 'code', title: 'BAROBILL API', status: '200 OK', lines: [[['발행', 'k'], [' 거래명세서 {', 't']], [['  받는 곳: ', 't'], ['"(주)한빛유통"', 's']], [['  합계금액: ', 't'], ['1100000', 'n']], [['}', 't']]] },
      front: { kind: 'doc', title: '거래명세서', icon: 'i-tabler-file-certificate', fields: [['보낸 곳', '(주)바로상사'], ['받는 곳', '(주)한빛유통'], ['품목', '사무용 의자 외 2건'], ['납품일', '2026.12.11']], total: ['합계금액', '1,100,000원'] },
      chip: { label: '거래처 승인 완료' }
    },
    cards: [
      { title: '납품할 때마다 거래명세서를 보내고 확인받을 때', scene: {
        label: '납품 건마다 거래명세서를 전자문서로 보내고 거래처 승인을 받는 모습',
        back: { kind: 'list', window: '납품 관리', windowIcon: 'i-tabler-truck-delivery', rows: [{ label: '12.11 · (주)한빛유통', value: '1,100,000', tag: '승인', tone: ok, on: true }, { label: '12.10 · 그린푸드', value: '352,000', tag: '승인 대기', tone: 'muted' }, { label: '12.09 · 오름물산', value: '880,000', tag: '승인', tone: ok }] },
        front: { kind: 'doc', title: '거래명세서', icon: 'i-tabler-file-certificate', fields: [['받는 곳', '(주)한빛유통'], ['납품일', '2026.12.11']], total: ['합계금액', '1,100,000원'] },
        chip: { label: '거래처 승인' } } },
      { title: '대금을 받기 전에 청구서를 보낼 때', scene: {
        label: '통장 사본을 붙인 청구서를 보내고 거래처가 열어 봤는지 확인하는 모습',
        back: { kind: 'doc', title: '청구서', icon: 'i-tabler-file-dollar', badge: '통장 사본 첨부', fields: [['받는 곳', '(주)한빛유통'], ['납부기한', '2026.12.20']], total: ['청구금액', '1,100,000원'] },
        front: { kind: 'status', title: '거래처가 열람했어요', sub: '12.11 오후 2:14 · (주)한빛유통', icon: 'i-tabler-eye-check' } } },
      { title: '거래 전에 견적서·발주서를 주고받을 때', scene: {
        label: '견적서와 발주서를 보내고 승인받는 일까지 한곳에서 하는 모습',
        back: { kind: 'list', window: '거래 문서', windowIcon: 'i-tabler-files', rows: [{ label: '견적서 · (주)누리테크', sub: '12.11 발송', tag: '승인', tone: ok, on: true }, { label: '발주서 · 그린푸드', sub: '12.10 발송', tag: '승인 대기', tone: 'muted' }, { label: '견적서 · 오름물산', sub: '12.09 발송', tag: '승인', tone: ok }] },
        front: { kind: 'doc', title: '견적서', icon: 'i-tabler-file-text', fields: [['받는 곳', '(주)누리테크'], ['유효기간', '2026.12.31']], total: ['견적금액', '2,420,000원'] },
        chip: { label: '승인 완료' } } }
    ],
    embed: { item: '전자문서', icon: 'i-tabler-file-certificate', title: '거래명세서 보내기', fields: [['받는 곳', '(주)한빛유통'], ['합계금액', '1,100,000원']], button: '보내기' },
    resell: '전자문서'
  }
]
