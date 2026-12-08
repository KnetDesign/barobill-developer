/**
 * 시안 v2(Figma 561:6) '제작 · 이미지 박스' 슬롯 — 상품 1-2~1-12 활용 사례 카드.
 * 카드 문구(label·title·desc)는 시안 v2 원문 그대로. 여기서 고치지 않는다.
 * scene = 그래픽 구성. 8가지 장면 원형(LabSlotScene)을 조합해 모든 상품이 같은 문법으로 보이게 한다.
 * 그래픽에는 고객명·금액·건수 같은 구체 값을 그리지 않는다(지어내지 않음). 1,000곳처럼 원문에 있는 값만 쓴다.
 */
import type { ScenarioScreen } from './products'

export type SlotScene =
  /** 우리 시스템 화면 안의 강조 행 + 실행 버튼 + 결과 토스트 */
  | { t: 'window'; tab: string; action: string; toast: string; cols?: string[] }
  /** 휴대폰 메시지 — 발송 계기 칩 · 예약 시각 · 템플릿 변수 · 이미지/버튼 */
  | { t: 'phone'; kind: '문자' | '알림톡' | '브랜드톡'; trigger: string; vars?: string[]; schedule?: boolean; image?: boolean }
  /** 하나를 여러 곳으로 — 대상마다 결과 표시 */
  | { t: 'fanout'; source: string; icon: string; targets: string[]; foot: string }
  /** 두 자료를 줄 맞춰 대조 — 어긋난 줄만 강조 */
  | { t: 'match'; left: string; right: string; result: string; single?: boolean }
  /** 목록 일괄 조회 — 상태가 다른 줄만 강조 */
  | { t: 'status'; title: string; ok: string; flag: string; foot: string }
  /** 실행 직전 확인 — 입력 → 조회 → 통과(또는 보류) */
  | { t: 'gate'; input: string; check: string; result: string; block?: boolean }
  /** 여러 출처를 한 화면으로 */
  | { t: 'hub'; sources: string[]; target: string; icon: string }
  /** 전자 문서 + 첨부 + 상태 도장 */
  | { t: 'doc'; title: string; stamp: string; attach?: string; steps?: string[]; look?: 'table' | 'mail' }

export interface SlotCard {
  label: string
  title: string
  desc: string
  to?: string
  scene?: SlotScene
  /** 공통 카드(자사 서비스에 넣기 · 재판매) — LabScenarioScreen 재사용 */
  screen?: ScenarioScreen
  /** embed 화면 안에 들어가는 기능 이름 */
  module?: string
}

const embed = (module: string): SlotCard => ({ label: '자사 서비스에 넣기', title: 'ERP·SaaS 서비스에 기능 탑재', desc: '고객사는 우리 서비스 안에서 업무를 끝냅니다. 회원사로 등록해 고객사별로 이용합니다.', to: '/solutions/platform', screen: 'embed', module })
const resell: SlotCard = { label: '재판매·리셀', title: '마진을 붙여 수익화', desc: '판매가를 직접 정해 차액을 받거나, 정해진 요율로 매월 정산받습니다.', to: '/solutions/resell', screen: 'resell' }

export const slots: Record<string, { no: string; name: string; figma: string; cards: SlotCard[] }> = {
  'cash-receipt': {
    no: '1-2', name: '현금영수증 발행', figma: '567',
    cards: [
      { label: '현금 매출', title: '자사 주문 시스템에서 현금 매출이 생길 때', desc: '입금을 확인할 때마다 따로 발급하던 현금영수증을, 주문 시스템에서 바로 발행합니다.', scene: { t: 'window', tab: '주문 관리', action: '현금영수증 발행', toast: '국세청 전송 완료' } },
      { label: '판매자·가맹점 명의 발행', title: '자사 플랫폼에서 판매자·가맹점 명의로 발급할 때', desc: '판매자·가맹점마다 따로 챙기던 현금영수증을, 플랫폼에서 각자 이름으로 발행합니다.', scene: { t: 'fanout', source: '우리 플랫폼', icon: 'i-tabler-building-store', targets: ['판매자 A 명의', '판매자 B 명의', '가맹점 C 명의'], foot: '각자 이름으로 발행' } },
      embed('현금영수증 발행'), resell
    ]
  },
  hometax: {
    no: '1-3', name: '홈택스 매입매출조회', figma: '570',
    cards: [
      { label: '자료 수집', title: '자사 ERP·사내 시스템에 매입·매출 자료를 모을 때', desc: '홈택스 엑셀을 내려받아 장부에 옮겨 적던 매입·매출 자료를, 자사 시스템에서 바로 받습니다.', scene: { t: 'hub', sources: ['매입', '매출'], target: '우리 ERP', icon: 'i-tabler-building-community' } },
      { label: '지급·출고 확인', title: '발행을 확인하고 대금 지급·출고를 진행할 때', desc: '발행이 확인된 건만 지급·출고 목록에 올려, 확인 없이 돈이 나가는 일을 줄입니다.', scene: { t: 'gate', input: '거래처 세금계산서', check: '홈택스 발행 확인', result: '지급·출고 목록에 추가' } },
      { label: '부가세 신고', title: '부가세 신고·월말 마감 자료를 맞출 때', desc: '신고 기간의 매입·매출을 한 번에 모아, 장부와 어긋난 건만 골라 봅니다.', scene: { t: 'match', left: '우리 장부', right: '홈택스 매입·매출', result: '어긋난 건만 표시' } },
      embed('매입·매출 조회'), resell
    ]
  },
  card: {
    no: '1-4', name: '카드 통합 조회', figma: '571',
    cards: [
      { label: '지출결의', title: '카드 사용 내역으로 지출결의서를 작성할 때', desc: '영수증을 스캔해 첨부하던 일 없이, 법인카드 사용분을 지출결의에 불러옵니다.', scene: { t: 'window', tab: '지출결의서', action: '카드 내역 불러오기', toast: '법인카드 사용분 불러옴' } },
      { label: '월말 마감', title: '월말에 카드 전표를 마감할 때', desc: '여러 카드사의 내역을 우리 시스템에서 확인하고, 카드 전표와 대조해 월말 마감에 활용할 수 있습니다.', scene: { t: 'match', left: '카드 전표', right: '카드사 내역', result: '대조 후 월말 마감' } },
      { label: '카드 통합 관리', title: '부서·지점의 카드 내역을 한곳에서 확인할 때', desc: '여러 부서와 지점에서 쓰는 카드 내역을 한 화면에서 확인할 수 있습니다.', scene: { t: 'hub', sources: ['본사', '부서', '지점'], target: '카드 내역 한 화면', icon: 'i-tabler-credit-card' } },
      embed('카드 내역 조회'), resell
    ]
  },
  'bank-account': {
    no: '1-5', name: '계좌 통합 조회', figma: '575',
    cards: [
      { label: '입금 확인', title: '무통장 입금으로 주문을 확정할 때', desc: '인터넷뱅킹에서 확인하던 입금을 정한 주기로 받아, 주문 시스템에서 확정합니다.', scene: { t: 'window', tab: '주문 관리', action: '주문 확정', toast: '입금 내역 수신' } },
      { label: '전표 작성', title: '계좌 거래내역으로 전표를 작성할 때', desc: '은행에서 내려받아 옮기던 거래내역을 잔액·적요까지 받아, ERP·장부에 바로 씁니다.', scene: { t: 'window', tab: 'ERP 전표', action: '전표 작성', toast: '거래내역 반영', cols: ['거래일', '적요', '잔액'] } },
      { label: '수납 대조', title: '청구한 금액과 실제 입금액을 맞춰볼 때', desc: '관리비·거래처 대금의 청구 내역을 실제 입금 내역과 대조해, 미수금을 확인하는 데 활용할 수 있습니다.', scene: { t: 'match', left: '청구 내역', right: '입금 내역', result: '미수금 확인' } },
      embed('계좌 내역 조회'), resell
    ]
  },
  'business-status': {
    no: '1-6', name: '사업자등록상태조회', figma: '578',
    cards: [
      { label: '발행 직전 확인', title: '자사 ERP에서 세금계산서를 발행하기 직전', desc: '폐업한 거래처로 발행한 뒤 수정발행하던 일을, 발행 전에 확인해 줄입니다.', scene: { t: 'gate', input: '거래처 사업자번호', check: '사업자 상태 조회', result: '폐업 · 발행 전 확인', block: true } },
      { label: '거래처 점검', title: '월말·결산 때 거래처 목록을 한 번에 점검할 때', desc: '거래처 목록을 한 번에 조회해, 상태가 바뀐 곳만 골라 확인합니다.', scene: { t: 'status', title: '거래처 목록', ok: '계속', flag: '상태 변경', foot: '바뀐 곳만 골라 확인' } },
      { label: '회원 가입', title: '자사 서비스에 거래처·기업 회원을 등록할 때', desc: '기업회원이 가입할 때 사업자 상태를 확인합니다.', scene: { t: 'gate', input: '기업회원 사업자번호', check: '사업자 상태 확인', result: '가입 진행' } },
      embed('사업자 상태 조회'), resell
    ]
  },
  sms: {
    no: '1-7', name: '문자 전송', figma: '580',
    cards: [
      { label: '발행·주문 안내', title: '주문·발행 내용을 고객에게 알릴 때', desc: '주문이 확정되거나 세금계산서가 발행되면 우리 시스템에서 안내 문자를 보내도록 연동할 수 있습니다.', scene: { t: 'phone', kind: '문자', trigger: '주문 확정 · 발행' } },
      { label: '대량 발송', title: '여러 고객에게 한 번에 안내할 때', desc: '공지나 만료 안내처럼 같은 내용을 여러 고객에게 한 번의 요청으로 보냅니다.', scene: { t: 'fanout', source: '안내 문자', icon: 'i-tabler-message', targets: ['고객', '고객', '고객'], foot: '한 번의 요청으로 발송' } },
      { label: '예약 발송', title: '정해진 날짜·시각에 맞춰 안내할 때', desc: '예약일 전날 알림이나 납부 기한 안내를 원하는 시각에 보내도록 미리 예약합니다.', scene: { t: 'phone', kind: '문자', trigger: '예약 발송', schedule: true } },
      embed('문자 발송'), resell
    ]
  },
  kakao: {
    no: '1-8', name: '카카오 메시지 전송', figma: '583',
    cards: [
      { label: '발행 결과 안내', title: '증빙 발행 결과를 알릴 때', desc: '세금계산서나 현금영수증을 발행하면 발행 결과를 거래처와 고객에게 알림톡으로 알립니다.', scene: { t: 'phone', kind: '알림톡', trigger: '증빙 발행 완료' } },
      { label: '예약·일정 안내', title: '예약·일정을 고객에게 알릴 때', desc: '예약이 잡히거나 바뀌면, 고객 이름과 일시를 채운 알림톡이 자동으로 나갑니다.', scene: { t: 'phone', kind: '알림톡', trigger: '예약 확정 · 변경', vars: ['#{고객명}', '#{일시}'] } },
      { label: '혜택·이벤트 안내', title: '채널 친구에게 혜택을 알릴 때', desc: '할인·이벤트 소식을 이미지와 버튼을 담은 브랜드톡으로 채널 친구에게 보냅니다.', scene: { t: 'phone', kind: '브랜드톡', trigger: '채널 친구', image: true } },
      embed('알림톡 발송'), resell
    ]
  },
  fax: {
    no: '1-9', name: '팩스 전송', figma: '588',
    cards: [
      { label: '보험 청구', title: '보험금 청구 서류를 보험사에 보낼 때', desc: '청구서와 증빙 파일을 한 건으로 묶어 보내고, 몇 장이 들어갔는지 바로 확인합니다.', scene: { t: 'doc', title: '보험금 청구서', attach: '증빙 파일', stamp: '한 건으로 전송 · 장수 확인' } },
      { label: '거래처 발송', title: '거래처에 계약서·발주서를 보낼 때', desc: 'ERP에서 만든 서류를 출력하지 않고 거래처 팩스로 바로 보냅니다.', scene: { t: 'window', tab: 'ERP · 발주서', action: '팩스 보내기', toast: '거래처 팩스로 전송' } },
      { label: '여러 곳에 발송', title: '같은 공문을 여러 기관에 보낼 때', desc: '한 번 요청으로 최대 1,000곳에 보내고, 곳마다 결과를 따로 확인합니다.', scene: { t: 'fanout', source: '공문', icon: 'i-tabler-printer', targets: ['기관', '기관', '기관'], foot: '최대 1,000곳 · 곳마다 결과 확인' } },
      embed('팩스 발송'), resell
    ]
  },
  'account-holder': {
    no: '1-10', name: '예금주 성명 조회', figma: '591',
    cards: [
      { label: '거래처 등록', title: '거래처 계좌를 등록할 때', desc: '받은 계좌의 예금주명을 확인해, 거래처명과 다르면 등록을 보류합니다.', scene: { t: 'gate', input: '거래처 계좌', check: '예금주명 확인', result: '거래처명과 다름 · 등록 보류', block: true } },
      { label: '정산 계좌', title: '입점사·기사의 정산 계좌를 받을 때', desc: '통장 사본을 눈으로 보던 일 없이, 가입자 이름과 예금주가 같은지 확인합니다.', scene: { t: 'match', left: '가입자 이름', right: '예금주', result: '같은지 확인', single: true } },
      { label: '송금 직전', title: '거래처에 대금을 보내기 직전', desc: '계좌번호를 눈으로 다시 보지 않고, 송금 화면에서 예금주명을 확인한 뒤 보냅니다.', scene: { t: 'gate', input: '받는 계좌', check: '예금주명 확인', result: '보내기' } },
      embed('예금주 조회'), resell
    ]
  },
  'third-party-tax': {
    no: '1-11', name: '제3자세금계산서발급사실조회', figma: '593',
    cards: [
      { label: '선정산·대출 심사', title: '선정산·팩토링·대출을 심사할 때', desc: '신청 채권의 세금계산서를 100건씩 한 번에 조회해, 국세청 발행이 확인된 건만 지급·대출합니다.', scene: { t: 'status', title: '신청 채권 세금계산서', ok: '발행 확인', flag: '미확인', foot: '100건씩 한 번에 조회' } },
      { label: '입찰·협력사 등록', title: '입찰·협력사 등록 서류를 검토할 때', desc: '참가 업체가 실적 증빙으로 낸 세금계산서를 한 번에 조회해, 발행이 확인된 건만 접수합니다.', scene: { t: 'gate', input: '실적 증빙 세금계산서', check: '국세청 발행 조회', result: '확인된 건만 접수' } },
      { label: '회계감사', title: '회계감사에서 매출을 확인할 때', desc: '수동으로 확인하던 매출 세금계산서를 전체 조회해, 발행 여부와 발행일자를 감사 기록에 남깁니다.', scene: { t: 'doc', title: '감사 기록', stamp: '발행 여부 · 발행일자 기록', steps: ['발행 여부', '발행일자'] } }
    ]
  },
  'e-document': {
    no: '1-12', name: '전자문서', figma: '595',
    cards: [
      { label: '거래명세서', title: '납품할 때마다 거래명세서를 보내고 확인받을 때', desc: '종이·팩스로 주고받던 거래명세서를 전자문서로 보내고, 거래처의 승인까지 문서에서 확인합니다.', scene: { t: 'doc', title: '거래명세서', stamp: '거래처 승인', look: 'table' } },
      { label: '청구서', title: '대금을 받기 전에 청구서를 보낼 때', desc: '청구서에 통장 사본을 붙여 보내고, 거래처가 열어 봤는지 확인합니다.', scene: { t: 'doc', title: '청구서', attach: '통장 사본', stamp: '열람 확인', look: 'mail' } },
      { label: '견적서·발주서', title: '거래 전에 견적서·발주서를 주고받을 때', desc: '메일로 주고받던 견적서·발주서를, 보내고 승인받는 일까지 한곳에서 처리합니다.', scene: { t: 'doc', title: '견적서 · 발주서', stamp: '승인 완료', steps: ['보내기', '승인'] } },
      embed('전자문서 발송'), resell
    ]
  }
}
