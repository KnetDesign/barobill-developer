/**
 * barobill design · 재료 데이터
 * 출처: docs/wireframe/MAIN.md · PRODUCT.md(와이어프레임 원문 verbatim) · design-tokens/tokens.json
 * 카피는 모두 (제안) 단계. 상태 표기: 확정 / 제안 / 확인 필요.
 */
import tokens from '../design-tokens/tokens.json'

/* ---------- 1. Content Data — 메인 핵심 카피 ---------- */
export const CONTENT = [
  {
    id: 'hero', title: '01 Hero', section: '메인 · DARK', status: '확정(H1)',
    blocks: [
      { role: 'Eyebrow', text: '기업 업무·데이터 연동 · SINCE 2009' },
      { role: 'H1 40/52', text: '기술의 연결,\n더 큰 비즈니스 가치', note: '사용자 확정 2026-11-27' },
      { role: 'Lead', text: '기업에 필요한 기술을 하나로, 더 나은 비즈니스를 위한 연결.\n세금계산서 발행부터 홈택스·계좌·카드 조회, 문자·팩스 발송까지\n바로빌 API로 완성하세요.' },
      { role: 'CTA', text: '테스트 시작하기 · 견적 문의' }
    ]
  },
  {
    id: 'why', title: '02 WHY BAROBILL', section: '메인 · 흰 면', status: '제안',
    blocks: [
      { role: 'Eyebrow', text: 'WHY BAROBILL' },
      { role: 'H2 40/52', text: '기업이 원하는 API, 바로빌을 선택하는 이유 3가지' },
      { role: 'Title 18/28', text: '바로빌은 2009년부터 쌓아 온 운영 노하우, 빠르고 간편한 연동, 합리적인 단가로 선택받습니다.' }
    ]
  },
  {
    id: 'pillars', title: '브랜드 가치 3기둥', section: '메인 02 카드', status: '제안',
    blocks: [
      { role: 'H3 · 운영 안정성', text: '오랜 운영 경험과 안정적인 처리 환경을 바탕으로 기업의 지속적인 서비스 운영을 지원합니다.', note: '조각: 93.3% · 2009년 연동 고객 유지율 · 2026년 11월 조사 기준' },
      { role: 'H3 · 연동 편의성', text: '인증키 즉시 발급부터 무료 테스트, AI 친화적인 개발 문서까지. 개발 부담을 줄이고 효율적인 연동을 지원합니다.', note: '조각: Docs · OpenAPI · SDK · REST API + 코드 창' },
      { role: 'H3 · 비용 경쟁력', text: '합리적인 이용 단가로 초기 도입부터 지속적인 서비스 운영까지 기업의 비용 부담을 줄입니다.', note: '조각: 월 이용 비용 비교 · 도입비/기본료/유지보수비 0원 · 금액 숫자 없음' }
    ]
  },
  {
    id: 'stability', title: '02-1 운영 안정성', section: '메인 · DARK', status: '제안',
    blocks: [
      { role: 'Eyebrow', text: '01 운영 안정성' },
      { role: 'H2 32/40', text: '연동 후, 운영은\n바로빌이 함께 합니다' },
      { role: 'Sub', text: '매달 약 700만 건을 처리하는 안정적인 엔진을 그대로 연동하세요.' }
    ]
  },
  {
    id: 'integration', title: '02-2 연동 편의성', section: '메인 · 흰 면', status: '제안 · 확인 필요',
    blocks: [
      { role: 'Eyebrow', text: '02 연동 편의성' },
      { role: 'H2 32/40', text: 'AI로 더 빠르게,\n기술지원은 확실하게' },
      { role: 'Sub', text: 'AI 도구를 쓰든, 직접 개발하든 바로빌 문서 하나로 막힘없이 연동할 수 있습니다.' },
      { role: '확인 필요', text: '‘18개 언어’(제안서 9종) · ‘OpenAPI 3.0’ · ‘마크다운·llms.txt’(Phase 1 출시 조건)' }
    ]
  },
  {
    id: 'start', title: '02-4 시작 절차', section: '메인 · 연한 면', status: '제안',
    blocks: [
      { role: 'Eyebrow', text: '시작도 간단하게' },
      { role: 'H2 32/40', text: '테스트부터 운영까지,\n간편하게 바로 시작하세요' },
      { role: 'Step 1', text: '파트너 등록 즉시 인증키 발급' },
      { role: 'Step 2', text: '운영과 같은 테스트 환경 — 테스트 포인트 1만 점 자동 지급' },
      { role: 'Step 3', text: '인증키만 바꿔서 운영 전환 — 별도 승인 없이 전환합니다.' }
    ]
  },
  {
    id: 'facts', title: '사실 · 표현 규칙', section: '전 페이지 공통', status: '규칙',
    blocks: [
      { role: '수치', text: '월 약 700만 건 API 호출 (2026 상반기 월평균, 회사 전체)' },
      { role: '띠 문구', text: 'AWS 서울 리전 운영' },
      { role: '전자세금계산서 전용', text: '국세청 시스템사업자(41000022) · 표준인증 — 다른 상품 페이지에 쓰지 않음' },
      { role: '요금', text: '단가 비공개 · 과금 구조와 ‘파트너 등록 후 단가 확인’ CTA만' },
      { role: '금지', text: '업계 1위 · 국내 최초/유일 · 가장 저렴한 · 모든 API · 근거 없는 ‘실시간·즉시’' }
    ]
  }
]

/* ---------- 2. Product Data — API 상품 13종 + 상황별 솔루션 6종 ---------- */
// type → 상품 이미지의 기본 그래픽(고정 스타일 안에서 바뀌는 것은 변동 요소뿐)
export const TYPE_VISUAL = {
  발행: { component: 'step-flow', variant: 'row', icon: 'file-text' },
  조회: { component: 'node-hub', variant: 'lanes', icon: 'database' },
  검증: { component: 'proof-card', variant: 'boxed', icon: 'shield-check' },
  발송: { component: 'node-hub', variant: 'radial', icon: 'send' },
  구축형: { component: 'monitor-bars', variant: 'flow', icon: 'server' },
  솔루션: { component: 'node-hub', variant: 'lanes', icon: 'repeat' }
}
const P = (no, name, route, type, group, status, extra = {}) => ({ id: extra.id || route.split('/').pop(), no, name, route: extra.id ? '—' : route, type, group, status, ...extra })
export const PRODUCTS = [
  P('1-1', '전자세금계산서', '/api/tax-invoice', '발행', '문서 발행', '운영', {
    icon: 'file-text', subject: '발행 과정과 데이터 연동', message: '간편하고 안정적인 전자세금계산서 발행',
    steps: '작성, 발행, 국세청 전송, 결과 확인', note: '국세청 시스템사업자(41000022) · 표준인증은 이 상품에만', given: true
  }),
  P('1-2', '현금영수증 발행', '/api/cash-receipt', '발행', '문서 발행', '운영', { icon: 'receipt' }),
  P('1-3', '홈택스 매입매출조회', '/api/hometax', '조회', '데이터 조회·수집', '운영', { icon: 'landmark', note: '하루 1회 수집 — ‘실시간’ 표현 금지' }),
  P('1-4', '카드 통합 조회', '/api/card', '조회', '데이터 조회·수집', '운영', { icon: 'credit-card' }),
  P('1-5', '계좌 통합 조회', '/api/bank-account', '조회', '데이터 조회·수집', '운영', { icon: 'building', note: '주기 수집 — ‘정한 주기로’처럼 사실대로' }),
  P('1-6', '사업자등록상태조회', '/api/business-status', '검증', '데이터 조회·수집', '운영', { icon: 'shield-check' }),
  P('1-7', '문자 전송', '/api/sms', '발송', '메시지·팩스 전송', '운영', { icon: 'message-square' }),
  P('1-8', '카카오 메시지 전송', '/api/kakao', '발송', '메시지·팩스 전송', '운영', { icon: 'send' }),
  P('1-9', '팩스 전송', '/api/fax', '발송', '메시지·팩스 전송', '운영', { icon: 'printer' }),
  P('1-10', '예금주 성명·실명 조회', '/api/account-holder', '검증', '데이터 조회·수집', '출시 예정', { icon: 'check' }),
  P('1-11', '제3자세금계산서발급사실조회', '/api/third-party-issuance', '검증', '데이터 조회·수집', '출시 예정', { icon: 'check' }),
  P('1-12', '전자문서', '/api/e-document', '발행', '문서 발행', '2라운드 신규', { icon: 'file-text' }),
  P('1-13', '전자세금계산서 구축형', '/api/tax-invoice-onpremise', '구축형', '문서 발행', '2라운드 신규', { icon: 'server' })
]
export const SOLUTIONS = [
  P('S-1', '회계·경비 데이터 수집', '', '솔루션', '업무 자동화', '제안', { id: 'data-collection',  desc: '은행사, 카드사, 홈택스 개별 접속 없이 우리 시스템에 자동 수집' }),
  P('S-2', '매출증빙 발행', '', '솔루션', '업무 자동화', '제안', { id: 'sales-evidence',  desc: '주문·청구 시스템에서 바로 발행' }),
  P('S-3', '입금 확인·정산', '', '솔루션', '업무 자동화', '제안', { id: 'settlement' }),
  P('S-4', 'SaaS·플랫폼에 탑재', '', '솔루션', '고객·거래처 서비스 제공', '제안', { id: 'embed' }),
  P('S-5', '재판매로 수익화', '', '솔루션', '고객·거래처 서비스 제공', '제안', { id: 'resell' }),
  P('S-6', 'SI·외주 구축', '', '솔루션', '고객·거래처 서비스 제공', '제안', { id: 'si' })
]
export const ALL_PRODUCTS = [...PRODUCTS, ...SOLUTIONS]

/* 상품 이미지 · 고정 스타일 (Frame 39822 값이 들어오면 이 표만 바꾼다) */
export const FIXED_STYLE = [
  ['팔레트', '브랜드 블루 #3369e7 · 네이비 #0b1424 · 잉크 회색 계열 — 톤 7종 안에서만'],
  ['글자', 'Pretendard · 그래픽 안 글자는 컨테이너 비례(cqi)로 같은 밀도'],
  ['라운드', '8 (카드 12)'],
  ['그림자·투명도', '얕은 그림자 1단 · 유리면 투명도만 허용'],
  ['아이콘', 'Lucide 계열 · 선 1.8 · 둥근 끝'],
  ['밀도·여백', '같은 프레임 비율 · 같은 안쪽 여백'],
  ['금지', '과한 3D · 장식용 그라데이션 덩어리 · 근거 없는 수치']
]

/* ---------- 4. Design Tokens ---------- */
const flat = (o, p = '', out = []) => {
  for (const [k, v] of Object.entries(o)) {
    if (k.startsWith('$')) continue
    if (v && typeof v === 'object' && '$value' in v) out.push({ path: p ? `${p}.${k}` : k, value: v.$value, type: v.$type, desc: v.$description })
    else if (v && typeof v === 'object') flat(v, p ? `${p}.${k}` : k, out)
  }
  return out
}
export const TOKENS = flat(tokens)
const byPath = Object.fromEntries(TOKENS.map(t => [t.path, t]))
export function resolveToken(v, depth = 0) {
  const m = typeof v === 'string' && v.match(/^\{(.+)\}$/)
  if (!m || depth > 5) return v
  return resolveToken(byPath[m[1]]?.value, depth + 1)
}
// app/assets/css/main.css @utility 값 (데스크톱 ≥768 / 모바일)
export const TYPE_SCALE = [
  ['Display', 48, 60, 800, 'text-display', '34/44'], ['H1', 40, 52, 800, 'text-h1', '30/40'], ['H2', 32, 40, 800, 'text-h2', '26/34'],
  ['H3', 22, 32, 700, 'text-h3', '20/30'], ['Title', 18, 28, 700, 'text-title', ''], ['Body', 16, 24, 400, 'text-body', ''],
  ['Small', 14, 20, 400, 'text-small', ''], ['Caption', 12, 16, 400, 'text-caption', ''], ['Eyebrow', 14, 24, 700, 'text-eyebrow', '']
]

/* ---------- 유틸리티 ---------- */
export const UTILITIES = [
  {
    id: 'layout', title: 'Layout', desc: '페이지 골격 유틸리티 (1440 기준)',
    rows: [
      ['bb-container', '콘텐츠 1216 · 1440 초과 시 최대 1376 · 좌우 여백 모바일 20 / 태블릿 32'],
      ['bb-section', '섹션 상하 72 / 96 / 120 (모바일 / 태블릿 / 데스크톱)'],
      ['12열 그리드', '열 72 · 간격 32 · 브레이크포인트 sm 640 · md 768 · lg 1024 · xl 1280 · 2xl 1536'],
      ['API 문서 셸', '메뉴 288 · 48 · 본문 784 · 48 · 패널 224 · 48']
    ]
  },
  {
    id: 'type', title: 'Typography', desc: '타이포 유틸리티 — 원문 토큰 이름 그대로',
    rows: TYPE_SCALE.map(([n, fs, lh, w, c, m]) => [c, `${n} · ${fs}/${lh} · ${w}${m ? ` · 모바일 ${m}` : ''}`])
  },
  {
    id: 'color', title: 'Semantic color', desc: '페이지 코드에서는 팔레트 대신 시맨틱 클래스',
    rows: [
      ['text-highlighted / default / toned / muted / dimmed', '본문 위계 5단'],
      ['bg-default / muted / elevated', '면 3단'],
      ['border-default / muted / accented', '선 3단'],
      ['text-accent · bg-accent-soft · border-accent-line', '강조'],
      ['bg-primary', '주 버튼'],
      ['bg-brand-surface', '브랜드 다크 섹션(히어로 등) — 사이트 다크모드와 별개']
    ]
  },
  {
    id: 'review', title: 'Review flags', desc: '검토 전용 — 운영 코드와 분리',
    rows: [
      ['?concept=a|b', '컨셉 전환'], ['?theme=light|dark|system', '테마'], ['?auth=1', '로그인 Mock'], ['?clean=1', '검토 요소(ConfirmTag 등) 숨김']
    ]
  }
]
