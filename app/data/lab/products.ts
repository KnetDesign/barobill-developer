/**
 * Product Data — 상품 상세 템플릿(T1)이 읽는 재료.
 * 출처: docs/wireframe/PRODUCT.md (화면설계서 원문 verbatim). 카피를 여기서 고치지 않는다 — 원본(화면설계서)을 고친다.
 * 'TBD' = 화면설계서상 미확정 값. 시안에서는 점선 자리로 표시한다(가짜 값 금지).
 */
export type ProductType = '발행' | '조회' | '발송' | '검증' | '구축형'
export const TBD = 'TBD' as const

/** 상품 그래픽의 변동 요소 — 고정 스타일(컨셉별 graphic recipe)은 바꾸지 않고 이것만 바꾼다 */
/** 기능 카드 상단 '기능 화면' 종류 — LabFeatureScreen이 같은 그래픽 문법으로 그린다 */
/** 활용 사례 카드 그래픽(시안 v2 'REF-088~092') — LabScenarioScreen */
export type ScenarioScreen = 'order' | 'monthly' | 'reverse' | 'embed' | 'resell'

export type FeatureScreen = 'issue' | 'reverse' | 'consign' | 'approval' | 'bulk' | 'overseas'

export interface GraphicSubject {
  /** 표현 대상: 왼쪽 → 오른쪽으로 흐르는 처리 단계 */
  flow: { label: string; sub?: string; icon: string }[]
  /** 가운데 문서/화면 목업의 제목과 상태 칩 */
  doc: { title: string; status: string; rows: string[] }
  /** 핵심 메시지(그래픽 대체 텍스트) */
  message: string
}

export interface ProductDetail {
  slug: string
  no: string
  name: string
  type: ProductType
  route: string
  breadcrumb: string
  hero: { h1: [string, string]; lead: string; definition: string; facts: string[] }
  pillars: { title: string; body: string; link?: string }[]
  scenarios: { label?: string; title: string; desc?: string; flow?: string[]; to?: string; screen?: ScenarioScreen }[]
  scenarioMode: 'tabs' | 'cards' | 'gallery'
  features: { title: string; desc?: string; visual?: boolean; screen?: FeatureScreen }[]
  specs: [string, string][]
  security: { title: string; desc: string; tbd?: boolean }[]
  steps: { title: string; desc?: string }[]
  stepsTitle: string
  stuck?: { label: string; link: string }[]
  stuckNote?: string
  related: { name: string; desc: string; to: string }[]
  faq: [string, string][]
  graphic: GraphicSubject
}

const securityIssue = [
  { title: '인증정보 보관', desc: '등록한 공동인증서 보관 방식', tbd: true },
  { title: '통신 암호화', desc: '우리 시스템 ↔ 바로빌 구간', tbd: true },
  { title: 'DB 암호화', desc: '저장 데이터 암호화', tbd: true },
  { title: '인프라', desc: 'AWS 서울 리전에서 운영하고, 내부망 분리와 접근 통제로 서버를 보호합니다' }
]

export const products: Record<string, ProductDetail> = {
  'tax-invoice': {
    slug: 'tax-invoice',
    no: '1-1',
    name: '전자세금계산서 API',
    type: '발행',
    route: '/api/tax-invoice',
    breadcrumb: 'API 소개 › API 상품 소개 › 발행',
    hero: {
      h1: ['주문·청구 시스템에서', '전자세금계산서를 바로 발행하세요'],
      lead: '정발행·역발행·위수탁 발행과 국세청 전송까지 한 번의 연동으로 처리합니다.',
      definition: '바로빌 전자세금계산서 API는 기업의 주문·청구 시스템에서 전자세금계산서를 정발행·역발행·위수탁 발행하고 국세청에 전송하는 API입니다. 발행 건당 과금하며 월 기본료는 없습니다.',
      facts: ['전자세금계산서 국세청 시스템사업자 41000022', '2009년 10월 전자세금계산서 표준인증']
    },
    pillars: [
      { title: '운영 안정성', body: '월 약 700만 건 API 호출 · AWS 서울 리전 운영 · 금융·공공기관도 쓰는 API', link: '보안 자세히 ↓' },
      { title: '막힘없는 연동', body: '인증키 자동 발급 · 인증키와 API 주소만 바꾸면 운영 전환' },
      { title: '부담 없는 비용', body: '발행 건당 과금 · 연동비·도입비 0원', link: '요금 안내 →' }
    ],
    // 시안 v2(Figma 561:6 · 1-1) 활용 사례 5칸 — 카피는 시안 v2 원문 그대로
    scenarioMode: 'gallery',
    scenarios: [
      { label: '주문·청구', title: '자사 주문·청구 시스템에서 바로 발행', desc: '홈택스 대신 자사 시스템에서 발행하고, 승인번호와 국세청 결과까지 확인합니다.', screen: 'order' },
      { label: '월말 정산', title: '정산 시스템에서 매달 일괄 발행', desc: '월 마감한 거래처별 매출로 세금계산서를 한꺼번에 발행합니다.', screen: 'monthly' },
      { label: '제휴 정산', title: '역발행으로 공급자 대신 작성', desc: '판매자에게 일일이 받을 필요 없이, 플랫폼이 작성하고 공급자는 승인만 합니다.', screen: 'reverse' },
      { label: '자사 서비스에 넣기', title: 'ERP·SaaS 서비스에 기능 탑재', desc: '고객사는 우리 서비스 안에서 업무를 끝냅니다. 회원사로 등록해 고객사별로 이용합니다.', screen: 'embed', to: '/solutions/platform' },
      { label: '재판매·리셀', title: '마진을 붙여 수익화', desc: '판매가를 직접 정해 차액을 받거나, 정해진 요율로 매월 정산받습니다.', screen: 'resell', to: '/solutions/resell' }
    ],
    features: [
      { title: '정발행', desc: '공급자가 발행', visual: true, screen: 'issue' },
      { title: '역발행', desc: '공급받는 자가 요청', visual: true, screen: 'reverse' },
      { title: '위수탁 발행', desc: '위탁받아 대신 발행', visual: true, screen: 'consign' },
      { title: '수정발행', desc: '거래처 폐업 등으로 이미 발행한 건을 고칠 때 · 일괄 처리 TBD' },
      { title: '국세청 전송 상태 조회', desc: '발행 요청 후 승인번호·전송 결과를 상태 조회로 확인' },
      { title: '인증서 관리 툴킷', desc: '공동인증서(사업자범용·전자세금용·특목용) · 등록 화면 URL을 API로 받아 바로빌 사이트를 거치지 않고 등록 · 만료일 조회' }
    ],
    specs: [
      ['발행 유형', '정발행, 역발행, 위수탁 발행'],
      ['국세청 전송', '전송 시점(즉시 · 익일)을 설정하고, 승인번호와 전송 결과는 상태 조회 API로 확인'],
      ['쓸 수 있는 인증서', '공동인증서(사업자범용 · 전자세금용 · 특목용). 금융인증서 · 간편인증으로는 발행할 수 없음'],
      ['인증서 등록', '등록 화면 URL을 API로 받아 등록(URL 60초 유효) · 만료일 조회 제공 · 갱신은 회원사가 직접'],
      ['과금', '발행 건당, 충전한 포인트에서 차감 · 월 기본료 없음 · 단가는 파트너 등록 후 확인 →'],
      ['테스트', '테스트 환경 무료 · 국세청 실전송만 빠짐 · 테스트 호출에 쓰는 포인트 1만 점 가입 시 자동 지급'],
      ['인프라', 'AWS 서울 리전 운영 · 테스트 환경과 운영 환경 분리'],
      ['국세청 시스템사업자', '전자세금계산서 국세청 시스템사업자 41000022'],
      ['수정발행 · 발행 취소', TBD]
    ],
    security: securityIssue,
    stepsTitle: '승인 대기 없이, 바로 시작하세요',
    steps: [
      { title: '가입 · 파트너 등록', desc: '테스트·운영 인증키 자동 발급' },
      { title: '테스트 환경에서 발행 테스트', desc: '공동인증서 등록 → 발행 → 상태 조회 · 국세청 실전송만 빠짐' },
      { title: '운영 전환', desc: '인증키와 API 주소만 바꾸면 운영 · 별도 신청 없음' }
    ],
    stuck: [
      { label: '막혔을 때 · 오류코드', link: '원인과 조치 →' },
      { label: '막혔을 때 · FAQ', link: '자주 묻는 질문 →' },
      { label: '막혔을 때 · 이용문의', link: '업무시간 연동 문의 답변 중앙값 17분¹' }
    ],
    stuckNote: '¹ 평일 09:00~18:00 접수 연동 문의 602건 기준, 2026년 11월 10일 집계',
    related: [
      { name: '홈택스 매입매출조회', desc: '발행한 계산서와 받은 계산서를 한곳에서', to: 'hometax' },
      { name: '계좌 통합 조회', desc: '입금을 확인하고 발행', to: 'bank-account' },
      { name: '현금영수증 발행', desc: '개인 고객 매출 증빙까지', to: 'cash-receipt' }
    ],
    faq: [
      ['발행 건당 요금은 얼마인가요?', '발행 1건마다 충전한 포인트에서 차감합니다. 단가는 파트너 등록 후 콘솔에서 확인할 수 있습니다.'],
      ['가입비나 월 기본료가 있나요?', '가입비와 월 기본료는 없습니다. 연동비·도입비·유지보수비·기술지원비도 받지 않으며, 발행한 건수만큼 냅니다.'],
      ['많이 발행하면 단가가 내려가나요?', TBD],
      ['수정세금계산서 발행과 발행 취소도 API로 되나요?', TBD],
      ['API 문서와 샘플 코드가 있나요?', 'API 개발 문서와 언어별 샘플 코드를 제공합니다.'],
      ['우리 고객에게 다시 팔 수 있나요?', '네. 판매가를 직접 정해 차액을 받거나, 정해진 요율로 정산받을 수 있습니다. 정산은 매월 합니다. (제안)'],
      ['무료로 테스트할 수 있나요?', '네. 테스트 환경은 무료입니다. 테스트 호출에 쓰는 포인트 1만 점이 가입하면 자동 지급됩니다. 세금계산서·현금영수증은 국세청 실전송만 빠집니다.'],
      ['도입 절차와 기간은 어떻게 되나요?', '가입하고 파트너로 등록하면 테스트·운영 인증키가 자동 발급되고, 테스트를 마치면 별도 신청 없이 운영으로 전환합니다.']
    ],
    graphic: {
      flow: [
        { label: '우리 시스템', sub: '주문·청구', icon: 'i-tabler-layout-dashboard' },
        { label: '바로빌 API', sub: '발행 요청', icon: 'i-tabler-api' },
        { label: '국세청', sub: '전송', icon: 'i-tabler-building-community' }
      ],
      doc: { title: '전자세금계산서', status: '국세청 전송 완료', rows: ['공급자', '공급받는 자', '공급가액 · 세액'] },
      message: '주문·청구 시스템의 발행 요청이 바로빌 API를 거쳐 국세청으로 전송되고 승인번호로 확인되는 흐름'
    }
  },

  card: {
    slug: 'card',
    no: '1-4',
    name: '카드 통합 조회 API',
    type: '조회',
    route: '/api/card',
    breadcrumb: 'API 소개 › API 상품 소개 › 조회',
    hero: {
      h1: ['카드사 12곳의 승인·매입 내역을', '한 번에 모아 받으세요'],
      lead: '여러 카드사의 승인·매입 내역을 카드사 사이트에 들어가지 않고 한 번에 수집합니다.',
      definition: '바로빌 카드 통합 조회 API는 등록한 카드의 승인내역과 매입내역을 카드사별로 자동 수집해 제공하는 API입니다. 카드 1장당 월정액으로 과금합니다.',
      facts: ['지원 카드사 12곳', '승인·매입 내역', '카드당 월정액 · 신청한 달 무료']
    },
    pillars: [
      { title: '운영 안정성', body: '월 약 700만 건 API 호출 · AWS 서울 리전 운영 · 금융·공공기관도 쓰는 API', link: '보안·인증 자세히 ↓' },
      { title: '막힘없는 연동', body: '계좌·홈택스와 같은 인증키' },
      { title: '부담 없는 비용', body: '카드당 월정액' }
    ],
    scenarioMode: 'cards',
    scenarios: [
      { title: '카드사 CSV를 내려받아 올릴 때' },
      { title: '지출결의·영수증 처리를 줄일 때' },
      { title: '고객사 법인카드 내역을 보여 줄 때', to: '/solutions/platform', desc: 'SaaS·플랫폼에 탑재 →' }
    ],
    features: [
      { title: '승인·매입 선택', desc: '경비 처리엔 승인, 정산엔 매입', visual: true, screen: 'approval' },
      { title: '카드 대량 등록', visual: true, screen: 'bulk' },
      { title: '국내·해외 카드 승인내역', visual: true, screen: 'overseas' }
    ],
    specs: [
      ['지원 카드사', '12곳 · 명단 확인 필요'],
      ['수집 자료', '승인내역, 매입내역 중 선택'],
      ['해외', '국내·해외 카드 승인내역 수집'],
      ['대량 등록', '1회 요청에 최대 100장'],
      ['수집 주기', TBD],
      ['수집되지 않는 것', '체크카드, 카드 청구내역, 신한 하이패스 카드, 현대카드 개인카드'],
      ['등록 후 변경', '카드사 코드는 등록 후 수정 불가'],
      ['과금', '카드당 월정액. 신청한 달 무료 · 단가는 파트너 등록 후 확인 →'],
      ['취소·부분취소 반영', TBD]
    ],
    security: [
      { title: '인프라', desc: 'AWS 서울 리전에서 운영하고 내부망을 분리합니다' },
      { title: '인증키 관리', desc: '테스트 인증키와 운영 인증키를 따로 발급합니다' },
      { title: '인증정보 보관', desc: '홈택스 · 은행 · 카드 로그인 정보, 공동인증서', tbd: true },
      { title: '통신 암호화', desc: '우리 시스템 ↔ 바로빌 구간', tbd: true },
      { title: 'DB 암호화', desc: '수집해 저장한 데이터', tbd: true },
      { title: '인증키가 유출되면', desc: '—', tbd: true }
    ],
    stepsTitle: '시작 절차',
    steps: [
      { title: '가입 · 파트너 등록', desc: '테스트·운영 인증키 자동 발급' },
      { title: '카드 등록(신청)', desc: '신청한 달 무료' },
      { title: '수집 확인' },
      { title: '운영 전환', desc: '인증키 · API 주소를 바꾸고 운영 환경에서 다시 신청' }
    ],
    related: [
      { name: '계좌 통합 조회', desc: '자금 흐름을 한곳에', to: 'bank-account' },
      { name: '홈택스 매입매출조회', desc: '부가세 신고 자료까지', to: 'hometax' },
      { name: '사업자등록상태조회', desc: '가맹점 과세유형 확인', to: 'business-status' }
    ],
    faq: [
      ['카드 1장당 요금은 얼마인가요?', '카드 1장당 월정액이며 조회 횟수로는 과금하지 않습니다. 단가는 파트너 등록 후 콘솔에서 확인할 수 있습니다.'],
      ['가입비나 월 기본료가 있나요?', '가입비와 월 기본료는 없습니다. 연동비·도입비·유지보수비·기술지원비도 받지 않습니다. 신청한 달은 무료이고, 언제든 해지할 수 있습니다. 해지한 달 요금은 환불되지 않습니다.'],
      ['무료로 테스트할 수 있나요?', '네. 테스트 환경은 무료입니다. 운영으로 옮길 때 조회 신청을 운영 환경에서 다시 합니다.'],
      ['얼마나 자주 수집되나요? 실시간으로 되나요?', TBD],
      ['어느 카드사를 지원하나요?', 'TBD · 체크카드와 카드 청구내역은 제공하지 않습니다.'],
      ['카드를 등록할 때 무엇이 필요한가요?', TBD]
    ],
    graphic: {
      flow: [
        { label: '카드사 12곳', sub: '승인·매입', icon: 'i-tabler-credit-card' },
        { label: '바로빌 API', sub: '자동 수집', icon: 'i-tabler-api' },
        { label: '우리 시스템', sub: '경비·정산', icon: 'i-tabler-layout-dashboard' }
      ],
      doc: { title: '카드 승인내역', status: '수집 완료', rows: ['승인일시', '가맹점', '승인금액'] },
      message: '여러 카드사의 승인·매입 내역이 바로빌 API로 모여 우리 시스템의 경비·정산 화면으로 들어오는 흐름'
    }
  }
}

/** 전체 상품 카탈로그(메가메뉴·함께 쓰는 API·그래픽 시스템 검증용) — 화면설계서 1.1 */
export const catalog: { no: string; name: string; slug: string; type: ProductType; icon: string }[] = [
  { no: '1-1', name: '전자세금계산서', slug: 'tax-invoice', type: '발행', icon: 'i-tabler-file-invoice' },
  { no: '1-2', name: '현금영수증 발행', slug: 'cash-receipt', type: '발행', icon: 'i-tabler-receipt' },
  { no: '1-3', name: '홈택스 매입매출조회', slug: 'hometax', type: '조회', icon: 'i-tabler-building-community' },
  { no: '1-4', name: '카드 통합 조회', slug: 'card', type: '조회', icon: 'i-tabler-credit-card' },
  { no: '1-5', name: '계좌 통합 조회', slug: 'bank-account', type: '조회', icon: 'i-tabler-building-bank' },
  { no: '1-6', name: '사업자등록상태조회', slug: 'business-status', type: '검증', icon: 'i-tabler-id-badge-2' },
  { no: '1-7', name: '문자 전송', slug: 'sms', type: '발송', icon: 'i-tabler-message' },
  { no: '1-8', name: '카카오 메시지 전송', slug: 'kakao', type: '발송', icon: 'i-tabler-message-chatbot' },
  { no: '1-9', name: '팩스 전송', slug: 'fax', type: '발송', icon: 'i-tabler-printer' },
  { no: '1-10', name: '예금주 성명·실명 조회', slug: 'account-holder', type: '검증', icon: 'i-tabler-user-check' },
  { no: '1-11', name: '제3자세금계산서발급사실조회', slug: 'third-party-issuance', type: '검증', icon: 'i-tabler-file-search' },
  { no: '1-12', name: '전자문서', slug: 'e-document', type: '발행', icon: 'i-tabler-file-certificate' },
  { no: '1-13', name: '전자세금계산서 구축형', slug: 'tax-invoice-onpremise', type: '구축형', icon: 'i-tabler-server-2' }
]
