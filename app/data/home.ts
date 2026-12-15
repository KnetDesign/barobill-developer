/**
 * 메인 페이지 문구 — 화면설계서 p-main(12-09 사본) 원문 그대로.
 * 구조·카피를 바꿀 때는 와이어프레임을 먼저 고친다. 컴포넌트는 이 데이터만 렌더링한다.
 * review: 근거·동의·법무 확인이 필요한 항목(ConfirmTag로 표시, ?clean=1이면 숨김)
 */
export const links = {
  signup: '/signup',
  docs: 'https://dev2.dev.barobill.co.kr/docs/guides/introduction',
  pricing: '/pricing',
  contact: '/support/contact',
  proposal: '/support/proposal',
  quote: '/support/contact?type=quote',
  customers: '/support/customers',
  faq: '/support/faq'
}

export const hero = {
  eyebrow: '기업 업무·데이터 연동 · SINCE 2009',
  title: ['기술의 연결,', '더 큰 비즈니스 가치'],
  lead: ['기업에 필요한 기술을 하나로, 더 나은 비즈니스를 위한 연결.', '세금계산서 발행부터 홈택스·계좌·카드 조회, 문자·팩스 발송까지', '바로빌 API로 완성하세요.'],
  primary: { label: '테스트 시작하기', to: links.signup },
  secondary: { label: '견적 문의', to: links.quote },
  // [재동의 필요] PM-D-12 — 공식 로고 파일·게재 동의 전까지 워드마크
  logos: ['카카오', '다이소', '코카콜라', 'W컨셉', '현대벤디스', '국가철도공단', '농협정보시스템', 'KB신용정보', '카카오모빌리티', '후지필름', '토스모바일', 'KT엠모바일'],
  diagram: {
    caption: '연결 개념 도식',
    left: ['ERP', 'SaaS', '쇼핑몰'],
    right: ['국세청', '은행', '카드사', '통신사']
  }
}

export const why = {
  eyebrow: 'WHY BAROBILL',
  title: ['기업이 원하는 API,', '바로빌을 선택하는 이유 3가지'],
  lead: '바로빌은 2009년부터 쌓아 온 운영 노하우, 빠르고 간편한 연동, 합리적인 단가로 선택받습니다.',
  items: [
    { key: 'stability', label: '운영 안정성', icon: 'i-lucide-shield-check', to: '#m02-1', desc: '오랜 운영 경험과 안정적인 처리 환경을 바탕으로 기업의 지속적인 서비스 운영을 지원합니다.' },
    { key: 'integration', label: '연동 편의성', icon: 'i-lucide-plug-zap', to: '#m02-2', desc: '인증키 즉시 발급부터 무료 테스트, AI 친화적인 개발 문서까지. 개발 부담을 줄이고 효율적인 연동을 지원합니다.' },
    { key: 'cost', label: '비용 경쟁력', icon: 'i-lucide-receipt', to: '#m02-3', desc: '합리적인 이용 단가로 초기 도입부터 지속적인 서비스 운영까지 기업의 비용 부담을 줄입니다.' }
  ],
  retention: { value: '93.3', unit: '%', label: '2009년 연동 고객 유지율', note: '2026년 11월 조사 기준', review: '02-1 표현과 통일 · 법무 확인' },
  cost: { title: '기본료·도입비·유지보수비', zero: '0원', bars: [{ name: '바로빌', ratio: 28.7, highlight: true }, { name: 'A사', ratio: 57 }, { name: 'B사', ratio: 100 }] }
}

export const stability = {
  id: 'm02-1',
  eyebrow: '01 운영 안정성',
  title: ['연동 후, 운영은', '바로빌이 함께 합니다'],
  lead: '매달 약 700만 건을 처리하는 안정적인 엔진을 그대로 연동하세요. 서버·장애 대응·백업과 국세청·은행·카드사 정책 변화 대응까지 바로빌이 맡습니다.',
  items: [
    { label: 'AWS 서울 리전 운영', icon: 'i-lucide-cloud', sub: 'VPC 내부망 · 보안 그룹 접근 통제', content: '외부에서 함부로 접근할 수 없도록, 서버를 분리된 내부망에 두고 접근을 통제합니다.' },
    { label: '트래픽 분산 처리', icon: 'i-lucide-split', sub: '로드밸런서 분산', content: '요청이 몰려도 로드밸런서가 API 요청을 여러 서버로 나눠 안정적으로 처리합니다.' },
    { label: '실시간 모니터링', icon: 'i-lucide-activity', content: '이상 징후가 생기면 APM 모니터링으로 감지하고, 담당 채널에 실시간으로 알려 즉시 대응합니다.' },
    { label: '자동 백업', icon: 'i-lucide-database-backup', content: '서비스에 영향이 없도록, 트래픽이 적은 시간대에 데이터를 자동으로 백업합니다.' }
  ]
}

export const integration = {
  id: 'm02-2',
  eyebrow: '02 연동 편의성',
  title: ['AI로 더 빠르게,', '기술지원은 확실하게'],
  lead: 'AI 도구를 쓰든, 직접 개발하든 바로빌 문서 하나로 막힘없이 연동할 수 있습니다.',
  items: [
    { label: 'AI로 더 빠르게 개발', content: 'AI 도구가 마크다운 원문 · llms.txt · OpenAPI 3.0으로 바로빌 문서를 추측 없이 읽어, 개발 시간을 줄일 수 있습니다.', review: 'llms.txt · OpenAPI 3.0 Phase 1 출시 범위 확인' },
    { label: '구현용이성을 높이는 명료한 문서', content: '연동이 처음이어도, 친절한 가이드와 바로 호출해 볼 수 있는 Playground로 API를 쉽게 이해합니다.', review: 'Playground 출시 확인' },
    { label: '풍부한 SDK와 18개 언어 예제코드', content: '어떤 언어를 쓰든, 18개 언어 예제 코드를 그대로 가져다 바로 시작합니다.', review: '18개 언어 목록 확인(제안서 9종)' }
  ],
  support: '연동 개발 중 막히면 전담 엔지니어가 1:1로 도와드립니다.',
  link: { label: 'API 개발 문서 보기', to: links.docs },
  quote: { text: '“빠르게 도입하고 운영 전환할 수 있는 서비스”', who: '주식회사 지구하다 김** 차장', meta: '2026년 10월 연동 경험 설문' },
  terminal: {
    prompt: '바로빌 현금영수증 발행 연동 코드 작성해줘',
    steps: ['llms.txt에서 관련 문서를 찾았습니다', '현금영수증 발행 문서(.md)를 읽었습니다', '코드 작성 완료'],
    ref: '참조 문서: 현금영수증 발행'
  }
}

export const cost = {
  id: 'm02-3',
  eyebrow: '03 비용 경쟁력',
  title: ['도입 비용은 ZERO', '운영은 경제적으로'],
  lead: '합리적인 이용 단가는 물론, 별도의 도입비·유지보수비·기술지원비도 없습니다. 비용의 차이를 경험하세요.',
  items: [
    { label: '월 기본료 0원', content: '사용하지 않아도 내야하는 월 기본료는 없습니다.' },
    { label: '연동비 · 도입비 · 유지보수비 · 기술지원비 0원', content: '연동부터 기술 지원까지, API 사용료 외에 추가로 드는 비용은 없습니다.', review: '0원 네 항목 전 상품 적용 — 운영팀 확인' },
    { label: '필요한 만큼만 내는 종량제', content: '업무량이 늘거나 줄어도, 처리한 건수와 등록한 계좌·카드 수에 맞춰 비용이 정해집니다.' }
  ],
  note: '파트너 등록 후 콘솔에서 단가를 확인할 수 있습니다.',
  link: { label: '요금 안내 보기', to: links.pricing },
  fees: {
    title: '바로빌 API 비용 구성',
    rows: [
      { name: '월 기본료', value: '0원' },
      { name: '연동비 · 도입비 · 유지보수비 · 기술지원비', value: '0원' },
      { name: 'API 사용료', value: '사용한 만큼' }
    ],
    note: '단가는 파트너 등록 후 콘솔에서 확인할 수 있습니다.'
  },
  survey: { title: '바로빌을 선택한 이유', rows: [{ rank: 1, name: '합리적인 이용 단가', desc: '기본료·도입비 없이 쓴 만큼만' }, { rank: 2, name: '편리한 개발 환경', desc: '개발자 친화적인 문서·테스트 환경' }, { rank: 3, name: '폭넓은 서비스 범위', desc: '세금계산서·홈택스·카드·계좌·팩스 등' }], source: '2026년 10월 연동 경험 설문' }
}

export const start = {
  id: 'm02-4',
  eyebrow: '시작도 간단하게',
  title: ['테스트부터 운영까지,', '간편하게 바로 시작하세요'],
  lead: '파트너 등록하면 테스트·운영 인증키가 바로 발급됩니다. 연동 상담이 필요하시면 운영팀이 신속하게 도와드립니다.',
  steps: [
    { title: '파트너 등록 즉시 인증키 발급', description: '테스트·운영 인증키가 함께 발급됩니다. 등록만으로 과금되거나 운영 연동이 시작되지 않습니다.', icon: 'i-lucide-key-round' },
    { title: '운영과 같은 테스트 환경', description: '테스트 포인트 1만 점이 자동 지급됩니다. 실제 데이터·과금 없이 안전하게 연동을 테스트할 수 있습니다.', icon: 'i-lucide-flask-conical' },
    { title: '인증키만 바꿔서 운영 전환', description: '별도 승인 없이 전환합니다.', icon: 'i-lucide-rocket' }
  ],
  primary: { label: '테스트 시작하기', to: links.signup },
  secondary: { label: '연동 상담', to: links.contact }
}

export const solutions = {
  eyebrow: '우리 기업에 맞는 API 선택',
  title: '우리 회사에 필요한 API, 업무 목적에 맞게 선택하세요',
  groups: [
    {
      label: '기업 내부 업무 효율화',
      items: [
        { title: 'ERP에 계좌·카드·홈택스 내역 연동', description: '은행사, 카드사, 홈택스 개별 접속 없이 우리 시스템에 자동 수집', chips: ['계좌', '카드', '홈택스'], link: '회계·경비 데이터 수집', to: '/solutions/accounting-data', icon: 'i-lucide-database-zap' },
        { title: '세금계산서·현금영수증 발행 연동', description: '주문·청구 시스템에서 바로 발행', chips: ['세금계산서', '현금영수증'], link: '매출증빙 발행', to: '/solutions/sales-evidence', icon: 'i-lucide-file-output' },
        { title: '입금 내역 확인·정산', description: '흩어진 계좌의 입금 내역을 한 번에 통합 조회', chips: ['계좌'], link: '입금 확인·정산', to: '/solutions/settlement', icon: 'i-lucide-wallet-cards' }
      ]
    },
    {
      label: '고객 서비스 확대·사업 확장',
      items: [
        { title: '우리 서비스에 탑재', description: 'SaaS·플랫폼 안에서 고객사가 발행·조회', chips: [], link: 'SaaS·플랫폼에 탑재', to: '/solutions/platform', icon: 'i-lucide-layout-grid' },
        { title: 'API 재판매로 수익 확장', description: '판매가를 정하거나 요율로 매월 정산', chips: [], link: '재판매로 수익 내기', to: '/solutions/resell', icon: 'i-lucide-trending-up' },
        { title: '고객사 시스템 구축', description: 'SI·외주로 납품하고 고객사에 이관', chips: [], link: 'SI·외주 구축', to: '/solutions/si', icon: 'i-lucide-wrench' }
      ]
    }
  ]
}

export const cases = {
  eyebrow: '고객 사례',
  title: ['고객이 직접 경험한 효과를', '도입 사례로 확인하세요'],
  feature: { quote: '“…당사가 사용하고있는 사이트와 연동되어 사이트에서 바로 세금계산서 발행되어 수 천 건에 해당하는 세금계산서를 편리하게 발행하고 있습니다.”', company: '㈜더블유컨셉코리아 · 이커머스(패션 플랫폼)', since: '도입 시기 2012년', mark: 'W CONCEPT', chips: ['전자세금계산서', '휴폐업조회'] },
  items: [
    { quote: '“API연동 경험이 없더라도 바로빌 개발자센터를 통한다면 어렵지 않게, 문제없이 구현이 가능할 것 입니다.”', company: '㈜비락 · 식음료 제조(유제품·음료)', since: '도입 시기 2022년', chips: [] as string[] },
    { quote: '“…월 마감 후 계산서 맞추는 작업 시간을 대폭 감소시켜 업무 효율을 향상 시켰습니다.”', company: '학교법인 인제학원 · 교육·의료(인제대·백병원)', since: '도입 시기 2020년', chips: ['홈택스연동'] }
  ],
  review: '고객사 실명·로고 게재 재동의(PM-D-12) · 도입 연도 확인',
  link: { label: '고객사 레퍼런스 더보기', to: links.customers }
}

export const faq = {
  eyebrow: '자주 묻는 질문',
  title: '시작하기 전에 많이 묻는 것',
  items: [
    { label: '요금은 어떻게 정해지나요?', content: '상품마다 다릅니다. 세금계산서·문자처럼 처리한 건수만큼 내는 상품이 있고, 계좌·카드·홈택스 조회처럼 등록한 계좌·카드·사업자 수만큼 매월 내는 상품이 있습니다. 상품별 단가는 파트너 등록 후 콘솔에서 확인할 수 있습니다.' },
    { label: '월 기본료나 초기 연동비가 있나요?', content: '월 기본료와 초기 연동비는 없습니다. 언제든 해지할 수 있습니다.' },
    { label: '어디까지 테스트할 수 있나요?', content: '운영과 같은 테스트 환경에서 연동을 미리 확인할 수 있습니다. 세금계산서·현금영수증은 국세청으로 실제 전송하는 단계만 빠집니다. 파트너 등록하면 테스트 포인트 1만 점이 지급됩니다.' },
    { label: '가입부터 운영 전환까지 얼마나 걸리나요?', content: '파트너로 등록하면 승인을 기다리지 않고 바로 테스트를 시작할 수 있습니다. 운영 적용까지 걸리는 기간은 연동 개발과 테스트 진행에 따라 다릅니다. 테스트를 마치면 운영용 인증키로 바꾸고, 필요한 서비스를 신청해 이용하시면 됩니다.' },
    { label: '사용자 수나 계정 수에 제한이 있나요? 늘리면 비용이 드나요?', content: '계정 수에 제한이 없고, 계정을 늘려도 추가 요금은 없습니다. 요금은 이용한 서비스만큼만 포인트에서 차감됩니다.' }
  ],
  link: { label: '질문 전체 보기', to: links.faq }
}

export const cta = {
  title: ['바로빌 API', '지금 무료로 시작하세요'],
  buttons: [
    { label: '바로 시작하기', to: links.signup, primary: true },
    { label: '문의하기', to: links.contact },
    { label: '소개자료 요청하기', to: links.proposal }
  ],
  docs: { prefix: '문서부터 보고 싶다면', label: 'API 개발 문서', to: links.docs }
}
