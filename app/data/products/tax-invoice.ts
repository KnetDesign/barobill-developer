/**
 * 1-1 전자세금계산서 — 화면설계서 p-api(12-09 사본) 원문 그대로.
 * 2026-12-08 운영센터장 확정 문안(02 · 03 카드 · 05 · CTA) 반영본.
 */
import { links } from '~/data/home'
import type { ProductPage } from './types'

export const taxInvoice: ProductPage = {
  slug: 'tax-invoice',
  name: '전자세금계산서',
  seo: {
    title: '전자세금계산서 API · 바로빌 개발자센터',
    description: '바로빌 전자세금계산서 API는 자사 ERP·주문 시스템에서 전자세금계산서를 발행하고, 국세청에 전송하는 API입니다.'
  },
  hero: {
    badge: { label: '국세청 표준인증 41000022', logo: 'nts' },
    title: '전자세금계산서 API',
    description: '홈택스에 접속할 필요 없이 우리 회사 ERP·주문 시스템에서 전자세금계산서를 직접 발행할 수 있습니다. 세금계산서 발행부터 국세청 전송까지 간편하게 처리하세요.',
    primary: { label: '연동 문의하기', to: links.contact },
    secondary: { label: 'API 개발가이드 보기', to: links.docs, external: true },
    image: { caption: '이미지 박스 · 이 API로 하는 일 (내용 미정)', icon: 'i-tabler-file-invoice' }
  },
  logos: {
    title: '고객들이 오랫동안 안심하고 쓰는 바로빌 세금계산서 API',
    items: ['고객 로고', '고객 로고', '고객 로고', '고객 로고', '고객 로고'],
    review: '고객 로고 공개 동의 확인 전'
  },
  stats: {
    items: [
      { label: '운영 안정성', value: '약 700만 건', desc: '바로빌 전체 API 월평균 호출량', review: '바로빌 API 전체 기준(전자세금계산서만의 숫자 아님)' },
      { label: '연동 편의성', value: '1주', mark: '*', desc: '테스트에서 운영 전환까지' },
      { label: '비용 경쟁력', value: '0원', desc: '기본료 · 도입비 · 유지보수비' }
    ],
    footnote: '* 26.05~09 테스트·운영 결제 고객 중 표본 36곳, 중앙값 기준'
  },
  useCases: {
    eyebrow: '우리 회사에 맞는 API 활용 방법',
    title: ['세금계산서 발행부터 정산까지,', '우리 회사 업무에 맞게 활용하세요'],
    scenes: [
      { label: '주문·청구', title: '주문·청구 시 바로 발행', desc: '홈택스 접속 없이 우리 회사 시스템에서 발행', image: { caption: '주문·청구 화면에서 바로 발행', ref: 'REF-088', icon: 'i-tabler-shopping-cart' } },
      { label: '월말 정산', title: '월말 세금계산서 일괄 발행', desc: '여러 거래처의 세금계산서를 한 번에 발행', image: { caption: '달력 + 세금계산서 일괄 발행', ref: 'REF-089', icon: 'i-tabler-calendar-month' } },
      { label: '제휴 정산', title: '공급자·공급받는자 정산', desc: '우리가 대신 작성하고 공급자는 승인 후 발행', image: { caption: '플랫폼 작성 → 공급자 승인', ref: 'REF-090', icon: 'i-tabler-arrows-exchange' } }
    ],
    structures: [
      { label: '자사 서비스에 넣기', title: '우리 서비스에 발행 기능 추가', desc: '고객이 우리 ERP·SaaS 서비스에서 세금계산서를 직접 발행', to: '/solutions/platform', image: { caption: '자사 서비스에 발행 기능 탑재', ref: 'REF-091', icon: 'i-tabler-apps' } },
      { label: '재판매·리셀', title: 'API 재판매로 추가 수익 창출', desc: '고객에게 세금계산서 서비스를 제공하고 판매 수익 확보', to: '/solutions/resell', image: { caption: '재판매 태그 + 수익 상승', ref: 'REF-092', icon: 'i-tabler-chart-arrows-vertical' } }
    ],
    review: '카드3 문구 재검토 예정(운영센터장)'
  },
  features: {
    title: '주요 기능',
    items: [
      { title: '거래 방식에 맞는 다양한 발급', desc: '정발행·역발행·위수탁 발급을 지원하여 우리 회사의 거래 방식에 맞게 발급할 수 있습니다.', icon: 'i-tabler-arrows-split-2' },
      { title: '인증서 등록으로 간편하게 발급', desc: '유효한 공동인증서를 등록하면 발급할 때마다 별도로 인증하지 않아도 전자서명이 처리됩니다.', icon: 'i-tabler-certificate' },
      { title: '여러 건의 세금계산서를 한 번에 발급', desc: '여러 거래처의 세금계산서를 일괄 발급하여 반복 업무와 발급 시간을 줄일 수 있습니다.', icon: 'i-tabler-files' },
      { title: '관리번호(멱등키)로 중복 발급 방지', desc: '동일한 관리번호로 API를 재호출하더라도 중복 등록을 차단하여 세금계산서의 이중 발급을 방지합니다.', icon: 'i-tabler-copy-off' },
      { title: '지연발급 차단으로 가산세 위험 감소', desc: '발급기한을 초과한 세금계산서의 발급을 설정에 따라 차단하여 가산세 발생 위험을 줄일 수 있습니다.', icon: 'i-tabler-clock-exclamation' },
      { title: '국세청 전송 시점 선택', desc: '업무 상황에 따라 국세청 즉시전송 또는 익일전송을 선택하고 전송 결과까지 확인할 수 있습니다.', icon: 'i-tabler-send' }
    ],
    spec: [
      { label: '발행 방식', lines: ['정발행', '역발행(공급자가 바로빌 회원사일 때)', '위수탁 발행'] },
      { label: '수정 · 취소', lines: ['수정세금계산서: 수정 사유와 당초 승인번호로 발행', '발행 취소: 국세청 전송 전까지 가능'] },
      { label: '국세청 전송 시점', lines: ['즉시 전송 또는 익일 자동 전송 중 선택(기본은 익일)'] },
      { label: '사용 인증서', lines: ['공동인증서(사업자범용 · 전자세금용)', '바로빌 특목용 인증서'] },
      { label: '인증서 등록', lines: ['등록 화면 URL을 API로 받아 고객사가 직접 등록', '만료일 조회 API 제공'] },
      { label: '과금', lines: ['발행·취소 건당', { label: '단가는 파트너 등록 후 확인', to: links.signup }] },
      { label: '테스트', lines: ['테스트 환경 무료', '가입하면 테스트 포인트 1만 점 지급', '테스트 환경에서는 국세청 실전송 빠짐'] },
      { label: '국세청 시스템사업자', lines: ['41000022'] },
      { label: 'API 연동 방식', lines: ['REST · SOAP 지원(HTTPS)'] },
      { label: '인프라', lines: ['AWS 서울 리전 운영', '테스트 환경과 운영 환경 분리'] }
    ],
    link: { label: 'API 개발가이드 바로가기', to: links.docs, external: true }
  },
  security: {
    eyebrow: 'INTEGRATION · SECURITY',
    title: ['API 연동은 쉽고 편리하게,', '철저한 보안으로 안심하고 이용하세요'],
    lead: '첫 테스트부터 실제 운영까지, 확신을 갖고 시작하세요.',
    cards: [
      { title: '간편한 테스트, 확실한 연동 검증', desc: '코드 작성 없이 API를 직접 호출해 보고, 실제 운영 환경과 동일한 조건에서 연동을 검증하세요.', icon: 'i-tabler-flask', chips: ['Playground', '무료 테스트베드', 'Postman Collection'], link: { label: '테스트 인증키 즉시 발급', to: links.signup } },
      { title: 'AI로 빠르고 편리한 API 연동', desc: 'AI 도구가 쉽게 이해할 수 있는 API 명세와 개발 문서로 코드 작성부터 연동까지 개발 부담을 줄일 수 있습니다.', icon: 'i-tabler-sparkles', chips: ['OpenAPI', 'llms.txt', '18개 언어 예제코드'], link: { label: 'API 레퍼런스 보기', to: links.docs, external: true }, image: { caption: 'AI 도구가 문서를 읽는 화면', ref: 'REF-087', icon: 'i-tabler-file-code' }, wide: 'image-left' },
      { title: '민감한 데이터까지 안전한 보호', desc: '데이터 전송부터 저장까지 암호화를 적용해 고객의 민감한 정보를 안전하게 보호합니다.', icon: 'i-tabler-lock', list: ['TLS 1.2 이상 전 구간 암호화', 'AES-256 저장 데이터 암호화(At-Rest)', 'Field Level 암호화', 'AWS KMS 기반 암호키 관리'], image: { caption: '보안 일러스트', ref: 'REF-086', icon: 'i-tabler-shield-lock' }, wide: 'image-right' },
      { title: '접근 통제부터 보안 모니터링까지', desc: '엄격한 접근 통제와 지속적인 보안 모니터링으로 안전한 서비스 운영 환경을 유지합니다.', icon: 'i-tabler-shield-check', list: ['IP Whitelisting', 'AWS 서울 리전 내부망 분리 · 접근 통제', '실시간 모니터링 · 이상 징후 감지'] }
    ],
    review: '보안 항목 사실 여부 · 공개 범위 — 개발팀 확인'
  },
  related: {
    title: ['세금계산서 발행과 업무 관리를 위해', '필요한 API를 함께 연동하세요'],
    stages: [
      { label: '발행 전', items: [
        { title: '사업자등록상태조회', desc: '발행 전 거래처의 사업자 상태 확인', icon: 'i-tabler-id-badge-2', to: '/api/business-status' },
        { title: '전자문서', desc: '견적서·거래명세서·청구서 발송', icon: 'i-tabler-file-certificate', to: '/api/e-document' }
      ] },
      { label: '발행', items: [
        { title: '전자세금계산서', desc: '우리 회사 시스템에서 발행 및 국세청 전송', icon: 'i-tabler-file-invoice', current: true }
      ] },
      { label: '발행 후', items: [
        { title: '문자 전송', desc: '고객에게 발행 안내 문자 발송', icon: 'i-tabler-message-2', to: '/api/sms' },
        { title: '카카오 메시지 전송', desc: '카카오톡으로 발행 및 업무 안내', icon: 'i-tabler-message-chatbot', to: '/api/kakao' },
        { title: '홈택스 매입매출조회', desc: '매입·매출 내역을 한곳에서 확인', icon: 'i-tabler-report-search', to: '/api/hometax' }
      ] }
    ]
  },
  faq: {
    title: '자주 묻는 질문',
    items: [
      { label: '수정세금계산서 발행과 발행 취소도 API로 되나요?', content: '네. 수정세금계산서는 수정 사유와 당초 승인번호를 넣어 발행합니다. 발행 취소는 국세청에 전송하기 전까지 할 수 있고, 전송 후에는 수정세금계산서로 바로잡습니다.' },
      { label: '어떤 인증서로 발행하나요?', content: '공동인증서로 발행합니다. 고객사가 등록 화면에서 한 번 등록하면, 이후 발행할 때마다 자동으로 서명합니다.' },
      { label: '고객사 인증서를 자사 서비스에서 등록받을 수 있나요?', content: '네. 바로빌 등록 화면을 자사 서비스에서 띄우면 고객사가 직접 등록합니다. 인증서 파일을 자사 서버에 보관하지 않아도 됩니다.' },
      { label: '발행 건당 요금은 어떻게 나가나요?', content: '발행 1건마다 충전한 포인트에서 차감합니다. 단가는 파트너 등록 후 콘솔에서 확인할 수 있습니다.' }
    ]
  },
  cta: {
    title: ['전자세금계산서 API 연동', '지금 시작하세요'],
    primary: { label: '무료 연동 테스트 시작하기', to: links.signup },
    secondary: { label: 'API 도입 상담받기', to: links.contact },
    docs: { label: 'API 연동 가이드 보기', to: links.docs, external: true },
    checks: ['무료 연동 테스트', '전문 기술지원', 'API 개발 문서 제공']
  }
}
