// 메인 시안 공통: 폰트·공식 로고·아이콘·화면설계서 메인 콘텐츠 (build*.mjs가 사용)
/**
 * 메인 디자인 컨셉 탐색 — 화면설계서 구성은 동일, 컨셉(스타일·레이아웃 표현)만 다른 3종 HTML 생성
 * 기준 값: Figma 「📐 기준 · Standards」 변수 (Barobill Theme / Layout / Tailwind Primitives)
 * 사용: node design-explorations/build.mjs → design-explorations/out/main-{a,b,c}.html
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '..')
export const font = readFileSync(resolve(root, 'node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2')).toString('base64')

/* ---------- 공식 로고 (AppLogo.vue에서 경로 재사용) ---------- */
const logoSrc = readFileSync(resolve(root, 'app/components/site/AppLogo.vue'), 'utf8')
const paths = [...logoSrc.matchAll(/<path d="([^"]+)"( fill="([^"]+)")? \/>/g)].map(m => ({ d: m[1], fill: m[3] }))
export const sym = paths.slice(0, 3)
export const logo = (color = 'currentColor', h = 26) => `<svg height="${h}" viewBox="0 0 475 57" fill="none" style="color:${color}">${paths.map(p => `<path d="${p.d}" fill="${p.fill ?? 'currentColor'}"${!p.fill && paths.indexOf(p) > 11 ? ' opacity=".72"' : ''}/>`).join('')}</svg>`
export const symbol = (size, extra = '') => `<svg width="${size}" height="${size * 57 / 51}" viewBox="0 0 51 57" fill="none" ${extra}>${sym.map(p => `<path d="${p.d}" fill="${p.fill}"/>`).join('')}</svg>`

/* ---------- 아이콘 (Tabler 경로, stroke) ---------- */
export const I = {
  shield: 'M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z M9 12l2 2 4-4',
  plug: 'M7 12l5 5 M9 10l5 5 M5 19l2-2 M17 7l2-2 M14 4l6 6-3 3-6-6z M10 14l-3 3-3-3 3-3',
  coin: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M14.5 9a2.5 2 0 0 0-2.5-1.5c-1.5 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1 2-2.5 2A2.5 2 0 0 1 9.5 15 M12 6v1.5 M12 16.5V18',
  cloud: 'M7 18a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 9a4 4 0 0 1 0 9z M10 13h4v3h-4z M11 13v-1a1 1 0 0 1 2 0v1',
  split: 'M4 12h6 M10 12l6-6h4 M10 12l6 6h4',
  pulse: 'M3 12h4l2-5 4 10 2-5h6',
  db: 'M12 4c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3z M4 7v10c0 1.7 3.6 3 8 3s8-1.3 8-3V7 M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  key: 'M15 9a4 4 0 1 0-3.5 4L9 15.5V18h2.5v-2h2l1-1 M15 7.5h.01',
  flask: 'M9 3h6 M10 3v6l-5 9a1 1 0 0 0 1 1.5h12a1 1 0 0 0 1-1.5l-5-9V3 M7 15h10',
  swap: 'M4 8h13l-3-3 M20 16H7l3 3',
  arrow: 'M5 12h14 M13 6l6 6-6 6',
  chev: 'M6 9l6 6 6-6',
  plus: 'M12 5v14 M5 12h14',
  doc: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z M14 3v5h5 M10 13l-2 2 2 2 M14 13l2 2-2 2',
  headset: 'M4 14v-2a8 8 0 0 1 16 0v2 M4 14h3v5H5a1 1 0 0 1-1-1z M20 14h-3v5h2a1 1 0 0 0 1-1z',
  check: 'M5 12l5 5 9-10',
  import: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z M4 6v6c0 1.7 3.6 3 8 3 M20 6v4 M16 19h6 M19 16l3 3-3 3',
  receipt: 'M6 3h12v18l-3-2-3 2-3-2-3 2z M9 8h6 M9 12h6',
  bank: 'M3 21h18 M4 10h16 M5 10v8 M9 10v8 M15 10v8 M19 10v8 M12 3l9 5H3z',
  apps: 'M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z',
  chart: 'M4 20V10 M10 20V4 M16 20v-8 M22 20H2',
  tool: 'M14 6a4 4 0 0 0 5 5l-9 9a2 2 0 0 1-3-3z',
  sparkle: 'M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z'
}
export const ic = (k, s = 24, c = 'currentColor', sw = 1.75) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"><path d="${I[k]}"/></svg>`

/* ---------- 콘텐츠 (화면설계서 메인 · 확정 H1) ---------- */
export const C = {
  eyebrow: '기업 업무·데이터 연동 · SINCE 2009',
  h1: ['기술의 연결,', '더 큰 비즈니스 가치'],
  lead: ['기업에 필요한 기술을 하나로, 더 나은 비즈니스를 위한 연결.', '세금계산서 발행부터 홈택스·계좌·카드 조회, 문자·팩스 발송까지 바로빌 API로 완성하세요.'],
  logos: ['카카오', '다이소', '코카콜라', 'W컨셉', '현대벤디스', '국가철도공단', '농협정보시스템', 'KB신용정보', '카카오모빌리티', '후지필름', '토스모바일', 'KT엠모바일'],
  why: [
    { k: 'shield', t: '운영 안정성', d: '오랜 운영 경험과 안정적인 처리 환경을 바탕으로 기업의 지속적인 서비스 운영을 지원합니다.' },
    { k: 'plug', t: '연동 편의성', d: '인증키 즉시 발급부터 무료 테스트, AI 친화적인 개발 문서까지. 개발 부담을 줄이고 효율적인 연동을 지원합니다.' },
    { k: 'coin', t: '비용 경쟁력', d: '합리적인 이용 단가로 초기 도입부터 지속적인 서비스 운영까지 기업의 비용 부담을 줄입니다.' }
  ],
  pillars: [
    { k: 'cloud', t: 'AWS 서울 리전 운영', d: '외부에서 함부로 접근할 수 없도록, 서버를 분리된 내부망에 두고 접근을 통제합니다.' },
    { k: 'split', t: '트래픽 분산 처리', d: '요청이 몰려도 로드밸런서가 API 요청을 여러 서버로 나눠 안정적으로 처리합니다.' },
    { k: 'pulse', t: '실시간 모니터링', d: '이상 징후가 생기면 APM 모니터링으로 감지하고, 담당 채널에 실시간으로 알려 즉시 대응합니다.' },
    { k: 'db', t: '자동 백업', d: '서비스에 영향이 없도록, 트래픽이 적은 시간대에 데이터를 자동으로 백업합니다.' }
  ],
  dev: [
    { t: 'AI로 더 빠르게 개발', d: 'AI 도구가 마크다운 원문 · llms.txt · OpenAPI 3.0으로 바로빌 문서를 추측 없이 읽어, 개발 시간을 줄일 수 있습니다.' },
    { t: '구현용이성을 높이는 명료한 문서', d: '연동이 처음이어도, 친절한 가이드와 바로 호출해 볼 수 있는 Playground로 API를 쉽게 이해합니다.' },
    { t: '풍부한 SDK와 18개 언어 예제코드', d: '어떤 언어를 쓰든, 18개 언어 예제 코드를 그대로 가져다 바로 시작합니다.' }
  ],
  cost: [
    { t: '월 기본료 0원', d: '사용하지 않아도 내야하는 월 기본료는 없습니다.' },
    { t: '연동비 · 도입비 · 유지보수비 · 기술지원비 0원', d: '연동부터 기술 지원까지, API 사용료 외에 추가로 드는 비용은 없습니다.' },
    { t: '필요한 만큼만 내는 종량제', d: '업무량이 늘거나 줄어도, 처리한 건수와 등록한 계좌·카드 수에 맞춰 비용이 정해집니다.' }
  ],
  steps: [
    { k: 'key', t: '파트너 등록 즉시 인증키 발급', d: '테스트·운영 인증키가 함께 발급됩니다. 등록만으로 과금되거나 운영 연동이 시작되지 않습니다.' },
    { k: 'flask', t: '운영과 같은 테스트 환경', d: '테스트 포인트 1만 점이 자동 지급됩니다. 실제 데이터·과금 없이 안전하게 연동을 테스트할 수 있습니다.' },
    { k: 'swap', t: '인증키만 바꿔서 운영 전환', d: '별도 승인 없이 전환합니다.' }
  ],
  sol: [
    { g: '업무 자동화', items: [
      { k: 'import', t: 'ERP에 계좌·카드·홈택스 내역 연동', d: '은행사, 카드사, 홈택스 개별 접속 없이 우리 시스템에 자동 수집', chips: ['계좌', '카드', '홈택스'], l: '회계·경비 데이터 수집' },
      { k: 'receipt', t: '세금계산서·현금영수증 발행 연동', d: '주문·청구 시스템에서 바로 발행', chips: ['세금계산서', '현금영수증'], l: '매출증빙 발행' },
      { k: 'bank', t: '입금 내역 확인·정산', d: '흩어진 계좌의 입금 내역을 한 번에 통합 조회', chips: ['계좌'], l: '입금 확인·정산' }] },
    { g: '고객·거래처 서비스 제공', items: [
      { k: 'apps', t: '우리 서비스에 탑재', d: 'SaaS·플랫폼 안에서 고객사가 발행·조회', chips: [], l: 'SaaS·플랫폼에 탑재' },
      { k: 'chart', t: 'API 재판매로 수익 확장', d: '판매가는 직접 정하고 매월 정산', chips: [], l: '재판매로 수익화(리셀)' },
      { k: 'tool', t: '고객사 시스템 구축', d: 'SI·외주로 납품하고 고객사에 이관', chips: [], l: 'SI·외주 구축' }] }
  ],
  cases: [
    { q: '“…당사가 사용하고있는 사이트와 연동되어 사이트에서 바로 세금계산서 발행되어 수 천 건에 해당하는 세금계산서를 편리하게 발행하고 있습니다.”', c: '㈜더블유컨셉코리아', i: '이커머스(패션 플랫폼)', y: '2012년', m: 'W CONCEPT' },
    { q: '“API연동 경험이 없더라도 바로빌 개발자센터를 통한다면 어렵지 않게, 문제없이 구현이 가능할 것 입니다.”', c: '㈜비락', i: '식음료 제조(유제품·음료)', y: '2022년' },
    { q: '“…월 마감 후 계산서 맞추는 작업 시간을 대폭 감소시켜 업무 효율을 향상 시켰습니다.”', c: '학교법인 인제학원', i: '교육·의료(인제대·백병원)', y: '2020년' }
  ],
  faq: [
    ['요금은 어떻게 정해지나요?', '상품마다 다릅니다. 세금계산서·문자처럼 처리한 건수만큼 내는 상품이 있고, 계좌·카드·홈택스 조회처럼 등록한 계좌·카드·사업자 수만큼 매월 내는 상품이 있습니다. 상품별 단가는 파트너 등록 후 콘솔에서 확인할 수 있습니다.'],
    ['월 기본료나 초기 연동비가 있나요?'], ['어디까지 테스트할 수 있나요?'], ['가입부터 운영 전환까지 얼마나 걸리나요?'], ['사용자 수나 계정 수에 제한이 있나요? 늘리면 비용이 드나요?']
  ],
  products: [['문서 발행', ['전자세금계산서 발행', '전자세금계산서 구축형', '현금영수증 발행', '전자문서']], ['데이터 조회·수집', ['계좌 통합 조회', '카드 통합 조회', '홈택스 매입매출조회', '사업자등록상태조회', '예금주 성명·실명 조회', '제3자세금계산서발급사실조회']], ['메시지·팩스 전송', ['카카오 메시지 전송', '문자 전송', '팩스 전송']]]
}

