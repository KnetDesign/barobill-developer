#!/usr/bin/env node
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
const font = readFileSync(resolve(root, 'node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2')).toString('base64')

/* ---------- 공식 로고 (AppLogo.vue에서 경로 재사용) ---------- */
const logoSrc = readFileSync(resolve(root, 'app/components/site/AppLogo.vue'), 'utf8')
const paths = [...logoSrc.matchAll(/<path d="([^"]+)"( fill="([^"]+)")? \/>/g)].map(m => ({ d: m[1], fill: m[3] }))
const sym = paths.slice(0, 3)
const logo = (color = 'currentColor', h = 26) => `<svg height="${h}" viewBox="0 0 475 57" fill="none" style="color:${color}">${paths.map(p => `<path d="${p.d}" fill="${p.fill ?? 'currentColor'}"${!p.fill && paths.indexOf(p) > 11 ? ' opacity=".72"' : ''}/>`).join('')}</svg>`
const symbol = (size, extra = '') => `<svg width="${size}" height="${size * 57 / 51}" viewBox="0 0 51 57" fill="none" ${extra}>${sym.map(p => `<path d="${p.d}" fill="${p.fill}"/>`).join('')}</svg>`

/* ---------- 아이콘 (Tabler 경로, stroke) ---------- */
const I = {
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
const ic = (k, s = 24, c = 'currentColor', sw = 1.75) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"><path d="${I[k]}"/></svg>`

/* ---------- 콘텐츠 (화면설계서 메인 · 확정 H1) ---------- */
const C = {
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

/* ---------- 컨셉 정의 ---------- */
const T = {
  a: { name: 'unused', bg: '#ffffff', ink: '#0f1729', sub: '#4b5565', mute: '#6b7280', line: '#e5e8ef', soft: '#f5f7fb', pri: '#2962ff', priInk: '#1d45b2', priSoft: '#f2f6ff', dark: '#0f1a3d', radius: 16, heroDark: false },
  b: { name: 'A · 견고함 (Deep Navy)', bg: '#ffffff', ink: '#0e1a33', sub: '#3f4c63', mute: '#5c6880', line: '#dde2ea', soft: '#f3f5f8', pri: '#13306b', priInk: '#13306b', priSoft: '#e8edf5', dark: '#0b1a3a', radius: 6, heroDark: true },
  c: { name: 'B · 혁신성 (Vivid Blue)', bg: '#ffffff', ink: '#0a1a3f', sub: '#3a4a6b', mute: '#5a6a88', line: '#dbe6f5', soft: '#eefbfd', pri: '#1f5eff', priInk: '#1747d1', priSoft: '#e3f6fa', dark: '#0a3cd6', radius: 20, heroDark: false }
}

function page(key) {
  const t = T[key]
  const isA = key === 'a', isB = key === 'b', isC = key === 'c'
  const btn = (label, kind = 'pri', dark = false) => `<span class="btn ${kind}${dark ? ' on-dark' : ''}">${label}</span>`
  const link = label => `<span class="lnk">${label} ${ic('arrow', 18)}</span>`
  const head = (eb, title, lead, opts = {}) => `<div class="head ${opts.split ? 'split' : ''} ${opts.center ? 'center' : ''}"><div><p class="eb">${eb}</p><h2>${title}</h2></div>${lead ? `<p class="lead">${lead}</p>` : ''}</div>`
  const glow = (w, x, y, op = .5) => `<div class="glow" style="width:${w}px;height:${w}px;left:${x}px;top:${y}px;opacity:${op}"></div>`

  /* GNB */
  const gnb = `<header class="gnb ${t.heroDark ? 'dark' : ''}"><div class="gnb-in">${logo(t.heroDark ? '#fff' : t.ink, 22)}<nav><span>API 소개 ${ic('chev', 16)}</span><span>API 개발 문서</span><span>요금 안내</span><span>고객지원·리소스 ${ic('chev', 16)}</span></nav><div class="gnb-r"><span class="ghost">로그인</span>${btn('테스트 시작하기', 'pri sm')}</div></div></header>`

  /* 01 HERO */
  let hero
  if (isA) {
    hero = `<section class="hero-a"><div class="wrap hero-grid">
      <div><p class="eb">${C.eyebrow}</p><h1>${C.h1.join('<br>')}</h1><p class="lead">${C.lead.join('<br>')}</p><div class="btns">${btn('테스트 시작하기')}${btn('견적 문의', 'out')}</div>
      <div class="hero-proof"><span><b>2009</b>년부터</span><i></i><span>국세청 지정 시스템사업자</span></div></div>
      <div class="ui-stack">
        <div class="ui-card main"><div class="ui-top"><span class="dotrow"><i></i><i></i><i></i></span><span>전자세금계산서 발행</span></div>
          <div class="ui-body"><div class="ui-row"><span>공급자</span><b>(주)우리회사</b></div><div class="ui-row"><span>공급받는자</span><b>(주)거래처</b></div><div class="ui-row"><span>상태</span><b class="ok">${ic('check', 14)} 국세청 전송 완료</b></div><div class="code-mini"><span class="m">POST</span> /tax-invoice/issue<br><span class="c">200 OK</span></div></div></div>
        <div class="ui-card s1">${ic('bank', 20, t.pri)}<div><b>계좌 통합 조회</b><span>입금 내역 수집</span></div></div>
        <div class="ui-card s2">${ic('receipt', 20, t.pri)}<div><b>카드 통합 조회</b><span>법인카드 사용 내역</span></div></div>
        <div class="ui-card s3">${ic('sparkle', 20, t.pri)}<div><b>카카오 알림톡</b><span>발행 알림 전송</span></div></div>
      </div></div></section>
      <div class="logos-a"><div class="wrap"><p>바로빌 API를 이용하는 기업</p><div class="logo-row">${C.logos.slice(0, 8).map(l => `<span>${l}</span>`).join('')}</div></div></div>`
  } else if (isB) {
    const slabs = [['고객사 시스템', 'ERP · SaaS · 쇼핑몰'], ['바로빌 API', 'REST · SOAP'], ['운영 인프라', 'AWS 서울 리전 · 트래픽 분산 · 실시간 모니터링 · 자동 백업'], ['연동 기관', '국세청 · 은행 · 카드사 · 통신사']]
    hero = `<section class="hero-b"><div class="grid-bg"></div>
      <div class="wrap hero-grid">
        <div><p class="eb">${C.eyebrow}</p><h1>${C.h1.join('<br>')}</h1><p class="lead">${C.lead.join(' ')}</p><div class="btns">${btn('테스트 시작하기', 'white', true)}${btn('견적 문의', 'out', true)}</div></div>
        <div class="strata">${slabs.map((x, i) => `<div class="slab ${i === 1 ? 'slab-core' : ''}"><span class="si">${String(i + 1).padStart(2, '0')}</span><div><b>${x[0]}</b><small>${x[1]}</small></div>${i === 1 ? symbol(28) : `<i class="st"></i>`}</div>`).join('<div class="joint"></div>')}</div>
      </div>
      <div class="statband"><div class="wrap sb-row"><div><b>2009</b><span>년부터 API 운영</span></div><div><b>25만</b><span>누적 고객사</span></div><div><b>약 700만 건</b><span>월평균 API 호출</span></div><div><b>93.3%</b><span>2009년 연동 고객 유지율</span></div></div></div>
      <div class="logos-b"><div class="wrap logo-row">${C.logos.slice(0, 8).map(l => `<span>${l}</span>`).join('')}</div></div></section>`
  } else {
    hero = `<section class="hero-c"><svg class="flowbg" viewBox="0 0 1440 720" preserveAspectRatio="none" fill="none">${[0, 1, 2, 3, 4].map(i => `<path d="M-40 ${560 - i * 70} C 420 ${520 - i * 60}, 760 ${700 - i * 90}, 1480 ${300 - i * 40}" stroke="rgba(110,231,240,${0.10 + i * 0.05})" stroke-width="${1 + i * 0.4}"/>`).join('')}</svg>
      <div class="wrap hero-grid">
        <div><p class="eb">${C.eyebrow}</p><h1>${C.h1.join('<br>')}</h1><p class="lead">${C.lead.join(' ')}</p><div class="btns">${btn('테스트 시작하기', 'white lg')}${btn('견적 문의', 'out lg', true)}</div></div>
        <div class="connect">
          <div class="req"><div class="rq-top"><span class="m">POST</span>/tax-invoice/issue<em>REST</em></div><div class="rq-body"><i style="width:72%"></i><i style="width:54%"></i><i style="width:64%"></i></div><div class="rq-res"><span class="okdot"></span>200 OK · 국세청 전송 완료</div></div>
          <div class="speed">${C.steps.map((x, i) => `<div><span>${ic(x.k, 18, '#0a1a3f')}</span><b>${x.t}</b></div>`).join('')}</div>
          <div class="dest">${['국세청', '은행', '카드사', '통신사'].map(n => `<span>${n}</span>`).join('')}</div>
        </div>
      </div>
      <div class="logos-c"><div class="wrap logo-row">${C.logos.slice(0, 8).map(l => `<span>${l}</span>`).join('')}</div></div></section>`
  }

  /* 02 WHY */
  const whyVis = [
    `<div class="donut"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" stroke="var(--line)" stroke-width="12" fill="none"/><circle cx="60" cy="60" r="50" stroke="var(--pri)" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="293 314" transform="rotate(-90 60 60)"/></svg><b>93.3%</b></div><p class="vcap">2009년 연동 고객 유지율<small>2026년 11월 조사 기준</small></p>`,
    `<div class="mini-code"><span class="m">POST</span> /tax-invoice<i style="width:70%"></i><i style="width:46%"></i><i style="width:58%"></i></div><div class="chips2"><span>API 문서</span><span>REST</span><span>SOAP</span><span>예제 코드</span></div>`,
    `<p class="vt">월 이용 비용 비교</p><div class="cbar"><span>바로빌</span><i class="me" style="width:28%"></i></div><div class="z0"><em>도입비 0원</em><em>기본료 0원</em><em>유지보수비 0원</em></div><div class="cbar"><span>A사</span><i style="width:57%"></i></div><div class="cbar"><span>B사</span><i style="width:100%"></i></div>`
  ]
  const why = `<section class="sec why"><div class="wrap">${head('WHY BAROBILL', '기업이 원하는 API,<br>바로빌을 선택하는 이유 3가지', '바로빌은 2009년부터 쌓아 온 운영 노하우, 빠르고 간편한 연동, 합리적인 단가로 선택받습니다.', { split: true })}
    <div class="why-grid">${C.why.map((w, i) => `<div class="why-card"><div class="why-lab">${ic(w.k, 22, 'var(--pri)')}<b>${w.t}</b></div><div class="why-vis">${whyVis[i]}</div><p>${w.d}</p></div>`).join('')}</div></div></section>`

  /* 02-1 STABILITY */
  const stab = isC
    ? `<section class="sec stab-c"><div class="wrap">${head('01 운영 안정성', '연동 후, 운영은<br>바로빌이 함께 합니다', '매달 약 700만 건을 처리하는 안정적인 엔진을 그대로 연동하세요. 서버·장애 대응·백업과 국세청·은행·카드사 정책 변화 대응까지 바로빌이 맡습니다.', { split: true })}
      <div class="nums"><div><b>25만</b><span>누적 고객사 수</span><small>2026년 11월 11일 기준, 누적 고객사</small></div><div><b>약 700만 건</b><span>월평균 API 호출</span><small>2026년 상반기 월평균, 테스트 호출 제외</small></div><div><b>93.3%</b><span>2009년 연동 고객 유지율</span><small>2026년 11월 조사 기준</small></div></div>
      <div class="p4">${C.pillars.map(p => `<div>${ic(p.k, 28, 'var(--pri)')}<b>${p.t}</b><p>${p.d}</p></div>`).join('')}</div></div></section>`
    : `<section class="sec stab dark-sec">${isB ? glow(700, 900, -200, .35) : ''}<div class="wrap two">
      <div class="panel">${isB ? `<div class="panel-sym">${symbol(220)}</div>` : ''}<div class="topnode">${ic('cloud', 26, 'var(--pri)')}<b>AWS 서울 리전 운영</b></div><svg class="tree" viewBox="0 0 520 70" fill="none"><path d="M260 0V34 M86 70V34H434V70 M260 34V70" stroke="rgba(255,255,255,.28)"/></svg><div class="subnodes">${C.pillars.slice(1).map(p => `<div>${ic(p.k, 22, 'var(--pri)')}<b>${p.t}</b></div>`).join('')}</div></div>
      <div>${head('01 운영 안정성', '연동 후, 운영은<br>바로빌이 함께 합니다', '매달 약 700만 건을 처리하는 안정적인 엔진을 그대로 연동하세요. 서버·장애 대응·백업과 국세청·은행·카드사 정책 변화 대응까지 바로빌이 맡습니다.')}
      <div class="acc">${C.pillars.map((p, i) => `<div class="ai ${i === 0 ? 'open' : ''}"><div class="ah"><b>${p.t}</b>${ic(i === 0 ? 'chev' : 'chev', 20)}</div>${i === 0 ? `<p>${p.d}</p>` : ''}</div>`).join('')}</div></div></div></section>`

  /* 02-2 INTEGRATION */
  const term = `<div class="term"><div class="tbar"><i></i><i></i><i></i><span>terminal</span></div><p><span class="pr">&gt;</span> 바로빌 현금영수증 발행 연동 코드 작성해 줘</p><p class="mu">· llms.txt에서 관련 문서를 찾았습니다</p><p class="mu">· 현금영수증 문서(.md)를 읽었습니다</p><p><span class="ok">✓</span> 코드 작성 완료</p><p class="mu">참조: 현금영수증 발행 API 문서</p></div>`
  const docwin = `<div class="docwin"><div class="dbar">${logo(isB ? '#fff' : t.ink, 14)}<span class="ai-btn">${ic('sparkle', 12, '#fff')} AI로 열기</span></div><div class="dbody"><div class="dnav">${[70, 55, 80, 62, 74, 50].map((w, i) => `<i style="width:${w}%" class="${i === 2 ? 'on' : ''}"></i>`).join('')}</div><div class="dmain"><b>현금영수증 발행</b><i style="width:90%"></i><i style="width:76%"></i><div class="dcode"><i style="width:70%"></i><i style="width:48%"></i><i style="width:60%"></i></div></div></div></div>`
  const integ = `<section class="sec integ ${isB ? 'soft-sec' : ''}"><div class="wrap two rev">
    <div>${head('02 연동 편의성', 'AI로 더 빠르게,<br>기술지원은 확실하게', 'AI 도구를 쓰든, 직접 개발하든 바로빌 문서 하나로 막힘없이 연동할 수 있습니다.')}
    <div class="acc light">${C.dev.map((p, i) => `<div class="ai ${i === 0 ? 'open' : ''}"><div class="ah"><b>${p.t}</b>${ic('chev', 20)}</div>${i === 0 ? `<p>${p.d}</p>` : ''}</div>`).join('')}</div>
    <p class="support">${ic('headset', 18, 'var(--pri)')} 연동 개발 중 막히면 전담 엔지니어가 1:1로 도와드립니다.</p>${link('API 개발 문서 보기')}</div>
    <div class="vis-box">${docwin}${term}<div class="quote-node"><p>“빠르게 도입하고 운영 전환할 수 있는 서비스”</p><span><b>주식회사 지구하다 김** 차장</b>2026년 10월 연동 경험 설문</span></div></div></div></section>`

  /* 02-3 COST */
  const reasons = [['단가', 100], ['개발 환경', 50], ['서비스 범위', 17]]
  const cost = `<section class="sec cost"><div class="wrap two">
    <div class="vis-box cost-vis">${isC ? `<div class="zero"><b>0<small>원</small></b><span>월 기본료 · 연동비 · 도입비 · 유지보수비 · 기술지원비</span></div>` : ''}<div class="survey"><b>바로빌을 선택한 이유</b>${reasons.map(([r, w], i) => `<div class="sv"><span class="${i === 0 ? 'top' : ''}"><em>${i + 1}</em>${r}</span><i><s style="width:${w}%" class="${i === 0 ? 'me' : ''}"></s></i></div>`).join('')}<small>2026년 10월 연동 경험 설문</small></div></div>
    <div>${head('03 비용 경쟁력', '도입 비용은 ZERO<br>운영은 경제적으로', '합리적인 이용 단가는 물론, 별도의 도입비·유지보수비·기술지원비도 없습니다. 비용의 차이를 경험하세요.')}
    <div class="acc light">${C.cost.map((p, i) => `<div class="ai ${i === 0 ? 'open' : ''}"><div class="ah"><b>${p.t}</b>${ic('chev', 20)}</div>${i === 0 ? `<p>${p.d}</p>` : ''}</div>`).join('')}</div>
    <p class="support">파트너 등록 후 콘솔에서 단가를 확인할 수 있습니다.</p>${link('요금 안내 보기')}</div></div></section>`

  /* 02-4 STEPS */
  const steps = `<section class="sec steps ${isC ? 'blue-sec' : 'soft-sec'}"><div class="wrap">${head('시작도 간단하게', '테스트부터 운영까지,<br>간편하게 바로 시작하세요', '파트너 등록하면 테스트·운영 인증키가 바로 발급됩니다. 연동 상담이 필요하시면 운영팀이 신속하게 도와드립니다.', { split: true })}
    <div class="stp">${C.steps.map((s, i) => `<div><span class="sn">${ic(s.k, 26, isC ? '#fff' : 'var(--pri)')}</span><small>STEP ${i + 1}</small><b>${s.t}</b><p>${s.d}</p></div>`).join('')}</div>
    <div class="btns center">${btn('테스트 시작하기', isC ? 'white' : 'pri')}<span class="lnk ${isC ? 'w' : ''}">연동 상담 ${ic('arrow', 18)}</span></div></div></section>`

  /* 03 SOLUTIONS */
  const sol = `<section class="sec sol"><div class="wrap">${head('상황별 솔루션', '우리 회사에 필요한 API,<br>업무 목적에 맞게 선택하세요', '')}
    ${C.sol.map(g => `<h3>${g.g}</h3><div class="sol-grid">${g.items.map(s => `<div class="sol-card">${isA ? '' : `<span class="sic">${ic(s.k, 22, 'var(--pri)')}</span>`}<b>${s.t}</b><p>${s.d}</p>${s.chips.length ? `<div class="chips">${s.chips.map(c => `<span>${c}</span>`).join('')}</div>` : ''}<span class="lnk sm">${s.l} ${ic('arrow', 16)}</span></div>`).join('')}</div>`).join('')}</div></section>`

  /* 04 CASES */
  const cs = `<section class="sec cases ${isB ? 'soft-sec' : ''}"><div class="wrap">${head('고객 사례', '고객이 직접 경험한 효과를<br>도입 사례로 확인하세요', '', { center: true })}
    <div class="case-grid"><div class="feat">${isB ? glow(420, 380, -120, .5) : ''}<span class="mark">${C.cases[0].m}</span><div class="ftx"><p>${C.cases[0].q}</p><span><b>${C.cases[0].c}</b> · ${C.cases[0].i}</span><small><em>전자세금계산서</em><em>휴폐업조회</em>도입 시기 ${C.cases[0].y}</small></div></div>
    <div class="smalls">${C.cases.slice(1).map(c => `<div class="sm-card"><p>${c.q}</p><span><b>${c.c}</b> · ${c.i}</span><small>도입 시기 ${c.y}</small></div>`).join('')}</div></div>
    <div class="center mt">${link('고객사 레퍼런스 더보기')}</div></div></section>`

  /* 05 FAQ */
  const faq = `<section class="sec faq"><div class="wrap faq-grid"><div><p class="eb">자주 묻는 질문</p><h2>시작하기 전에<br>많이 묻는 것</h2>${link('질문 전체 보기')}</div>
    <div class="fq">${C.faq.map(([q, a], i) => `<div class="${i === 0 ? 'open' : ''}"><div class="ah"><b>${q}</b>${ic(i === 0 ? 'chev' : 'plus', 20)}</div>${a ? `<p>${a}</p>` : ''}</div>`).join('')}</div></div></section>`

  /* 06 CTA */
  const cta = `<section class="cta">${isB ? glow(800, 320, -300, .5) : ''}${isC ? symbol(380, 'class="cta-sym"') : ''}<div class="wrap center"><h2>바로빌 API<br>지금 무료로 시작하세요</h2><div class="btns center">${btn('바로 시작하기', isC ? 'white' : 'pri', true)}${btn('문의하기', 'out', true)}${btn('소개자료 요청하기', 'out', true)}</div><p class="cta-sub">문서부터 보고 싶다면 <u>API 개발 문서</u></p></div></section>`

  /* FOOTER */
  const foot = `<footer><div class="wrap"><p class="ft">바로빌 API 라인업</p><div class="fcols">${C.products.map(([g, its]) => `<div><b>${g}</b>${its.map(x => `<span>${x}</span>`).join('')}</div>`).join('')}<div></div></div>
    <div class="fbot"><div>${logo(t.ink, 22)}<p>바로빌은 ERP·솔루션·쇼핑몰 등 사내 시스템에 전자세금계산서·현금영수증·홈택스 수집·계좌·카드 조회를 연결하는 비즈니스 데이터 API 서비스입니다.</p><small>국세청 지정 시스템사업자(41000022) · 전자세금계산서 표준인증(v3.0) · 2009년부터 API 제공</small></div>
    <div class="cs"><small>고객센터</small><b>1544-9256</b><span>이메일 barobill@knetbiz.com</span><span>운영시간 평일 09:00~18:00(점심 12:00~13:00) / 주말·공휴일 제외</span></div></div>
    <p class="copy">(주)케이넷 · 대표 이천호 · 사업자등록번호 416-81-38772 · 통신판매업신고 제2010-75호<br>광주광역시 북구 첨단과기로208번길 43-22, B1901~1903 · © 2026 BAROBILL (KNET Co., Ltd.) All rights reserved.</p></div></footer>`

  return `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=1440"><title>Main ${t.name}</title><style>${css(t, key)}</style></head><body class="c-${key}">${gnb}${hero}${why}${stab}${integ}${cost}${steps}${sol}${cs}${faq}${cta}${foot}</body></html>`
}

/* ---------- CSS ---------- */
function css(t, key) {
  const R = t.radius
  const isB = key === 'b', isC = key === 'c', isA = key === 'a'
  return `
@font-face{font-family:Pretendard;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0}
:root{--ink:${t.ink};--sub:${t.sub};--mute:${t.mute};--line:${t.line};--soft:${t.soft};--pri:${t.pri};--priInk:${t.priInk};--priSoft:${t.priSoft};--dark:${t.dark};--r:${R}px}
html,body{width:1440px}
body{font-family:Pretendard,sans-serif;color:var(--ink);background:${t.bg};word-break:keep-all;letter-spacing:-.01em;-webkit-font-smoothing:antialiased}
.wrap{width:1216px;margin:0 auto;position:relative}
.eb{font-size:14px;line-height:24px;font-weight:700;color:var(--pri);letter-spacing:.02em}
h1{font-size:${isC ? 72 : 56}px;line-height:${isC ? 84 : 68}px;font-weight:${isC ? 800 : 700};letter-spacing:-.03em;margin-top:16px}
h2{font-size:${isC ? 44 : 40}px;line-height:${isC ? 56 : 52}px;font-weight:${isA ? 700 : 800};letter-spacing:-.025em;margin-top:12px}
h3{font-size:24px;line-height:36px;font-weight:700;margin:56px 0 20px}
.lead{font-size:18px;line-height:30px;color:var(--sub)}
.btns{display:flex;gap:12px;margin-top:40px;align-items:center}.btns.center{justify-content:center}
.btn{display:inline-flex;align-items:center;justify-content:center;height:52px;padding:0 28px;border-radius:${isC ? 999 : 10}px;font-size:16px;font-weight:700;white-space:nowrap}
.btn.sm{height:40px;padding:0 18px;font-size:14px;border-radius:${isC ? 999 : 8}px}.btn.lg{height:60px;padding:0 34px;font-size:17px}
.btn.pri{background:var(--pri);color:#fff}.btn.out{border:1.5px solid ${isA ? 'var(--line)' : 'var(--ink)'};color:var(--ink);background:#fff}
.btn.white{background:#fff;color:var(--pri)}
.btn.out.on-dark{background:transparent;border-color:rgba(255,255,255,.4);color:#fff}
.lnk{display:inline-flex;align-items:center;gap:6px;font-size:16px;font-weight:700;color:var(--priInk);margin-top:28px}.lnk.sm{font-size:14px;margin-top:auto;padding-top:24px}.lnk.w{color:#fff;margin-top:0}
.center{text-align:center}.mt{margin-top:48px}
.sec{padding:${isA ? 136 : 120}px 0;position:relative;overflow:hidden}
.soft-sec{background:var(--soft)}
.head.split{display:grid;grid-template-columns:592px 488px;justify-content:space-between;align-items:end}.head.center{text-align:center}
.head .lead{margin-top:16px}.head.split .lead{margin:0}
.two{display:grid;grid-template-columns:696px 488px;justify-content:space-between;align-items:center}.two.rev>div:first-child{order:2}
.glow{position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(41,98,255,.9),rgba(0,174,255,.35) 40%,transparent 70%);filter:blur(40px);pointer-events:none}
/* GNB */
.gnb{height:64px;border-bottom:1px solid var(--line);background:#fff;position:relative;z-index:5}.gnb.dark{background:var(--dark);border-color:rgba(255,255,255,.08);color:#fff}
.gnb-in{height:64px;padding:0 32px;display:flex;align-items:center;gap:40px}
.gnb nav{display:flex;gap:32px;flex:1;font-size:16px;font-weight:600}.gnb nav span{display:flex;align-items:center;gap:4px}
.gnb-r{display:flex;align-items:center;gap:16px;font-size:14px;font-weight:600}
/* HERO A */
.hero-a{padding:96px 0 104px;background:linear-gradient(180deg,#f7f9ff,#fff)}
.hero-grid{display:grid;grid-template-columns:560px 1fr;gap:64px;align-items:center}
.hero-a .lead{margin-top:24px}
.hero-proof{display:flex;align-items:center;gap:16px;margin-top:48px;font-size:14px;color:var(--mute)}.hero-proof b{color:var(--ink)}.hero-proof i{width:1px;height:14px;background:var(--line)}
.ui-stack{position:relative;height:460px}
.ui-card{position:absolute;background:#fff;border:1px solid var(--line);border-radius:16px;box-shadow:0 24px 48px -20px rgba(15,23,41,.18)}
.ui-card.main{left:0;top:30px;width:400px}
.ui-top{display:flex;align-items:center;gap:12px;padding:14px 20px;border-bottom:1px solid var(--line);font-size:14px;font-weight:700}
.dotrow{display:flex;gap:6px}.dotrow i{width:8px;height:8px;border-radius:50%;background:var(--line)}
.ui-body{padding:20px}.ui-row{display:flex;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--soft);font-size:14px}.ui-row span{color:var(--mute)}
.ok{color:#0f9960;display:flex;align-items:center;gap:4px}
.code-mini{margin-top:16px;background:#0f1729;border-radius:10px;padding:16px;font:13px/22px monospace;color:#c7d2fe}.code-mini .m{color:#6d94ff;font-weight:700}.code-mini .c{color:#5eead4}
.ui-card.s1,.ui-card.s2,.ui-card.s3{display:flex;align-items:center;gap:12px;padding:14px 18px;font-size:13px}.ui-card b{display:block;font-size:14px}.ui-card span{color:var(--mute)}
.ui-card.s1,.ui-card.s2,.ui-card.s3{left:424px;width:168px;box-shadow:0 12px 24px -14px rgba(15,23,41,.2)}.s1{top:60px}.s2{top:160px}.s3{top:260px}
.ui-stack::after{content:'';position:absolute;left:400px;top:120px;width:24px;height:200px;border-top:1px dashed var(--line);border-bottom:1px dashed var(--line)}
.logos-a{padding:40px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}.logos-a p{font-size:13px;color:var(--mute);text-align:center}
.logo-row{display:flex;justify-content:space-between;margin-top:20px;font-size:19px;font-weight:800;color:#a3abba;letter-spacing:-.02em}
/* HERO B */
.hero-b{background:var(--dark);color:#fff;padding:96px 0 0;position:relative;overflow:hidden}
.grid-bg{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px);background-size:48px 48px}
.hero-b .hero-grid{grid-template-columns:540px 600px;justify-content:space-between}
.hero-b .eb{color:#6d94ff}.hero-b .lead{color:rgba(255,255,255,.68);margin-top:24px}
.orbit{position:relative;height:480px}.flow{position:absolute;inset:0;width:100%;height:100%}
.core{position:absolute;left:220px;top:160px;width:160px;height:160px;border-radius:40px;background:linear-gradient(145deg,rgba(41,98,255,.35),rgba(9,18,48,.9));border:1px solid rgba(120,160,255,.35);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;box-shadow:0 0 80px rgba(41,98,255,.45)}
.core span{font-size:12px;font-weight:800;letter-spacing:.12em;color:#c7d6ff}
.glass{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-radius:12px;backdrop-filter:blur(8px)}
.sys{position:absolute;left:0;top:176px;padding:14px;width:120px;display:flex;flex-direction:column;gap:6px}.sys small{font-size:11px;color:rgba(255,255,255,.5)}.sys b{font-size:14px;padding:6px 8px;border-radius:8px;background:rgba(255,255,255,.06)}
.pt{position:absolute;right:0;width:96px;height:44px;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700}
.logos-b{margin-top:72px;padding:28px 0;border-top:1px solid rgba(255,255,255,.08);position:relative}.logos-b .logo-row{margin:0 auto;color:rgba(255,255,255,.4)}
/* HERO C */
.hero-c{padding:104px 0 64px;background:var(--soft)}
.hero-c-row{display:flex;justify-content:space-between;align-items:end;margin-top:32px}.hero-c-row .btns{margin:0}
.bento{display:grid;grid-template-columns:1.25fr 1fr 1fr;gap:20px;margin-top:64px}
.bento>div{height:300px;border-radius:var(--r);padding:32px;position:relative;overflow:hidden;display:flex;flex-direction:column}
.bento b{font-size:26px;line-height:36px;font-weight:800;margin-top:14px;letter-spacing:-.02em}
.tag{align-self:flex-start;font-size:13px;font-weight:700;padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.18)}
.b1{background:var(--pri);color:#fff}.b2{background:var(--dark);color:#fff}.b3{background:#fff;color:var(--ink)}.b3 .tag{background:var(--priSoft);color:var(--priInk)}
.sym-deco{position:absolute;right:-10px;bottom:-30px;opacity:.9;filter:drop-shadow(0 10px 30px rgba(0,0,0,.2))}
.bars{display:flex;align-items:end;gap:10px;height:110px;margin-top:auto}.bars i{flex:1;background:linear-gradient(#4c8aff,#2962ff);border-radius:8px 8px 2px 2px}
.bubble{margin-top:auto;align-self:flex-start;background:var(--priSoft);color:var(--priInk);padding:12px 16px;border-radius:16px 16px 16px 4px;font-size:14px;font-weight:700;display:flex;gap:6px;align-items:center}
.logos-c{padding:36px 0;background:var(--soft)}.logos-c .logo-row{margin:0 auto}
/* WHY */
.why-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:32px;margin-top:64px}
.why-card{display:flex;flex-direction:column;${isC ? 'background:var(--soft);border-radius:var(--r);padding:32px' : ''}}
.why-lab{display:flex;align-items:center;gap:10px;justify-content:${isC ? 'flex-start' : 'center'}}.why-lab b{font-size:22px}
.why-vis{margin-top:24px;height:300px;border-radius:var(--r);${isC ? 'background:#fff' : `border:1px solid var(--line);background:${isB ? '#fafbfd' : 'var(--soft)'}`};padding:32px;display:flex;flex-direction:column;justify-content:center;align-items:center}
.why-card>p{margin-top:24px;font-size:16px;line-height:26px;color:var(--sub);text-align:${isC ? 'left' : 'center'}}
.donut{position:relative;width:140px;height:140px}.donut svg{width:140px;height:140px}.donut b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:800}
.vcap{margin-top:16px;font-size:14px;font-weight:600;text-align:center}.vcap small{display:block;font-size:12px;color:var(--mute);font-weight:400;margin-top:2px}
.mini-code{width:100%;background:#0f1729;border-radius:12px;padding:18px;font:12px/18px monospace;color:#c7d2fe}.mini-code .m{color:#6d94ff;font-weight:700}.mini-code i{display:block;height:6px;border-radius:3px;background:#2a3550;margin-top:10px}
.chips2{display:flex;flex-wrap:wrap;gap:6px;margin-top:16px;justify-content:center}.chips2 span{font-size:12px;font-weight:700;padding:4px 10px;border-radius:999px;background:#fff;border:1px solid var(--line)}
.vt{align-self:flex-start;font-size:14px;font-weight:700}.cbar{width:100%;display:grid;grid-template-columns:52px 1fr;align-items:center;margin-top:14px;font-size:14px}.cbar i{height:20px;border-radius:0 6px 6px 0;background:#cfd6e4}.cbar i.me{background:var(--pri)}
.z0{width:100%;padding-left:52px;display:flex;gap:4px;margin-top:6px}.z0 em{font-style:normal;font-size:11px;font-weight:700;color:var(--priInk);border:1px solid var(--priSoft);background:#fff;padding:2px 6px;border-radius:4px}
/* STABILITY */
.dark-sec{background:var(--dark);color:#fff}.dark-sec .lead{color:rgba(255,255,255,.66)}.dark-sec .eb{color:#6d94ff}
.panel{height:640px;border-radius:var(--r);background:${isB ? 'linear-gradient(160deg,rgba(41,98,255,.16),rgba(255,255,255,.02))' : 'rgba(255,255,255,.04)'};border:1px solid rgba(255,255,255,.1);display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;overflow:hidden}
.panel-sym{position:absolute;right:-40px;top:-30px;opacity:.12}
.topnode{display:flex;align-items:center;gap:14px;background:#fff;color:var(--ink);padding:24px 28px;border-radius:14px;width:360px;font-size:18px;box-shadow:0 20px 40px rgba(0,0,0,.3)}
.tree{width:520px;height:70px}.subnodes{display:grid;grid-template-columns:repeat(3,160px);gap:20px}.subnodes>div{background:#fff;color:var(--ink);border-radius:14px;padding:24px 12px;display:flex;flex-direction:column;align-items:center;gap:12px;font-size:15px;text-align:center}
.acc{margin-top:40px;border-top:1px solid rgba(255,255,255,.16)}.acc .ai{border-bottom:1px solid rgba(255,255,255,.16);padding:20px 0}
.ah{display:flex;justify-content:space-between;align-items:center}.ah b{font-size:18px;line-height:28px}
.acc .ai:not(.open) .ah{color:rgba(255,255,255,.55)}.acc .ai p{margin-top:10px;font-size:16px;line-height:26px;color:rgba(255,255,255,.7)}
.acc.light{border-color:var(--line)}.acc.light .ai{border-color:var(--line)}.acc.light .ai:not(.open) .ah{color:var(--mute)}.acc.light .ai p{color:var(--sub)}
.ai.open svg{transform:rotate(180deg)}
.stab-c .nums{display:grid;grid-template-columns:repeat(3,1fr);margin-top:64px;border-top:2px solid var(--ink)}.nums>div{padding:32px 32px 32px 0}.nums>div+div{padding-left:32px;border-left:1px solid var(--line)}
.nums b{display:block;font-size:56px;line-height:64px;font-weight:800;color:var(--pri);letter-spacing:-.03em}.nums span{display:block;font-size:17px;font-weight:700;margin-top:8px}.nums small{display:block;font-size:12px;color:var(--mute);margin-top:6px}
.p4{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin-top:40px}.p4>div{background:var(--soft);border-radius:var(--r);padding:28px}.p4 b{display:block;font-size:18px;margin-top:20px}.p4 p{font-size:15px;line-height:24px;color:var(--sub);margin-top:8px}
/* INTEG / COST visuals */
.vis-box{height:640px;border-radius:var(--r);background:${isB ? 'linear-gradient(160deg,#e9efff,#f6f8fc)' : isC ? 'var(--priSoft)' : 'var(--soft)'};position:relative;overflow:hidden}
.docwin{position:absolute;left:40px;top:48px;width:560px;height:380px;background:#fff;border-radius:12px;border:1px solid var(--line);box-shadow:0 12px 32px -12px rgba(15,23,41,.15);overflow:hidden}
.dbar{display:flex;justify-content:space-between;align-items:center;padding:12px 18px;border-bottom:1px solid var(--line)}.ai-btn{display:flex;align-items:center;gap:4px;font-size:11px;font-weight:700;background:#0f1729;color:#fff;padding:5px 9px;border-radius:6px}
.dbody{display:grid;grid-template-columns:150px 1fr;gap:20px;padding:20px}.dnav i{display:block;height:8px;border-radius:4px;background:var(--soft);margin-bottom:14px}.dnav i.on{background:var(--priSoft)}
.dmain b{font-size:16px}.dmain>i{display:block;height:8px;border-radius:4px;background:var(--soft);margin-top:14px}.dcode{background:#0f1729;border-radius:8px;padding:16px;margin-top:20px}.dcode i{display:block;height:6px;border-radius:3px;background:#2a3550;margin:8px 0}
.term{position:absolute;right:28px;top:300px;width:420px;background:#0b1220;border-radius:12px;padding:0 0 18px;font:13px/22px monospace;color:#c7d2fe;box-shadow:0 24px 48px -12px rgba(11,18,32,.45)}
.tbar{display:flex;gap:6px;align-items:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,.08);margin-bottom:12px}.tbar i{width:8px;height:8px;border-radius:50%;background:#2a3550}.tbar span{font-size:11px;color:#5b6785;margin-left:6px}
.term p{padding:0 18px}.term .pr{color:#6d94ff}.term .mu{color:#6b7896}.term .ok{color:#34d399}
.quote-node{position:absolute;left:40px;bottom:40px;width:300px;background:#fff;border-radius:12px;padding:20px;box-shadow:0 12px 32px -12px rgba(15,23,41,.2)}.quote-node p{font-size:16px;line-height:24px;font-weight:700}.quote-node span{display:block;margin-top:12px;font-size:12px;color:var(--mute)}.quote-node b{display:block;color:var(--ink)}
.support{display:flex;align-items:center;gap:8px;margin-top:24px;font-size:14px;color:var(--sub)}
.cost-vis{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px}
.zero{text-align:center}.zero b{font-size:120px;line-height:120px;font-weight:800;color:var(--pri);letter-spacing:-.04em}.zero small{font-size:48px}.zero span{display:block;font-size:15px;font-weight:700;color:var(--priInk);margin-top:8px}
.survey{width:440px;background:#fff;border-radius:16px;padding:32px;box-shadow:0 16px 40px -16px rgba(41,98,255,.25)}.survey>b{font-size:18px}
.sv{display:grid;grid-template-columns:110px 1fr;align-items:center;margin-top:18px;font-size:14px;color:var(--sub)}.sv .top{font-weight:800;color:var(--ink)}.sv em{font-style:normal;font-weight:800;margin-right:6px}
.sv i{height:12px;border-radius:6px;background:var(--soft);display:block}.sv s{display:block;height:12px;border-radius:6px;background:#c3cbdb}.sv s.me{background:var(--pri)}.survey small{display:block;margin-top:20px;font-size:12px;color:var(--mute)}
/* STEPS */
.blue-sec{background:var(--pri);color:#fff}.blue-sec .eb{color:#cddbff}.blue-sec .lead{color:rgba(255,255,255,.8)}
.stp{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:72px;position:relative}
.stp>div{text-align:center;padding:0 16px;position:relative}
.stp>div+div::before{content:"";position:absolute;top:32px;left:calc(-50% + 40px);width:calc(100% - 80px + 24px);height:2px;background:${isC ? 'rgba(255,255,255,.3)' : 'var(--line)'}}
.sn{width:64px;height:64px;border-radius:${isC ? 20 : 999}px;display:inline-flex;align-items:center;justify-content:center;background:${isC ? 'rgba(255,255,255,.14)' : '#fff'};border:2px solid ${isC ? 'rgba(255,255,255,.4)' : 'var(--pri)'};position:relative;z-index:1}
.stp small{display:block;margin-top:20px;font-size:12px;font-weight:800;color:${isC ? '#cddbff' : 'var(--pri)'};letter-spacing:.06em}.stp b{display:block;font-size:20px;margin-top:6px}.stp p{font-size:15px;line-height:24px;margin-top:10px;color:${isC ? 'rgba(255,255,255,.78)' : 'var(--sub)'}}
.steps .btns{margin-top:64px}
/* SOL */
.sol-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:${isA ? 32 : 20}px}
.sol-card{min-height:260px;padding:32px;border-radius:var(--r);${isC ? 'background:var(--soft)' : `border:1px solid var(--line);background:#fff`};display:flex;flex-direction:column}
.sic{width:44px;height:44px;border-radius:12px;background:${isC ? '#fff' : 'var(--priSoft)'};display:flex;align-items:center;justify-content:center;margin-bottom:20px}
.sol-card>b{font-size:19px;line-height:28px}.sol-card>p{font-size:15px;line-height:24px;color:var(--sub);margin-top:8px}
.chips{display:flex;gap:6px;margin-top:16px}.chips span{font-size:12px;font-weight:700;padding:3px 8px;border-radius:4px;background:${isC ? '#fff' : 'var(--soft)'};color:var(--sub)}
/* CASES */
.case-grid{display:grid;grid-template-columns:696px 488px;justify-content:space-between;margin-top:64px}
.feat{height:448px;border-radius:var(--r);background:${isC ? 'var(--pri)' : 'linear-gradient(150deg,#1b2540,#0b1424)'};position:relative;overflow:hidden;color:#fff;display:flex;flex-direction:column;justify-content:flex-end}
.mark{position:absolute;left:0;right:0;top:110px;text-align:center;font-size:44px;font-weight:900;letter-spacing:.24em;color:rgba(255,255,255,.85)}
.ftx{padding:40px;background:linear-gradient(transparent,rgba(5,10,25,.7));position:relative}.ftx p{font-size:22px;line-height:32px;font-weight:700}.ftx span{display:block;margin-top:16px;font-size:14px;opacity:.85}.ftx small{display:flex;gap:8px;align-items:center;margin-top:12px;font-size:12px;opacity:.75}.ftx em{font-style:normal;border:1px solid rgba(255,255,255,.35);padding:2px 8px;border-radius:4px;font-weight:700}
.smalls{display:grid;gap:32px}.sm-card{border-radius:var(--r);padding:32px;${isC ? 'background:var(--soft)' : 'border:1px solid var(--line);background:#fff'};display:flex;flex-direction:column}
.sm-card p{font-size:16px;line-height:26px;font-weight:600}.sm-card span{margin-top:auto;padding-top:24px;font-size:14px;color:var(--sub)}.sm-card small{font-size:12px;color:var(--mute);margin-top:4px}
/* FAQ */
.faq{padding-top:${isA ? 40 : 120}px}.faq-grid{display:grid;grid-template-columns:384px 1fr;gap:64px}
.fq{border-top:2px solid var(--ink)}.fq>div{border-bottom:1px solid var(--line);padding:22px 0}.fq p{margin-top:12px;font-size:16px;line-height:26px;color:var(--sub);padding-right:40px}
/* CTA */
.cta{background:${isC ? 'var(--pri)' : 'var(--dark)'};color:#fff;padding:120px 0;position:relative;overflow:hidden}.cta h2{font-size:48px;line-height:60px;margin:0}.cta .btns{margin-top:44px}.cta .btn{min-width:200px}
.cta-sub{margin-top:28px;font-size:14px;color:rgba(255,255,255,.6)}.cta-sub u{color:#fff;font-weight:700}
.cta-sym{position:absolute;right:-60px;top:-40px;opacity:.18}
/* FOOTER */
footer{background:#f6f7f9;padding:64px 0;color:var(--sub)}.ft{font-size:18px;font-weight:700;color:var(--ink)}
.fcols{display:grid;grid-template-columns:repeat(4,280px);gap:32px;margin-top:24px}.fcols b{display:block;font-size:14px;color:var(--ink);margin-bottom:8px}.fcols span{display:block;font-size:14px;line-height:32px}
.fbot{display:grid;grid-template-columns:696px 488px;justify-content:space-between;margin-top:56px;padding-top:56px;border-top:1px solid var(--line)}.fbot p{margin-top:16px;font-size:15px;line-height:24px;color:var(--ink)}.fbot small{display:block;margin-top:10px;font-size:13px;color:var(--mute)}
.cs{background:#fff;border:1px solid var(--line);border-radius:16px;padding:28px}.cs small{font-size:13px;font-weight:700;color:var(--mute)}.cs b{display:block;font-size:32px;line-height:42px;font-weight:800;color:var(--ink);margin:2px 0 12px}.cs span{display:block;font-size:14px;line-height:22px}
.copy{margin-top:48px;padding-top:32px;border-top:1px solid var(--line);font-size:13px;line-height:22px;color:var(--mute)}
/* ===== v2 overrides ===== */
.c-b .glow{display:none}
.c-b h1{font-size:56px;line-height:68px;font-weight:800;letter-spacing:-.035em}
.c-b .hero-b{background:#0b1a3a;padding:88px 0 0}.c-b .hero-b .eb{color:#8fa9cc}.c-b .hero-b .lead{color:rgba(225,233,245,.72)}
.c-b .grid-bg{background-image:linear-gradient(rgba(143,169,204,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(143,169,204,.07) 1px,transparent 1px);background-size:64px 64px}
.c-b .hero-b .hero-grid{grid-template-columns:540px 520px;justify-content:space-between}
.c-b .btn{border-radius:6px}.c-b .btn.white{color:#0b1a3a}.c-b .btn.pri{background:#13306b}
.strata{display:flex;flex-direction:column}
.slab{display:grid;grid-template-columns:44px 1fr 28px;align-items:center;gap:16px;padding:22px 24px;border:1px solid rgba(143,169,204,.35);background:rgba(255,255,255,.03);border-radius:4px}
.slab .si{font:600 12px/1 monospace;color:#8fa9cc}.slab b{display:block;font-size:17px;color:#fff}.slab small{display:block;font-size:13px;color:rgba(225,233,245,.6);margin-top:4px}
.slab .st{width:10px;height:10px;border-radius:50%;background:#7fa3cf;box-shadow:0 0 0 4px rgba(127,163,207,.18)}
.slab.slab-core{background:#13306b;border-color:#5b7fb3}
.joint{width:1px;height:16px;background:rgba(143,169,204,.45);margin-left:46px}
.statband{margin-top:72px;border-top:1px solid rgba(143,169,204,.22);border-bottom:1px solid rgba(143,169,204,.22)}
.sb-row{display:grid;grid-template-columns:repeat(4,1fr)}.sb-row>div{padding:28px 0 28px 28px;border-left:1px solid rgba(143,169,204,.22)}.sb-row>div:first-child{border-left:0;padding-left:0}
.sb-row b{display:block;font-size:30px;font-weight:800;color:#fff;letter-spacing:-.02em}.sb-row span{font-size:13px;color:rgba(225,233,245,.6)}
.c-b .logos-b{margin-top:0;border-top:0}.c-b .logos-b .logo-row{color:rgba(225,233,245,.38)}
.c-b .dark-sec{background:#0b1a3a}.c-b .panel{background:#0f2148;border-color:rgba(143,169,204,.25);border-radius:6px}.c-b .topnode,.c-b .subnodes>div{border-radius:4px}
.c-b .eb{color:#3d5f91}.c-b .dark-sec .eb{color:#8fa9cc}.c-b .lnk{color:#13306b}
.c-b .why-vis,.c-b .vis-box,.c-b .sol-card,.c-b .sm-card,.c-b .feat,.c-b .survey,.c-b .docwin,.c-b .term,.c-b .quote-node{border-radius:6px}
.c-b .why-vis{background:#f3f5f8;border-color:#dde2ea}.c-b .vis-box{background:#eef1f5}
.c-b .sol-card{border-top:3px solid #13306b}.c-b .sic{border-radius:4px;background:#e8edf5}
.c-b .cta{background:#0b1a3a}.c-b .soft-sec{background:#f3f5f8}.c-b .sn{border-radius:6px}
.c-b .donut circle:last-child{stroke:#13306b}.c-b .cbar i.me,.c-b .sv s.me{background:#13306b}
/* B · vivid */
.c-c h1{font-size:60px;line-height:72px;color:#fff}
.hero-c{position:relative;overflow:hidden;padding:96px 0 0;background:linear-gradient(135deg,#1f5eff 0%,#0a3cd6 55%,#0a2fa8 100%);color:#fff}
.flowbg{position:absolute;inset:0;width:100%;height:100%}
.c-c .hero-c .hero-grid{grid-template-columns:540px 560px;justify-content:space-between}
.c-c .hero-c .eb{color:#8ff0f5}.c-c .hero-c .lead{color:rgba(255,255,255,.82);margin-top:24px}
.c-c .btn.white{color:#1747d1}
.connect{position:relative;display:grid;gap:16px}
.req{background:#fff;color:#0a1a3f;border-radius:20px;padding:24px;box-shadow:0 30px 60px -20px rgba(4,20,90,.55)}
.rq-top{display:flex;align-items:center;gap:10px;font:600 14px/1 monospace}.rq-top .m{background:#e3f6fa;color:#0b8b96;padding:6px 8px;border-radius:6px}.rq-top em{margin-left:auto;font-style:normal;font:700 11px/1 Pretendard;color:#1747d1;background:#e8efff;padding:5px 8px;border-radius:999px}
.rq-body{margin-top:18px;padding:16px;background:#f4f8ff;border-radius:12px}.rq-body i{display:block;height:7px;border-radius:4px;background:#d5e2fb;margin:8px 0}
.rq-res{margin-top:16px;display:flex;align-items:center;gap:8px;font-size:14px;font-weight:700;color:#0b8b96}.okdot{width:10px;height:10px;border-radius:50%;background:#14c8d4;box-shadow:0 0 0 5px rgba(20,200,212,.2)}
.speed{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.speed>div{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22);border-radius:16px;padding:16px;font-size:13px;line-height:19px}
.speed span{width:32px;height:32px;border-radius:10px;background:#8ff0f5;display:flex;align-items:center;justify-content:center;margin-bottom:10px}.speed b{font-weight:700}
.dest{display:flex;gap:8px}.dest span{flex:1;text-align:center;padding:10px 0;border-radius:999px;border:1px dashed rgba(143,240,245,.6);font-size:13px;font-weight:700;color:#cff9fb}
.c-c .logos-c{background:transparent;position:relative;margin-top:72px;padding:28px 0;border-top:1px solid rgba(255,255,255,.15)}.c-c .logos-c .logo-row{color:rgba(255,255,255,.55)}
.c-c .eb{color:#0b8b96}.c-c .why-card{background:#eefbfd}.c-c .why-lab svg,.c-c .p4 svg,.c-c .sic svg{stroke:#1f5eff}
.c-c .stab-c .nums b{background:linear-gradient(90deg,#1f5eff,#14c8d4);-webkit-background-clip:text;color:transparent}
.c-c .p4>div{background:#eefbfd}.c-c .blue-sec{background:linear-gradient(120deg,#1f5eff,#0aa5c0)}
.c-c .vis-box{background:linear-gradient(150deg,#e3f6fa,#e8efff)}.c-c .sol-card{background:#f4fbff}.c-c .sic{background:#e3f6fa}
.c-c .feat{background:linear-gradient(140deg,#1f5eff,#0aa5c0)}.c-c .cta{background:linear-gradient(120deg,#1f5eff,#0a3cd6 60%,#0a8fb0)}
.c-c .donut circle:last-child{stroke:#14c8d4}.c-c .cbar i.me,.c-c .sv s.me{background:linear-gradient(90deg,#1f5eff,#14c8d4)}

`
}

mkdirSync(resolve(here, 'out'), { recursive: true })
for (const [k, out] of [['b', 'v2-A-solid'], ['c', 'v2-B-vivid']]) {
  const html = page(k)
  writeFileSync(resolve(here, `out/main-${out}.html`), html)
  console.log(`out/main-${out}.html`, (html.length / 1024).toFixed(0) + 'KB')
}
