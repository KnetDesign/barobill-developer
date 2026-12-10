/**
 * 1-13 전자세금계산서 구축형 — 화면설계서 p-onprem 원문 그대로.
 * 상담·견적 상품이라 구축형 골격(상황 → 구성도 → 기능 → 비교 → 사양 → 비용 → 절차 → FAQ)을 쓴다(사용자 2026-12-03).
 * 섹션 제목과 CTA 문구는 화면설계서상 (제안).
 */
import { links } from '~/data/home'
import type { ProductPage } from './types'

export const onprem = {
  seo: { title: '전자세금계산서 구축형 · 바로빌 개발자센터', description: '전자세금계산서 발행 모듈을 자사 서버에 구축하여 발행 데이터를 직접 관리하고, 국세청과 직접 연계할 수 있습니다.' },
  hero: {
    eyebrow: 'BAROBILL ON-PREMISE',
    title: '전자세금계산서 구축형',
    description: '전자세금계산서 발행 모듈을 자사 서버에 구축하여 발행 데이터를 직접 관리하고, 국세청과 직접 연계할 수 있습니다.',
    chips: ['전자세금계산서 발행 모듈', '홈택스 매입매출 수집 모듈'],
    primary: { label: '구축 상담 신청', to: links.contact },
    image: { caption: '구성도 축소판(자사 서버 → 국세청)', icon: 'i-tabler-server-2' }
  },
  fit: {
    eyebrow: '구축형 도입이 필요한 기업',
    title: ['보안과 운영 효율, 발급 비용까지', '우리 기업의 기준에 맞춰 구축하세요.'],
    items: [
      { label: '독립적인 시스템 운영', title: '국세청 전송을 직접 관리하려는 기업', desc: '자사 서버에서 국세청으로 직접 전송하고 발행 업무를 관리합니다.', icon: 'i-tabler-server-cog' },
      { label: '발행 데이터 내부 관리', title: '발행 데이터를 내부망에서 관리해야 하는 기업', desc: '기업의 보안 정책에 맞춰 발행 데이터를 자사 서버에서 처리하고 관리합니다.', icon: 'i-tabler-database-cog' },
      { label: '발급 비용 효율화', title: '발급량이 많아 건당 비용이 부담되는 기업', desc: '구축비 완납 후 발급량에 따른 건당 과금 없이 이용할 수 있습니다.', icon: 'i-tabler-receipt-off' }
    ],
    note: '건당 과금으로 바로 시작하려면 API 연동형이 맞습니다.',
    noteLink: { label: '전자세금계산서 API 보기', to: '/api/tax-invoice' }
  },
  scope: {
    eyebrow: '구축형 서비스 활용 범위',
    title: ['발행과 수집, 내역 관리까지', '체계적인 업무 환경을 구축합니다.'],
    items: [
      { title: '전자세금계산서 발행 업무', desc: '기업의 매출 증빙을 위한 전자세금계산서를 발행할 수 있습니다.' },
      { title: '홈택스 자료 수집 업무', desc: '홈택스의 매입·매출 자료를 수집하여 기업의 회계 및 정산 업무에 활용할 수 있습니다.', sub: '홈택스 수집 모듈 추가 시' },
      { title: '운영 관리 업무', desc: '관리자 사이트에서 발행·전송 내역을 확인하고 세금계산서 업무를 체계적으로 관리할 수 있습니다.' }
    ],
    diagram: {
      inside: { label: '고객사 내부망', system: '자사 시스템', modules: ['발행 모듈', '전송엔진', '관리자 사이트', '수집 모듈(선택)'] },
      outside: ['국세청', '홈택스'],
      vendor: { label: '바로빌', desc: '모듈 공급 · 유지보수 지원' }
    }
  },
  features: {
    title: '주요 기능',
    items: [
      { title: '자사 서버에서 국세청에 직접 전송', desc: '발행과 국세청 전송을 자사 서버에서 처리해, 발행 데이터를 자사 인프라에 둡니다.', icon: 'i-tabler-send' },
      { title: '필요하면 홈택스 수집까지', desc: '수집 모듈을 더하면 홈택스의 매입·매출 세금계산서까지 자사 서버에 모입니다.', icon: 'i-tabler-report-search' },
      { title: '관리자 사이트부터 연동 API까지 제공', desc: '관리자 사이트에 자사 로고와 색상을 적용하고, 필요한 기능은 맞춤 개발합니다.', icon: 'i-tabler-layout-dashboard' },
      { title: '표준인증 · 연계사업자 등록 지원', desc: '국세청에 직접 전송하는 데 필요한 인증과 등록 절차를 바로빌이 함께 준비합니다.', icon: 'i-tabler-certificate' },
      { title: '국세청 지침이 바뀌어도 이어지는 사후관리', desc: '구축 뒤에도 오류 패치와 기능 업데이트를 받고, 표준인증 유효기간을 함께 점검합니다.', icon: 'i-tabler-refresh' },
      { title: '공동인증서 등록 프로그램 제공', desc: '바로빌이 개발한 공동인증서 등록 프로그램을 함께 제공해, 툴킷 구매 비용을 줄입니다.', icon: 'i-tabler-key' }
    ],
    spec: []
  } satisfies NonNullable<ProductPage['features']>,
  compare: {
    eyebrow: 'API 연동형과 무엇이 다른가요',
    title: 'API 연동형 vs 구축형 비교',
    columns: [{ label: 'API 연동형', to: '/api/tax-invoice' }, { label: '구축형', highlight: true }],
    rows: [
      { label: '국세청 전송', values: [['바로빌', '전자세금계산서 국세청 시스템사업자 41000022'], ['고객사 서버에서 직접']] },
      { label: 'DB', values: [['바로빌 서버'], ['고객사 서버']] },
      { label: '비용 지불 방식', values: [['발행 건당'], ['월정액 또는 구축비 완납']] }
    ]
  },
  spec: {
    title: '사양 · 준비 환경',
    items: [],
    spec: [
      { label: '구축 범위', lines: ['전자세금계산서 발행 모듈', '필요하면 홈택스 매입매출 수집 모듈 추가'] },
      { label: '구성', lines: ['관리자 사이트, 국세청 전송엔진, 연동 API', '공동인증서 등록 프로그램'] },
      { label: '국세청 전송', lines: ['자사 서버에서 국세청과 직접 연계', '구축한 자사 시스템으로 표준인증을 받아 전송'] },
      { label: '준비 환경', lines: ['Windows 서버', 'MSSQL', '메일 서버'] },
      { label: '개발 언어', lines: ['Java, Python, PHP, .NET, ASP, JavaScript'] },
      { label: '운영 · 유지보수', lines: ['구축한 시스템은 자사가 운영', '유지보수 · 관리 비용: 월정액은 발생, 구축비 완납은 필요하면 별도 계약'] }
    ],
    link: { label: 'API 개발가이드 바로가기', to: links.docs, external: true }
  } satisfies NonNullable<ProductPage['features']>,
  pricing: {
    eyebrow: '비용 방식',
    title: ['발급량과 예산에 맞춰', '두 가지 중에서 고릅니다'],
    plans: [
      { name: '월정액', summary: '매월 이용료로 이용', when: '초기 비용 부담 없이 시작하고 싶을 때', rows: [['처음', '구축비 없음'], ['매달', '이용료 · 유지보수 · 관리 비용 발생'], ['발행할 때', '건당 과금 없음']] },
      { name: '구축비 완납', summary: '구축비를 한 번 내고 계속 이용', when: '매달 고정 비용 없이 오래 쓰고 싶을 때', rows: [['처음', '구축비(일시납 또는 분납)'], ['매달', '없음 · 유지보수 · 이용관리는 필요하면 별도 계약'], ['발행할 때', '건당 과금 없음']] }
    ],
    note: '금액은 발급량과 구축 범위를 듣고 상담으로 정합니다.',
    noteLink: { label: '견적 상담', to: links.quote }
  },
  steps: {
    eyebrow: '도입 절차',
    title: '상담부터 서비스 오픈까지 세 단계',
    items: [
      { title: '구축 신청 · 견적 협의', description: '서버 환경, 구축 범위, 월 발급량을 듣고 비용 방식과 견적을 정합니다.', icon: 'i-tabler-message-dots' },
      { title: '계약 후 모듈 받아 개발', description: '받은 모듈을 자사 시스템에 붙이고, 표준인증과 연계사업자 등록을 함께 준비합니다.', icon: 'i-tabler-code' },
      { title: '서비스 오픈', description: '자사 서버에서 국세청으로 직접 전송을 시작합니다. 오픈 뒤에는 사후관리를 받습니다.', icon: 'i-tabler-rocket' }
    ]
  },
  faq: {
    title: '자주 묻는 질문',
    items: [
      { label: '구축형과 API 연동형은 무엇이 다른가요?', content: '국세청 전송을 누가 맡느냐가 다릅니다. API 연동형은 바로빌이 발행과 전송을 맡고 발행 건당 과금합니다. 구축형은 자사 서버에서 국세청과 직접 연계하고, 비용은 상담으로 정합니다.' },
      { label: '전자세금계산서 외 다른 서비스도 구축할 수 있나요?', content: '구축형은 전자세금계산서 발행 모듈과 홈택스 매입매출 수집 모듈로 구성됩니다. 현금영수증, 계좌 조회, 문자·팩스 같은 서비스는 API 연동형으로 함께 씁니다.' },
      { label: '구축하려면 어떤 서버 환경이 필요한가요?', content: 'Windows 서버와 MSSQL, 메일 서버를 준비합니다. 쓰는 서버·DB 버전과 개발 언어를 상담 때 알려 주시면 구축 가능 범위를 함께 확인합니다.' },
      { label: '구축 후 국세청 지침이 바뀌면 어떻게 하나요?', content: '오류 패치와 기능 업데이트를 제공하고, 국세청 개발지침과 표준인증 유효기간을 함께 점검합니다. 지원 범위는 유지보수 계약에 따라 정합니다.' }
    ]
  },
  cta: {
    title: ['전자세금계산서 구축형,', '도입을 검토 중이신가요?'],
    lead: '서버 환경과 발급량을 알려 주시면, 맞는 구축 범위와 비용 방식을 함께 정합니다.',
    primary: { label: '구축 상담 신청', to: links.contact },
    docs: { label: 'API 연동형 전자세금계산서 보기', to: '/api/tax-invoice' }
  } satisfies ProductPage['cta']
}
