#!/usr/bin/env node
/**
 * 메인 시안 v7 — 확정 type1 구성(화면설계서 메인) 그대로, 디자인 언어만 다른 4종
 *  D1 Graphite  : 그래파이트 블랙 + 라임·에메랄드 · 블루프린트 라인/모노 라벨 · 아웃라인 카드 · 콘솔 히어로
 *  D2 Aurora    : 미드나잇 인디고 + 바이올렛·코랄 오로라 · 글로우 오브 · 글래스 카드 · 궤도 히어로
 *  L1 Paper     : 웜 페이퍼 + 오렌지·틸·버터 · 플랫 기하 그래픽 · 컬러 블록 카드 · 타일 컴포지션 히어로
 *  L2 Bento     : 화이트 + 민트·스카이·앰버 · 실제 UI 위젯 콜라주 · 소프트 섀도 카드 · 벤토 히어로
 * 공통: 팀 기준 타입 스케일(H1 48/62 · H2 32/42 · lead 18/28) · 1440 / 콘텐츠 1216 · 라운드 4~12
 * 사용: node design-explorations/build-v7.mjs → out/main-v7-{D1,D2,L1,L2}.html
 */
import { writeFileSync, mkdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { C, ic, logo, symbol, font } from './lib.mjs'
const here = dirname(fileURLToPath(import.meta.url))

const TH = {
  D1: { name: 'D1 · Graphite', dark: true, bg: '#0a0d0c', bg2: '#111614', bg3: '#161d1a', line: '#232c28', ink: '#f1f5f2', sub: '#a4afa9', mute: '#6f7b75', a: '#b8f34a', a2: '#34d399', a3: '#f5b83d', btn: '#b8f34a', btnInk: '#0a0d0c', r: 4 },
  D2: { name: 'D2 · Aurora', dark: true, bg: '#0d0a22', bg2: '#141033', bg3: '#1b1642', line: 'rgba(255,255,255,.1)', ink: '#ffffff', sub: '#c6c1e2', mute: '#8c86ae', a: '#a78bfa', a2: '#ff8a65', a3: '#fcd34d', btn: 'linear-gradient(100deg,#8b5cf6,#ff7a59)', btnInk: '#fff', r: 12 },
  L1: { name: 'L1 · Paper', dark: false, bg: '#faf7f2', bg2: '#f2ece2', bg3: '#ffffff', line: '#e6ddcf', ink: '#1d1a16', sub: '#59524a', mute: '#8a8278', a: '#ff6a3d', a2: '#129e94', a3: '#f4c142', btn: '#1d1a16', btnInk: '#fff', r: 10, p1: '#ffe1d3', p2: '#d4efeb', p3: '#fbefc5' },
  L2: { name: 'L2 · Bento', dark: false, bg: '#ffffff', bg2: '#f5f8f7', bg3: '#ffffff', line: '#e7ecea', ink: '#0e1a15', sub: '#4b5853', mute: '#7a8681', a: '#10b981', a2: '#0ea5e9', a3: '#f59e0b', btn: '#2962ff', btnInk: '#fff', r: 12 }
}
const LOGOS = ['카카오', '다이소', '코카콜라', 'W컨셉', '현대벤디스', '국가철도공단', '농협정보시스템', 'KB신용정보', '카카오모빌리티', '후지필름', '토스모바일', 'KT엠모바일']
const LEAD = '기업에 필요한 기술을 하나로, 더 나은 비즈니스를 위한 연결.<br>세금계산서 발행부터 홈택스·계좌·카드 조회, 문자·팩스 발송까지<br>바로빌 API로 완성하세요.'

function page(k) {
  const t = TH[k]
  const btn = (l, kind = 'pri') => `<span class="btn ${kind}">${l}</span>`
  const lnk = l => `<span class="lnk">${l}${ic('arrow', 16)}</span>`
  const eb = (n, l) => `<p class="eb"><em>${n}</em>${l}</p>`
  const head = (n, l, h, lead, center) => `<div class="hd${center ? ' c' : ''}">${eb(n, l)}<h2>${h}</h2>${lead ? `<p class="ld">${lead}</p>` : ''}</div>`
  const acc = items => `<div class="acc">${items.map((x, i) => `<div class="ai${i === 0 ? ' on' : ''}"><div class="ah"><b>${x.t}</b>${ic(i === 0 ? 'chev' : 'plus', 18)}</div>${i === 0 ? `<p>${x.d}</p>` : ''}</div>`).join('')}</div>`
  const ticks = k === 'D1' ? '<i class="tk tl"></i><i class="tk tr"></i><i class="tk bl"></i><i class="tk br"></i>' : ''
  const logoC = t.dark ? '#fff' : t.ink

  /* GNB */
  const gnb = `<header class="gnb"><div class="wrap gi">${logo(logoC, 22)}<nav><span>API 소개${ic('chev', 14)}</span><span>API 개발 문서</span><span>요금 안내</span><span>고객지원·리소스${ic('chev', 14)}</span></nav><div class="gr"><span>로그인</span>${btn('테스트 시작하기', 'pri sm')}</div></div></header>`

  /* ---------- 01 HERO (시안별 완전히 다른 구성) ---------- */
  const heroText = (center) => `<div class="ht${center ? ' c' : ''}">${k === 'D1' ? `<p class="mono-tag"><i></i>api.barobill.co.kr · status: operational</p>` : `<p class="pill">${k === 'L2' ? '<i></i>' : ''}${C.eyebrow}</p>`}<h1>${k === 'D2' ? '<span class="gt">기술의 연결,</span>' : k === 'L1' ? '기술의 <u>연결</u>,' : '기술의 연결,'}<br>더 큰 비즈니스 가치</h1><p class="ld">${LEAD}</p><div class="btns${center ? ' c' : ''}">${btn('테스트 시작하기', 'pri lg')}${btn('견적 문의', 'ghost lg')}</div></div>`
  const stats = `<dl class="stats">${[['SINCE', '2009', '17년 운영'], ['월평균 호출', '약 700만 건', '2026 상반기'], ['누적 고객사', '25만', '2026.11 기준'], ['국세청', '지정 시스템사업자', '41000022']].map(([a, b, c]) => `<div><dt>${a}</dt><dd>${b}</dd><small>${c}</small></div>`).join('')}</dl>`

  let hero
  if (k === 'D1') {
    const code = `<div class="con">${ticks}<div class="cbar"><span><i></i><i></i><i></i></span><b>POST /v2/tax-invoices</b><em>200 OK · 182ms</em></div>
      <pre><span class="cm">// 전자세금계산서 발행 요청</span>
<span class="k">curl</span> -X POST https://api.barobill.co.kr/v2/tax-invoices \\
  -H <span class="s">"Authorization: Bearer $CERT_KEY"</span> \\
  -d <span class="s">'{ "supplyCost": 1000000, "tax": 100000 }'</span>

<span class="cm">// 응답</span>
{
  <span class="p">"status"</span>: <span class="s">"ISSUED"</span>,
  <span class="p">"ntsSend"</span>: <span class="s">"QUEUED"</span>,
  <span class="p">"invoiceKey"</span>: <span class="s">"20261209-0001-…"</span>
}</pre>
      <div class="flow">${['요청', '서명', '국세청 전송', '완료'].map((s, i) => `<span class="${i < 3 ? 'ok' : 'now'}"><i></i>${s}</span>`).join('<b></b>')}</div></div>
      <div class="spark">${ticks}<p><small>API CALLS / MIN</small><b>4,862</b></p><svg viewBox="0 0 240 60" fill="none"><path d="M0 44 L20 40 L40 46 L60 30 L80 34 L100 22 L120 28 L140 18 L160 24 L180 12 L200 20 L220 10 L240 14" stroke="${t.a}" stroke-width="2"/><path d="M0 44 L20 40 L40 46 L60 30 L80 34 L100 22 L120 28 L140 18 L160 24 L180 12 L200 20 L220 10 L240 14 V60 H0Z" fill="${t.a}" fill-opacity=".1"/></svg></div>`
    hero = `<section class="hero"><div class="grid-bg"></div><div class="glow"></div><div class="wrap h2c">${heroText()}<div class="hv">${code}</div></div><div class="wrap">${stats}</div></section>`
  } else if (k === 'D2') {
    const nodes = [['국세청', 8, 46], ['은행', 22, 12], ['카드사', 74, 10], ['통신사', 90, 44], ['ERP', 80, 82], ['쇼핑몰', 20, 84]]
    hero = `<section class="hero"><i class="orb o1"></i><i class="orb o2"></i><i class="orb o3"></i><div class="wrap">${heroText(true)}
      <figure class="orbit"><svg viewBox="0 0 1000 360" fill="none"><defs><linearGradient id="og" x1="0" x2="1"><stop offset="0" stop-color="#a78bfa" stop-opacity=".1"/><stop offset=".5" stop-color="#ff8a65" stop-opacity=".8"/><stop offset="1" stop-color="#a78bfa" stop-opacity=".1"/></linearGradient></defs><ellipse cx="500" cy="180" rx="440" ry="150" stroke="url(#og)" stroke-width="1.5"/><ellipse cx="500" cy="180" rx="300" ry="100" stroke="rgba(255,255,255,.14)" stroke-dasharray="4 8"/><ellipse cx="500" cy="180" rx="160" ry="54" stroke="rgba(167,139,250,.35)"/></svg>
        <div class="core">${symbol(56)}<b>바로빌 API</b><small>REST · SOAP</small></div>
        ${nodes.map(([n, x, y], i) => `<span class="nd" style="left:${x}%;top:${y}%"><i style="background:${['#ff8a65', '#a78bfa', '#fcd34d', '#5eead4', '#a78bfa', '#ff8a65'][i]}"></i>${n}</span>`).join('')}</figure>
      ${stats}</div></section>`
  } else if (k === 'L1') {
    const tiles = [
      { c: 'p1', s: `<svg class="dec" viewBox="0 0 100 100"><path d="M0 100 A100 100 0 0 1 100 0 V100Z" fill="${t.a}"/></svg>`, l: '세금계산서', i: 'receipt' },
      { c: 'ink', s: `<svg class="dec" viewBox="0 0 100 100"><circle cx="50" cy="50" r="34" fill="${t.a3}"/></svg>`, l: '계좌 조회', i: 'bank' },
      { c: 'p2', s: `<svg class="dec" viewBox="0 0 100 100"><rect x="18" y="18" width="64" height="64" rx="4" fill="${t.a2}" transform="rotate(12 50 50)"/></svg>`, l: '카드 조회', i: 'chart' },
      { c: 'p3', s: `<svg class="dec" viewBox="0 0 100 100"><path d="M0 0 H100 A100 100 0 0 1 0 100Z" fill="${t.a2}"/></svg>`, l: '홈택스 수집', i: 'import' },
      { c: 'core', s: '', l: '', i: '' },
      { c: 'p1', s: `<svg class="dec" viewBox="0 0 100 100"><circle cx="0" cy="100" r="70" fill="${t.a}"/><circle cx="78" cy="26" r="14" fill="${t.ink}"/></svg>`, l: '문자·카카오', i: 'sparkle' },
      { c: 'p2', s: `<svg class="dec" viewBox="0 0 100 100"><path d="M50 0 L100 100 H0Z" fill="${t.a3}"/></svg>`, l: '현금영수증', i: 'receipt' },
      { c: 'p3', s: `<svg class="dec" viewBox="0 0 100 100"><rect y="56" width="100" height="44" fill="${t.a}"/><rect y="28" width="64" height="28" fill="${t.ink}"/></svg>`, l: '팩스 전송', i: 'doc' },
      { c: 'ink', s: `<svg class="dec" viewBox="0 0 100 100"><path d="M50 50 m-40 0 a40 40 0 1 0 80 0" fill="${t.a2}"/></svg>`, l: '사업자 조회', i: 'shield' }
    ]
    hero = `<section class="hero"><div class="wrap h2c">${heroText()}<div class="mosaic">${tiles.map(x => x.c === 'core' ? `<div class="tile core">${symbol(54)}<b>바로빌 API</b></div>` : `<div class="tile ${x.c}">${x.s}<span>${x.l}</span></div>`).join('')}</div></div><div class="wrap">${stats}</div></section>`
  } else {
    hero = `<section class="hero"><div class="dots"></div><div class="wrap">${heroText(true)}
      <div class="bento">
        <div class="bx b-inv"><div class="bxh"><span class="ti g">${ic('receipt', 16)}</span><b>전자세금계산서</b><em class="ok">발행 완료</em></div><div class="row"><span>공급자</span><b>㈜바로상사</b></div><div class="row"><span>공급받는자</span><b>㈜한빛상사</b></div><div class="row"><span>공급가액</span><b>1,000,000</b></div><div class="row"><span>세액</span><b>100,000</b></div><div class="row tot"><span>합계</span><b>1,100,000원</b></div><div class="tl">${['요청', '서명', '국세청 전송', '완료'].map((s, i) => `<span class="${i < 4 ? 'on' : ''}">${s}</span>`).join('')}</div></div>
        <div class="bx b-bank"><div class="bxh"><span class="ti s">${ic('bank', 16)}</span><b>계좌 입금 내역</b><small>실시간</small></div>${[['㈜한빛상사', '+3,300,000'], ['스마일마켓', '+128,400'], ['㈜다온테크', '+880,000']].map(([a, b]) => `<div class="row"><span>${a}</span><b class="plus">${b}</b></div>`).join('')}</div>
        <div class="bx b-chart"><div class="bxh"><span class="ti a">${ic('chart', 16)}</span><b>월 API 호출</b></div><p class="big">약 700만<small>건</small></p><div class="bars">${[38, 52, 46, 64, 58, 72, 80, 76, 90].map(h => `<i style="height:${h}%"></i>`).join('')}</div></div>
        <div class="bx b-msg"><div class="bxh"><span class="ti g">${ic('sparkle', 16)}</span><b>알림톡 발송</b></div><div class="bub">[바로빌] 세금계산서가 발행되었습니다. 합계 1,100,000원</div><small class="sent">${ic('check', 14, t.a)} 전송 완료 · 09:41</small></div>
        <div class="bx b-card"><div class="bxh"><span class="ti s">${ic('chart', 16)}</span><b>카드 사용 내역</b><small>자동 수집</small></div>${[['클라우드 서버', '-412,000'], ['사무용품', '-38,500']].map(([a, b]) => `<div class="row"><span>${a}</span><b>${b}</b></div>`).join('')}</div>
        <div class="bx b-api"><code><span>GET</span> /v2/hometax/purchases</code><code class="r">200 OK · 128 rows</code></div>
      </div></div></section>`
  }
  const band = `<div class="band"><div class="wrap"><p>${k === 'D1' ? '// TRUSTED BY' : '2009년부터 함께한 고객사'}</p><div class="lgs">${LOGOS.slice(0, 9).map(l => `<span>${l}</span>`).join('')}</div></div></div>`

  /* ---------- 02 WHY ---------- */
  const vis = [
    `<div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" stroke-width="9" fill="none" class="rb"/><circle cx="60" cy="60" r="50" stroke-width="9" fill="none" stroke-linecap="${k === 'D1' ? 'butt' : 'round'}" stroke-dasharray="293 314" transform="rotate(-90 60 60)" class="rf"/></svg><b>93.3%</b></div><p class="vt">2009년 연동 고객 유지율</p>`,
    `<div class="snip"><code><span class="m">POST</span> /tax-invoice</code><div class="chips">${['Docs', 'OpenAPI', 'MCP', 'SDK', 'REST', 'SOAP'].map(n => `<span>${n}</span>`).join('')}</div></div><p class="vt">파트너 등록 → 인증키 즉시 발급</p>`,
    `<div class="cmp">${[['바로빌', 28.7, 1], ['A사', 57], ['B사', 100]].map(([n, w, me]) => `<div class="r${me ? ' me' : ''}"><span>${n}</span><i><s style="width:${w}%"></s></i></div>`).join('')}</div><p class="vt">도입비 · 기본료 · 유지보수비 0원</p>`
  ]
  const why = `<section class="sec why"><div class="wrap">${head('00', 'WHY BAROBILL', '기업이 원하는 API,<br>바로빌을 선택하는 이유 3가지', '2009년부터 쌓아 온 운영 노하우, 빠르고 간편한 연동, 합리적인 단가로 선택받습니다.')}
    <div class="wg">${C.why.map((w, i) => `<div class="wc c${i}">${ticks}<div class="wl"><span class="wi">${ic(w.k, 20)}</span><b>${w.t}</b><span class="wn">0${i + 1}</span></div><div class="wv">${vis[i]}</div><p class="wd">${w.d}</p><span class="wm">${['운영 안정성 자세히', '연동 편의성 자세히', '비용 경쟁력 자세히'][i]}${ic('arrow', 15)}</span></div>`).join('')}</div></div></section>`

  /* ---------- 02-1 / 02-2 / 02-3 split features ---------- */
  const arch = `<div class="pnl arch">${ticks}<div class="ah2">${ic('cloud', 18)}<b>AWS 서울 리전</b><em>내부망 분리</em></div><div class="lb">${ic('split', 16)} 로드밸런서</div><div class="svs">${['API-01', 'API-02', 'API-03'].map(s => `<span><i></i>${s}</span>`).join('')}</div><div class="side"><span>${ic('pulse', 16)} APM 실시간 모니터링</span><span>${ic('db', 16)} 야간 자동 백업</span></div><div class="nums"><div><b>약 700만 건</b><small>월평균 API 호출</small></div><div><b>25만</b><small>누적 고객사</small></div></div></div>`
  const devp = `<div class="pnl devp">${ticks}<div class="dw"><div class="dbar">${logo(t.dark ? '#fff' : t.ink, 12)}<span class="aib">${ic('sparkle', 11)}AI로 열기</span></div><div class="dbody"><div class="dnav">${['시작하기', '인증', '현금영수증 발행', '세금계산서', '오류 코드'].map((n, i) => `<span class="${i === 2 ? 'on' : ''}">${n}</span>`).join('')}</div><div class="dmain"><b>현금영수증 발행</b><div class="tabs">${['Java', 'Node.js', 'Python'].map((l, i) => `<span class="${i === 1 ? 'on' : ''}">${l}</span>`).join('')}</div><pre><span class="cm">// 18개 언어 예제 코드 제공</span>\nconst res = await barobill\n  .cashReceipt.issue(payload)</pre></div></div></div>
    <div class="term"><p><span class="pr">&gt;</span> 바로빌 현금영수증 발행 연동 코드 작성해 줘</p><p class="mu">· llms.txt에서 관련 문서를 찾았습니다</p><p class="mu">· 현금영수증 문서(.md)를 읽었습니다</p><p class="okk">✓ 코드 작성 완료</p></div></div>`
  const costp = `<div class="pnl costp">${ticks}<div class="zero"><b>0<small>원</small></b><div>${['월 기본료', '연동비', '도입비', '유지보수비', '기술지원비'].map(x => `<span>${x}</span>`).join('')}</div></div><div class="sv"><b>바로빌을 선택한 이유</b>${[['단가', 100], ['개발 환경', 50], ['서비스 범위', 17]].map(([r, w], i) => `<div class="svr${i === 0 ? ' top' : ''}"><span><em>${i + 1}</em>${r}</span><i><s style="width:${w}%"></s></i></div>`).join('')}<small>2026년 10월 연동 경험 설문</small></div></div>`
  const feat = (cls, n, l, h, lead, items, panel, rev, extra) => `<section class="sec feat ${cls}"><div class="wrap g75${rev ? ' rev' : ''}"><div class="fv">${panel}</div><div class="ft">${eb(n, l)}<h2>${h}</h2><p class="ld">${lead}</p>${acc(items)}${extra}</div></div></section>`
  const s21 = feat('s21', '01', '운영 안정성', '연동 후, 운영은<br>바로빌이 함께 합니다', '매달 약 700만 건을 처리하는 엔진을 그대로 연동하세요. 서버·장애 대응·백업과 국세청·은행·카드사 정책 변화 대응까지 바로빌이 맡습니다.', C.pillars, arch, false, '')
  const s22 = feat('s22', '02', '연동 편의성', 'AI로 더 빠르게,<br>기술지원은 확실하게', 'AI 도구를 쓰든, 직접 개발하든 바로빌 문서 하나로 막힘없이 연동할 수 있습니다.', C.dev, devp, true, `<p class="note">${ic('headset', 16)} 연동 중 막히면 전담 엔지니어가 1:1로 도와드립니다.</p>${lnk('API 개발 문서 보기')}`)
  const s23 = feat('s23', '03', '비용 경쟁력', '도입 비용은 ZERO<br>운영은 경제적으로', '합리적인 이용 단가는 물론, 별도의 도입비·유지보수비·기술지원비도 없습니다.', C.cost, costp, false, `<p class="note">파트너 등록 후 콘솔에서 단가를 확인할 수 있습니다.</p>${lnk('요금 안내 보기')}`)

  /* ---------- 02-4 시작 ---------- */
  const s24 = `<section class="sec s24"><div class="wrap">${head('04', '시작도 간단하게', '테스트부터 운영까지,<br>간편하게 바로 시작하세요', '파트너 등록하면 테스트·운영 인증키가 바로 발급됩니다.', true)}
    <ol class="stp">${C.steps.map((s, i) => `<li>${ticks}<span class="sn">STEP 0${i + 1}</span><span class="sc">${ic(s.k, 22)}</span><b>${s.t}</b><p>${s.d}</p></li>`).join('')}</ol>
    <div class="btns c">${btn('테스트 시작하기', 'pri lg')}${btn('연동 상담', 'ghost lg')}</div></div></section>`

  /* ---------- 03 솔루션 ---------- */
  const tone = ['a', 'a2', 'a3', 'a2', 'a', 'a3']
  let si = 0
  const s03 = `<section class="sec s03"><div class="wrap">${head('05', '상황별 솔루션', '우리 회사에 필요한 API,<br>업무 목적에 맞게 선택하세요', '')}
    ${C.sol.map(g => `<h3>${g.g}</h3><div class="sg3">${g.items.map(s => `<div class="pc t-${tone[si++]}">${ticks}<span class="pci">${ic(s.k, 20)}</span><b>${s.t}</b><p>${s.d}</p>${s.chips.length ? `<div class="chp">${s.chips.map(c => `<span>${c}</span>`).join('')}</div>` : '<div class="chp"></div>'}<span class="pl2">${s.l}${ic('arrow', 15)}</span></div>`).join('')}</div>`).join('')}</div></section>`

  /* ---------- 04 사례 ---------- */
  const c0 = C.cases[0]
  const s04 = `<section class="sec s04"><div class="wrap">${head('06', '고객 사례', '고객이 직접 경험한 효과를<br>도입 사례로 확인하세요', '', true)}
    <div class="cg"><div class="feat-c">${ticks}<div class="ph"><span>W CONCEPT</span><em>이커머스</em></div><div class="fq2"><span class="qm">“</span><p>${c0.q.replace(/[“”]/g, '')}</p><div class="who"><b>${c0.c}</b><span>${c0.i} · 도입 ${c0.y}</span></div><div class="tg"><em>전자세금계산서</em><em>휴폐업조회</em></div></div></div>
    <div class="sm2">${C.cases.slice(1).map(c => `<div class="qc">${ticks}<span class="qm">“</span><p>${c.q.replace(/[“”]/g, '')}</p><div class="who"><b>${c.c}</b><span>${c.i} · 도입 ${c.y}</span></div></div>`).join('')}</div></div>
    <div class="c mt40">${lnk('고객사 레퍼런스 더보기')}</div></div></section>`

  /* ---------- 05 FAQ ---------- */
  const s05 = `<section class="sec s05"><div class="wrap g45"><div>${head('07', '자주 묻는 질문', '시작하기 전에<br>많이 묻는 것', '')}<div class="mt24">${lnk('질문 전체 보기')}</div></div>
    <div class="fq">${C.faq.map(([q, a], i) => `<div class="${i === 0 ? 'on' : ''}">${ticks}<div class="ah"><b><em>Q${i + 1}</em>${q}</b>${ic('plus', 18)}</div>${a ? `<p>${a}</p>` : ''}</div>`).join('')}</div></div></section>`

  /* ---------- 06 CTA ---------- */
  const ctaDeco = {
    D1: `<div class="grid-bg"></div><svg class="cd" viewBox="0 0 1216 300" fill="none"><path d="M0 240 H300 L360 180 H856 L916 120 H1216" stroke="${t.a}" stroke-opacity=".5"/><circle cx="360" cy="180" r="4" fill="${t.a}"/><circle cx="916" cy="120" r="4" fill="${t.a}"/></svg>`,
    D2: `<i class="orb o1"></i><i class="orb o2"></i>`,
    L1: `<svg class="cd" viewBox="0 0 1216 360" fill="none"><circle cx="1130" cy="40" r="120" fill="${t.a3}"/><path d="M0 360 A180 180 0 0 1 180 180 V360Z" fill="${t.a2}"/><rect x="1040" y="250" width="110" height="110" fill="${t.ink}"/></svg>`,
    L2: `<div class="dots"></div>`
  }[k]
  const s06 = `<section class="cta"><div class="wrap"><div class="cbox">${ctaDeco}${ticks}<div class="ci"><h2>바로빌 API<br>지금 무료로 시작하세요</h2><p>테스트 포인트 1만 점 자동 지급 · 인증키만 바꾸면 운영 전환</p><div class="btns c">${btn('바로 시작하기', 'pri lg')}${btn('문의하기', 'ghost lg')}${btn('소개자료 요청하기', 'ghost lg')}</div></div></div></div></section>`

  /* ---------- 푸터 ---------- */
  const site = [['상황별 솔루션', ['회계·경비 데이터 수집', '매출증빙 발행', '입금 확인·정산', 'SaaS·플랫폼에 탑재', '재판매로 수익화', 'SI·외주 구축']], ['개발자 문서', ['REST API 가이드', 'REST API 레퍼런스', 'SOAP API 가이드', 'SOAP API 레퍼런스', '오류코드 조회', '샘플 다운로드']], ['요금·고객지원', ['요금 안내', '이용문의', 'FAQ', '고객사례', '공지사항', '소개자료 요청']], ['약관·정책', ['이용약관', '파트너 이용약관', '<b>개인정보처리방침</b>']]]
  const foot = `<footer><div class="wrap">
    <div class="f5">${C.products.map(([g, its]) => `<div><b>${g}</b>${its.map(x => `<span>${x}</span>`).join('')}</div>`).join('')}${site.slice(0, 2).map(([g, its]) => `<div><b>${g}</b>${its.map(x => `<span>${x}</span>`).join('')}</div>`).join('')}</div>
    <div class="fco"><div>${logo(logoC, 20)}<p>(주)케이넷 · 대표 이천호 · 사업자등록번호 416-81-38772 · 통신판매업신고 제2010-75호<br>광주광역시 북구 첨단과기로208번길 43-22, B1901~1903</p><small>국세청 지정 시스템사업자(41000022) · 전자세금계산서 표준인증(v3.0) · © 2026 BAROBILL (KNET Co., Ltd.)</small></div>
      <div class="cc"><small>고객센터</small><b>1544-9256</b><span>평일 09:00~18:00 (점심 12:00~13:00)</span></div></div></div></footer>`

  return `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=1440"><title>Main v7 ${t.name}</title><style>${css(k, t)}</style></head><body class="v-${k}">${gnb}${hero}${band}${why}${s21}${s22}${s23}${s24}${s03}${s04}${s05}${s06}${foot}</body></html>`
}

function css(k, t) {
  const R = t.r, D = t.dark
  const base = `@font-face{font-family:Pretendard;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0}body{width:1440px;font-family:Pretendard,sans-serif;background:${t.bg};color:${t.ink};-webkit-font-smoothing:antialiased;letter-spacing:-.01em}
ol{list-style:none}svg{display:block;flex-shrink:0}pre,code{font-family:'JetBrains Mono',ui-monospace,monospace}
.wrap{width:1216px;margin:0 auto;position:relative}.c{text-align:center}.btns.c{justify-content:center}.mt40{margin-top:40px}.mt24{margin-top:24px}
.btn{display:inline-flex;align-items:center;justify-content:center;height:44px;padding:0 20px;border-radius:${Math.min(R, 8)}px;font-size:15px;font-weight:700;white-space:nowrap}
.btn.sm{height:36px;padding:0 14px;font-size:14px}.btn.lg{height:52px;padding:0 26px;font-size:16px}
.btn.pri{background:${t.btn};color:${t.btnInk}}.btn.ghost{border:1px solid ${D ? 'rgba(255,255,255,.22)' : t.line};color:${t.ink};background:${D ? 'rgba(255,255,255,.03)' : '#fff'}}
.btns{display:flex;gap:10px;margin-top:36px}.lnk{display:inline-flex;align-items:center;gap:6px;font-size:15px;font-weight:700;color:${t.a2 && k !== 'D1' ? (k === 'L1' ? t.a : k === 'L2' ? '#2962ff' : t.a) : t.a}}
.eb{display:flex;align-items:center;gap:10px;font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${t.sub}}.eb em{font-style:normal;font-family:'JetBrains Mono',monospace;color:${t.a}}
.hd h2,.ft h2{font-size:32px;line-height:42px;font-weight:700;margin-top:14px;letter-spacing:-.02em}.ld{font-size:17px;line-height:28px;color:${t.sub};margin-top:14px}.hd.c .ld{max-width:640px;margin-left:auto;margin-right:auto}.hd.c .eb{justify-content:center}
.sec{padding:112px 0}.note{display:flex;align-items:center;gap:8px;font-size:14px;color:${t.mute};margin:24px 0 14px}
/* GNB */
.gnb{height:68px;border-bottom:1px solid ${t.line};background:${D ? t.bg : t.bg}}.gi{height:68px;display:flex;align-items:center}.gi nav{display:flex;gap:32px;margin-left:56px;font-size:15px;font-weight:600;color:${t.sub}}.gi nav span{display:flex;align-items:center;gap:4px}.gr{margin-left:auto;display:flex;align-items:center;gap:20px;font-size:14px;font-weight:600;color:${t.sub}}
/* HERO common */
.hero{position:relative;overflow:hidden;padding:96px 0 72px}.hero h1{font-size:52px;line-height:66px;font-weight:800;letter-spacing:-.03em;margin-top:22px}.hero .ld{font-size:18px;line-height:30px}.ht.c .ld{margin-left:auto;margin-right:auto}
.h2c{display:grid;grid-template-columns:560px 1fr;gap:56px;align-items:center}
.pill{display:inline-flex;align-items:center;gap:8px;height:32px;padding:0 14px;border-radius:999px;font-size:13px;font-weight:700}
.stats{display:grid;grid-template-columns:repeat(4,1fr);margin-top:72px;border-top:1px solid ${t.line}}.stats div{padding:24px 24px 0 0}.stats dt{font-size:12px;font-weight:700;letter-spacing:.06em;color:${t.mute}}.stats dd{font-size:24px;line-height:34px;font-weight:800;margin-top:6px;letter-spacing:-.02em}.stats small{font-size:12px;color:${t.mute}}
.band{padding:40px 0;border-top:1px solid ${t.line};border-bottom:1px solid ${t.line};background:${t.bg}}.band .wrap{display:flex;align-items:center;gap:40px}.band p{font-size:13px;font-weight:700;color:${t.mute};white-space:nowrap;width:150px}.lgs{display:flex;flex-wrap:nowrap;justify-content:space-between;flex:1}.lgs span{font-size:15px;font-weight:800;color:${D ? 'rgba(255,255,255,.42)' : '#b4ada3'};letter-spacing:-.02em}
/* WHY */
.wg{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:56px}.wc{position:relative;padding:28px;display:flex;flex-direction:column}.wl{display:flex;align-items:center;gap:10px}.wl b{font-size:20px;line-height:28px;font-weight:700}.wn{margin-left:auto;font-family:'JetBrains Mono',monospace;font-size:13px;color:${t.mute}}.wi{width:36px;height:36px;display:flex;align-items:center;justify-content:center;border-radius:${Math.min(R, 8)}px}
.wv{height:200px;margin:24px 0;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:${Math.max(R - 2, 4)}px;padding:20px}.wd{font-size:15px;line-height:25px;color:${t.sub};flex:1}.wm{display:flex;align-items:center;gap:6px;margin-top:20px;font-size:14px;font-weight:700}
.ring{position:relative;width:118px;height:118px}.ring svg{width:118px;height:118px}.ring b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:800}.vt{margin-top:14px;font-size:13px;font-weight:600;color:${t.sub}}
.snip{width:100%}.snip code{display:block;font-size:13px;padding:12px 14px;border-radius:${Math.min(R, 6)}px}.snip .m{font-weight:700;margin-right:6px}.chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}.chips span{font-size:12px;font-weight:700;padding:5px 10px;border-radius:${Math.min(R, 6)}px}
.cmp{width:100%;display:flex;flex-direction:column;gap:14px}.cmp .r{display:grid;grid-template-columns:52px 1fr;align-items:center;font-size:13px;font-weight:700}.cmp i{display:block;height:12px;border-radius:${Math.min(R, 4)}px}.cmp s{display:block;height:12px;border-radius:${Math.min(R, 4)}px}
/* FEAT */
.g75{display:grid;grid-template-columns:680px 1fr;gap:72px;align-items:center}.g75.rev .fv{order:2}.g75.rev{grid-template-columns:1fr 680px}
.acc{margin-top:28px;border-top:1px solid ${t.line}}.ai{border-bottom:1px solid ${t.line};padding:16px 0}.ah{display:flex;align-items:center;justify-content:space-between;gap:12px}.ai .ah b{font-size:16px;font-weight:700}.ai:not(.on) .ah{color:${t.sub}}.ai p{font-size:14px;line-height:23px;color:${t.sub};margin-top:8px;padding-right:28px}
.pnl{position:relative;height:460px;border-radius:${R + 4}px;overflow:hidden;padding:36px}
.arch .ah2{display:flex;align-items:center;gap:10px;font-size:15px}.arch .ah2 em{margin-left:auto;font-style:normal;font-size:12px;font-weight:700;padding:4px 10px;border-radius:999px}
.lb{margin:28px auto 0;width:220px;height:44px;display:flex;align-items:center;justify-content:center;gap:8px;font-size:14px;font-weight:700;border-radius:${Math.min(R, 8)}px}
.svs{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:28px}.svs span{height:56px;display:flex;align-items:center;justify-content:center;gap:8px;font-family:'JetBrains Mono',monospace;font-size:13px;font-weight:600;border-radius:${Math.min(R, 8)}px}.svs i{width:8px;height:8px;border-radius:50%}
.side{display:flex;gap:12px;margin-top:14px}.side span{flex:1;height:44px;display:flex;align-items:center;justify-content:center;gap:8px;font-size:13px;font-weight:600;border-radius:${Math.min(R, 8)}px}
.nums{position:absolute;left:36px;right:36px;bottom:32px;display:grid;grid-template-columns:1fr 1fr;gap:14px}.nums div{padding-top:16px}.nums b{display:block;font-size:28px;line-height:36px;font-weight:800;letter-spacing:-.02em}.nums small{font-size:13px}
.devp{padding:32px}.dw{border-radius:${Math.min(R, 8)}px;overflow:hidden;width:520px}.dbar{height:38px;display:flex;align-items:center;justify-content:space-between;padding:0 14px}.aib{display:flex;align-items:center;gap:4px;font-size:11px;font-weight:700;padding:4px 8px;border-radius:4px}
.dbody{display:grid;grid-template-columns:150px 1fr;height:250px}.dnav{padding:16px 12px;display:flex;flex-direction:column;gap:4px}.dnav span{font-size:12px;padding:7px 10px;border-radius:4px}.dmain{padding:18px}.dmain b{font-size:17px}.tabs{display:flex;gap:4px;margin:12px 0}.tabs span{font-size:12px;font-weight:600;padding:5px 10px;border-radius:4px}.dmain pre{font-size:12px;line-height:20px;padding:12px;border-radius:6px}
.term{position:absolute;right:32px;bottom:32px;width:360px;padding:18px;border-radius:${Math.min(R, 8)}px;font-family:'JetBrains Mono',monospace;font-size:12px;line-height:22px}.term .pr{margin-right:6px}
.costp{display:grid;grid-template-columns:1fr 1fr;gap:20px;align-content:center}.zero{border-radius:${Math.min(R, 8)}px;padding:28px}.zero b{font-size:72px;line-height:80px;font-weight:800;letter-spacing:-.04em}.zero b small{font-size:28px;margin-left:4px}.zero div{display:flex;flex-wrap:wrap;gap:6px;margin-top:18px}.zero span{font-size:12px;font-weight:700;padding:5px 10px;border-radius:999px}
.sv{border-radius:${Math.min(R, 8)}px;padding:28px}.sv>b{font-size:15px}.svr{margin-top:18px}.svr span{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700}.svr em{font-style:normal;width:20px;height:20px;display:flex;align-items:center;justify-content:center;border-radius:50%;font-size:11px}.svr i{display:block;height:8px;border-radius:4px;margin-top:8px}.svr s{display:block;height:8px;border-radius:4px}.sv small{display:block;margin-top:20px;font-size:12px}
/* STEPS */
.stp{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:56px}.stp li{position:relative;padding:32px 28px;border-radius:${R}px}.sn{font-family:'JetBrains Mono',monospace;font-size:12px;font-weight:700;letter-spacing:.06em}.sc{width:48px;height:48px;display:flex;align-items:center;justify-content:center;border-radius:${Math.min(R, 10)}px;margin:18px 0 20px}.stp b{font-size:19px;line-height:28px}.stp p{font-size:15px;line-height:25px;margin-top:8px}
/* SOL */
.s03 h3{font-size:18px;font-weight:700;margin:48px 0 18px;color:${t.sub}}.sg3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.pc{position:relative;padding:28px;border-radius:${R}px;min-height:250px;display:flex;flex-direction:column}.pci{width:40px;height:40px;display:flex;align-items:center;justify-content:center;border-radius:${Math.min(R, 8)}px;margin-bottom:22px}.pc b{font-size:18px;line-height:27px}.pc p{font-size:14px;line-height:23px;color:${t.sub};margin-top:8px}.chp{display:flex;gap:6px;margin-top:14px;flex:1;align-items:flex-start}.chp span{font-size:12px;font-weight:700;padding:4px 9px;border-radius:4px}.pl2{display:flex;align-items:center;gap:6px;font-size:14px;font-weight:700;margin-top:18px}
/* CASES */
.cg{display:grid;grid-template-columns:1fr 400px;gap:20px;margin-top:56px}.feat-c{position:relative;display:grid;grid-template-columns:300px 1fr;border-radius:${R}px;overflow:hidden;min-height:400px}.ph{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px}.ph span{font-size:24px;font-weight:900;letter-spacing:.02em}.ph em{font-style:normal;font-size:12px;font-weight:700;padding:4px 10px;border-radius:999px}
.fq2{padding:40px;display:flex;flex-direction:column}.qm{font-size:56px;line-height:40px;font-weight:800;font-family:Georgia,serif}.fq2 p{font-size:20px;line-height:32px;font-weight:600;margin-top:12px;flex:1}.who{margin-top:24px}.who b{display:block;font-size:15px}.who span{font-size:13px;color:${t.mute}}.tg{display:flex;gap:6px;margin-top:16px}.tg em{font-style:normal;font-size:12px;font-weight:700;padding:4px 10px;border-radius:4px}
.sm2{display:flex;flex-direction:column;gap:20px}.qc{position:relative;flex:1;padding:28px;border-radius:${R}px}.qc .qm{font-size:40px;line-height:28px}.qc p{font-size:15px;line-height:25px;margin-top:8px}
/* FAQ */
.g45{display:grid;grid-template-columns:400px 1fr;gap:72px}.fq{display:flex;flex-direction:column;gap:10px}.fq>div{position:relative;padding:22px 24px;border-radius:${Math.min(R, 10)}px}.fq .ah b{font-size:16px;display:flex;gap:12px}.fq .ah b em{font-style:normal;font-family:'JetBrains Mono',monospace;color:${t.a};font-size:14px}.fq .on .ah svg{transform:rotate(45deg)}.fq p{font-size:14px;line-height:24px;color:${t.sub};margin-top:10px;padding-left:34px}
/* CTA */
.cta{padding:0 0 112px}.cbox{position:relative;overflow:hidden;border-radius:${R + 6}px;padding:88px 0}.ci{position:relative;text-align:center}.ci h2{font-size:40px;line-height:52px;font-weight:800;letter-spacing:-.03em}.ci p{margin-top:14px;font-size:16px}.cd{position:absolute;inset:0;width:100%;height:100%}
/* FOOTER */
footer{padding:64px 0 48px;border-top:1px solid ${t.line};background:${t.bg2};color:${t.sub}}.f5{display:grid;grid-template-columns:repeat(5,1fr);gap:24px}.f5 b{display:block;font-size:14px;color:${t.ink};margin-bottom:10px}.f5 span{display:block;font-size:13px;line-height:30px;white-space:nowrap}
.fco{display:flex;justify-content:space-between;align-items:flex-end;margin-top:48px;padding-top:32px;border-top:1px solid ${t.line}}.fco p{font-size:13px;line-height:22px;margin-top:16px}.fco small{display:block;font-size:12px;color:${t.mute};margin-top:8px}.cc{text-align:right}.cc small{font-size:12px;font-weight:700;color:${t.mute}}.cc b{display:block;font-size:28px;line-height:36px;color:${t.ink};font-weight:800}.cc span{font-size:13px}
.tk{position:absolute;width:10px;height:10px;border-color:${t.a};border-style:solid;border-width:0}.tl{top:-1px;left:-1px;border-top-width:2px;border-left-width:2px}.tr{top:-1px;right:-1px;border-top-width:2px;border-right-width:2px}.bl{bottom:-1px;left:-1px;border-bottom-width:2px;border-left-width:2px}.br{bottom:-1px;right:-1px;border-bottom-width:2px;border-right-width:2px}
`
  const V = {
    /* ===== D1 Graphite — 블루프린트, 아웃라인, 라임 ===== */
    D1: `
.grid-bg{position:absolute;inset:0;background-image:linear-gradient(${t.line} 1px,transparent 1px),linear-gradient(90deg,${t.line} 1px,transparent 1px);background-size:48px 48px;opacity:.55}
.glow{position:absolute;right:-200px;top:-200px;width:900px;height:700px;background:radial-gradient(closest-side,rgba(184,243,74,.16),transparent)}
.mono-tag{display:inline-flex;align-items:center;gap:10px;font-family:'JetBrains Mono',monospace;font-size:13px;color:${t.a};border:1px solid ${t.line};padding:7px 12px;background:${t.bg}}.mono-tag i{width:8px;height:8px;border-radius:50%;background:${t.a2};box-shadow:0 0 0 4px rgba(52,211,153,.18)}
.hv{position:relative;height:460px}.con{position:relative;background:${t.bg2};border:1px solid ${t.line}}.cbar{display:flex;align-items:center;gap:14px;height:44px;padding:0 16px;border-bottom:1px solid ${t.line};font-family:'JetBrains Mono',monospace;font-size:12px}.cbar span{display:flex;gap:6px}.cbar span i{width:9px;height:9px;border-radius:50%;background:${t.line}}.cbar em{margin-left:auto;font-style:normal;color:${t.a2}}
.con pre{padding:22px 20px;font-size:13px;line-height:22px;color:${t.sub}}.cm{color:${t.mute}}.k{color:${t.a}}.s{color:${t.a3}}.p{color:${t.a2}}
.flow{display:flex;align-items:center;gap:8px;padding:16px 20px;border-top:1px solid ${t.line};font-size:12px;font-weight:700}.flow span{display:flex;align-items:center;gap:6px;color:${t.sub}}.flow span i{width:8px;height:8px;background:${t.a2}}.flow .now{color:${t.a}}.flow .now i{background:${t.a}}.flow>b{flex:1;height:1px;background:${t.line}}
.spark{position:absolute;right:-24px;bottom:-36px;width:300px;padding:16px 18px;background:${t.bg3};border:1px solid ${t.line}}.spark p{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px}.spark small{font-family:'JetBrains Mono',monospace;font-size:11px;color:${t.mute}}.spark b{font-family:'JetBrains Mono',monospace;font-size:20px;color:${t.a}}.spark svg{width:100%;height:56px}
.stats{border-top-color:${t.line}}.stats dt{font-family:'JetBrains Mono',monospace}.stats div{border-right:1px solid ${t.line};padding-left:24px}.stats div:first-child{padding-left:0}.stats div:last-child{border-right:0}
.band p{font-family:'JetBrains Mono',monospace;color:${t.a}}
.wc,.stp li,.pc,.qc,.feat-c,.fq>div{border:1px solid ${t.line};background:transparent;border-radius:0}.wc:hover{border-color:${t.a}}.wi,.pci,.sc{border:1px solid ${t.line};color:${t.a};border-radius:0}.wv{background:${t.bg2};border:1px dashed ${t.line};border-radius:0}.wm,.pl2{color:${t.a}}
.rb{stroke:${t.line}}.rf{stroke:${t.a}}.snip code{background:${t.bg};border:1px solid ${t.line};color:${t.sub};border-radius:0}.snip .m{color:${t.a}}.chips span{border:1px solid ${t.line};color:${t.sub};border-radius:0}.chips span:nth-child(3){border-color:${t.a};color:${t.a}}
.cmp i{background:${t.bg3};border-radius:0}.cmp s{background:${t.mute};border-radius:0}.cmp .me s{background:${t.a}}.cmp .me span{color:${t.a}}
.s21{background:${t.bg2};border-top:1px solid ${t.line};border-bottom:1px solid ${t.line}}
.pnl{background:${t.bg};border:1px solid ${t.line};border-radius:0;background-image:linear-gradient(${t.line} 1px,transparent 1px),linear-gradient(90deg,${t.line} 1px,transparent 1px);background-size:24px 24px}
.arch .ah2 em{background:rgba(184,243,74,.12);color:${t.a};border-radius:0}.lb{border:1px solid ${t.a};color:${t.a};background:${t.bg};border-radius:0}.svs span,.side span{border:1px solid ${t.line};background:${t.bg2};border-radius:0;color:${t.sub}}.svs i{background:${t.a2}}.nums div{border-top:1px solid ${t.line}}.nums b{color:${t.a};font-family:'JetBrains Mono',monospace;font-size:26px}.nums small{color:${t.mute}}
.dw{border:1px solid ${t.line};background:${t.bg2};border-radius:0}.dbar{border-bottom:1px solid ${t.line}}.aib{background:${t.a};color:${t.btnInk};border-radius:0}.dnav{border-right:1px solid ${t.line}}.dnav span{color:${t.mute}}.dnav .on{color:${t.a};background:rgba(184,243,74,.08);border-radius:0}.tabs span{color:${t.mute};border-radius:0}.tabs .on{color:${t.ink};border-bottom:1px solid ${t.a}}.dmain pre{background:${t.bg};color:${t.sub};border-radius:0}
.term{background:${t.bg3};border:1px solid ${t.a};color:${t.ink};border-radius:0}.pr{color:${t.a}}.mu{color:${t.mute}}.okk{color:${t.a2}}
.zero,.sv{background:${t.bg2};border:1px solid ${t.line};border-radius:0}.zero b{color:${t.a};font-family:'JetBrains Mono',monospace}.zero span{border:1px solid ${t.line};color:${t.sub};border-radius:0}.svr em{background:${t.bg3};color:${t.sub}}.svr.top em{background:${t.a};color:${t.btnInk}}.svr i{background:${t.bg3};border-radius:0}.svr s{background:${t.mute};border-radius:0}.svr.top s{background:${t.a}}.sv small{color:${t.mute}}
.s24{background:${t.bg2};border-top:1px solid ${t.line};border-bottom:1px solid ${t.line}}.sn{color:${t.a}}.stp p{color:${t.sub}}
.chp span{border:1px solid ${t.line};color:${t.sub};border-radius:0}
.ph{background:repeating-linear-gradient(135deg,${t.bg2} 0 10px,${t.bg3} 10px 20px);border-right:1px solid ${t.line}}.ph em{border:1px solid ${t.a};color:${t.a};border-radius:0}.qm{color:${t.a}}.tg em{border:1px solid ${t.line};color:${t.sub};border-radius:0}
.fq .on{border-color:${t.a}}.fq .on .ah svg{color:${t.a}}
.cbox{border:1px solid ${t.line};background:${t.bg2};border-radius:0}.cbox .grid-bg{opacity:.4}.ci p{color:${t.sub}}
footer{background:${t.bg}}`,
    /* ===== D2 Aurora — 오로라 글로우, 글래스 ===== */
    D2: `
.orb{position:absolute;border-radius:50%;filter:blur(90px);opacity:.75}.o1{width:620px;height:620px;left:-160px;top:-180px;background:#6d28d9}.o2{width:560px;height:560px;right:-160px;top:40px;background:#ff7a59;opacity:.45}.o3{width:520px;height:420px;left:40%;top:420px;background:#4338ca;opacity:.6}
.hero{padding-top:104px}.hero .wrap{position:relative}.pill{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);color:${t.sub}}.gt{background:linear-gradient(90deg,#c4b5fd,#ff8a65 60%,#fcd34d);-webkit-background-clip:text;background-clip:text;color:transparent}
.orbit{position:relative;height:360px;margin-top:40px}.orbit>svg{position:absolute;inset:0;width:100%;height:100%}.core{position:absolute;left:50%;top:50%;width:200px;height:120px;margin:-60px 0 0 -100px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;border-radius:16px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);box-shadow:0 0 80px rgba(167,139,250,.45)}.core b{font-size:16px}.core small{font-size:11px;color:${t.mute};font-family:'JetBrains Mono',monospace}
.nd{position:absolute;transform:translate(-50%,-50%);display:flex;align-items:center;gap:8px;height:40px;padding:0 16px;border-radius:999px;background:rgba(20,16,51,.7);border:1px solid rgba(255,255,255,.16);font-size:14px;font-weight:700}.nd i{width:8px;height:8px;border-radius:50%}
.stats{border-top-color:rgba(255,255,255,.12);margin-top:40px}.stats dd{background:linear-gradient(90deg,#fff,#c4b5fd);-webkit-background-clip:text;background-clip:text;color:transparent}
.band{background:transparent}.lgs span{color:rgba(255,255,255,.45)}
.why{position:relative}.wc,.pc,.qc,.feat-c,.fq>div,.stp li{background:linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.02));border:1px solid rgba(255,255,255,.12)}
.c0 .wi{background:rgba(167,139,250,.18);color:#c4b5fd}.c1 .wi{background:rgba(255,138,101,.18);color:#ff8a65}.c2 .wi{background:rgba(252,211,77,.16);color:#fcd34d}.wv{background:rgba(13,10,34,.55);border:1px solid rgba(255,255,255,.08)}.c0 .wm{color:#c4b5fd}.c1 .wm{color:#ff8a65}.c2 .wm{color:#fcd34d}
.rb{stroke:rgba(255,255,255,.1)}.rf{stroke:#a78bfa}.snip code{background:rgba(255,255,255,.06);color:${t.sub}}.snip .m{color:#ff8a65}.chips span{background:rgba(255,138,101,.12);color:#ffb59e}
.cmp i{background:rgba(255,255,255,.08)}.cmp s{background:rgba(255,255,255,.28)}.cmp .me s{background:linear-gradient(90deg,#fcd34d,#ff8a65)}.cmp .me span{color:#fcd34d}
.s21,.s23{position:relative;background:radial-gradient(800px 400px at 15% 50%,rgba(109,40,217,.28),transparent)}.s22{background:radial-gradient(800px 400px at 85% 50%,rgba(255,122,89,.16),transparent)}
.pnl{background:linear-gradient(160deg,rgba(255,255,255,.09),rgba(255,255,255,.02));border:1px solid rgba(255,255,255,.14)}
.arch .ah2 em{background:rgba(167,139,250,.2);color:#c4b5fd}.lb{background:linear-gradient(100deg,#8b5cf6,#ff7a59);color:#fff}.svs span,.side span{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);color:${t.sub}}.svs i{background:#5eead4;box-shadow:0 0 10px #5eead4}.nums div{border-top:1px solid rgba(255,255,255,.12)}.nums b{background:linear-gradient(90deg,#c4b5fd,#ff8a65);-webkit-background-clip:text;background-clip:text;color:transparent}.nums small{color:${t.mute}}
.dw{background:rgba(13,10,34,.8);border:1px solid rgba(255,255,255,.12)}.dbar{border-bottom:1px solid rgba(255,255,255,.08)}.aib{background:linear-gradient(100deg,#8b5cf6,#ff7a59);color:#fff}.dnav{border-right:1px solid rgba(255,255,255,.08)}.dnav span{color:${t.mute}}.dnav .on{background:rgba(167,139,250,.18);color:#fff}.tabs span{color:${t.mute}}.tabs .on{background:rgba(255,255,255,.1);color:#fff}.dmain pre{background:rgba(255,255,255,.05);color:${t.sub}}.cm{color:${t.mute}}
.term{background:rgba(20,16,51,.92);border:1px solid rgba(255,138,101,.4);box-shadow:0 20px 60px rgba(0,0,0,.4)}.pr{color:#ff8a65}.mu{color:${t.mute}}.okk{color:#5eead4}
.zero,.sv{background:rgba(13,10,34,.55);border:1px solid rgba(255,255,255,.1)}.zero b{background:linear-gradient(90deg,#fcd34d,#ff8a65);-webkit-background-clip:text;background-clip:text;color:transparent}.zero span{background:rgba(252,211,77,.12);color:#fde68a}.svr em{background:rgba(255,255,255,.1)}.svr.top em{background:#ff8a65;color:#fff}.svr i{background:rgba(255,255,255,.08)}.svr s{background:rgba(255,255,255,.3)}.svr.top s{background:linear-gradient(90deg,#a78bfa,#ff8a65)}.sv small{color:${t.mute}}
.s24{background:linear-gradient(180deg,${t.bg2},${t.bg})}.sn{color:#ff8a65}.sc{background:linear-gradient(135deg,rgba(167,139,250,.3),rgba(255,138,101,.3));color:#fff}.stp p{color:${t.sub}}
.t-a .pci{background:rgba(167,139,250,.18);color:#c4b5fd}.t-a2 .pci{background:rgba(255,138,101,.18);color:#ff8a65}.t-a3 .pci{background:rgba(252,211,77,.16);color:#fcd34d}.chp span{background:rgba(255,255,255,.08);color:${t.sub}}.pl2{color:#c4b5fd}
.ph{background:radial-gradient(circle at 30% 30%,#8b5cf6,#2e1065 60%,#140f33)}.ph em{background:rgba(255,255,255,.14)}.qm{color:#ff8a65}.tg em{background:rgba(167,139,250,.18);color:#c4b5fd}
.fq .on{border-color:rgba(167,139,250,.5)}.fq .ah b em{color:#ff8a65}
.cbox{background:linear-gradient(120deg,#2e1065,#4c1d95 45%,#9a3412);border:1px solid rgba(255,255,255,.14)}.cbox .orb{opacity:.5}.ci p{color:rgba(255,255,255,.75)}.cbox .btn.pri{background:#fff;color:#2e1065}
.lnk{color:#c4b5fd}footer{background:#09071a}`,
    /* ===== L1 Paper — 플랫 기하, 컬러 블록 ===== */
    L1: `
.pill{background:${t.ink};color:#fff}.hero h1 u{text-decoration:none;background:linear-gradient(transparent 62%,${t.a3} 62%,${t.a3} 92%,transparent 92%)}
.mosaic{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;height:500px}.tile{position:relative;overflow:hidden;border-radius:${R}px;display:flex;align-items:flex-end;padding:16px}.tile .dec{position:absolute;inset:0;width:100%;height:100%}.tile span{position:relative;font-size:14px;font-weight:800;background:#fff;padding:5px 10px;border-radius:999px}
.tile.p1{background:${t.p1}}.tile.p2{background:${t.p2}}.tile.p3{background:${t.p3}}.tile.ink{background:${t.ink}}.tile.core{background:#fff;border:2px solid ${t.ink};flex-direction:column;align-items:center;justify-content:center;gap:10px}.tile.core b{font-size:15px}
.stats{border-top:2px solid ${t.ink}}.stats dt{color:${t.a}}
.band{background:${t.bg2};border:0}
.wc{border-radius:${R}px}.c0{background:${t.p1}}.c1{background:${t.p2}}.c2{background:${t.p3}}.wi{background:${t.ink};color:#fff}.wn{color:${t.ink}}.wv{background:#fff;border-radius:${R - 2}px}.wd{color:${t.ink};opacity:.78}.wm{color:${t.ink};text-decoration:underline;text-underline-offset:4px}
.rb{stroke:${t.p1}}.rf{stroke:${t.a}}.snip code{background:${t.ink};color:#fff}.snip .m{color:${t.a3}}.chips span{background:${t.p2};color:${t.ink}}.chips span:nth-child(odd){background:${t.a2};color:#fff}
.cmp i{background:${t.bg2}}.cmp s{background:#cfc6b8}.cmp .me s{background:${t.a}}.cmp .me span{color:${t.a}}
.s21{background:${t.ink};color:#fff}.s21 .ld,.s21 .ai p,.s21 .eb{color:#bdb5aa}.s21 .ai:not(.on) .ah{color:#bdb5aa}.s21 .acc,.s21 .ai{border-color:#3a352e}
.pnl{border-radius:${R + 2}px}.s21 .pnl{background:#2a2621}
.arch .ah2 em{background:${t.a3};color:${t.ink}}.lb{background:${t.a};color:#fff}.svs span{background:#fff;color:${t.ink}}.svs span:nth-child(2){background:${t.p2}}.svs i{background:${t.a2}}.side span{background:#3a352e;color:#fff}.nums div{border-top:2px solid ${t.a3}}.nums b{color:${t.a3}}.nums small{color:#bdb5aa}.arch .ah2{color:#fff}
.s22 .pnl{background:${t.p2}}.dw{background:#fff;border:2px solid ${t.ink}}.dbar{border-bottom:2px solid ${t.ink}}.aib{background:${t.a};color:#fff}.dnav{background:${t.bg};border-right:1px solid ${t.line}}.dnav span{color:${t.sub}}.dnav .on{background:${t.ink};color:#fff}.tabs span{color:${t.sub}}.tabs .on{background:${t.a3};color:${t.ink}}.dmain pre{background:${t.ink};color:#e8e1d6}.cm{color:#9b9388}
.term{background:${t.a};color:#fff;border:2px solid ${t.ink}}.term .mu{color:#ffe1d3}.okk{color:#fff;font-weight:700}
.s23 .pnl{background:${t.p3}}.zero{background:${t.ink};color:#fff}.zero b{color:${t.a3}}.zero span{background:#3a352e;color:#fff}.sv{background:#fff}.svr em{background:${t.bg2}}.svr.top em{background:${t.a};color:#fff}.svr i{background:${t.bg2}}.svr s{background:#cfc6b8}.svr.top s{background:${t.a}}.sv small{color:${t.mute}}
.s24{background:${t.bg2}}.stp li{background:#fff}.stp li:nth-child(1) .sc{background:${t.a};color:#fff}.stp li:nth-child(2) .sc{background:${t.a2};color:#fff}.stp li:nth-child(3) .sc{background:${t.a3};color:${t.ink}}.sn{color:${t.mute}}.stp p{color:${t.sub}}
.pc{background:#fff;border:1px solid ${t.line}}.t-a .pci{background:${t.p1};color:${t.a}}.t-a2 .pci{background:${t.p2};color:${t.a2}}.t-a3 .pci{background:${t.p3};color:#b07d00}.chp span{background:${t.bg2};color:${t.sub}}.pl2{color:${t.ink}}
.feat-c{background:#fff;border:1px solid ${t.line}}.ph{background:${t.a}}.ph span{color:#fff}.ph em{background:#fff;color:${t.a}}.qm{color:${t.a}}.tg em{background:${t.p2};color:${t.ink}}.qc{background:${t.p3}}.qc+.qc{background:${t.p2}}
.fq>div{background:#fff;border:1px solid ${t.line}}.fq .on{border:2px solid ${t.ink}}
.cbox{background:${t.a};color:#fff}.ci p{color:#ffe7dc}.cbox .btn.pri{background:${t.ink}}.cbox .btn.ghost{background:transparent;border-color:rgba(255,255,255,.6);color:#fff}
.lnk{color:${t.a}}`,
    /* ===== L2 Bento — 화이트 UI 콜라주, 소프트 섀도 ===== */
    L2: `
.dots{position:absolute;inset:0;background-image:radial-gradient(#dfe6e3 1px,transparent 1px);background-size:20px 20px;-webkit-mask-image:linear-gradient(#000,transparent 70%)}
.hero{background:linear-gradient(180deg,#f0fbf6,#fff 60%)}.pill{background:#fff;border:1px solid ${t.line};color:${t.sub};box-shadow:0 1px 2px rgba(16,24,40,.05)}.pill i{width:8px;height:8px;border-radius:50%;background:${t.a}}
.bento{display:grid;grid-template-columns:1.25fr 1fr 1fr;grid-template-rows:180px 150px;gap:16px;margin-top:64px}
.bx{background:#fff;border:1px solid ${t.line};border-radius:${R}px;padding:20px;box-shadow:0 1px 2px rgba(16,24,40,.04),0 12px 32px rgba(16,24,40,.07)}.bxh{display:flex;align-items:center;gap:10px;margin-bottom:14px}.bxh b{font-size:14px}.bxh em,.bxh small{margin-left:auto;font-style:normal;font-size:12px;font-weight:700}.bxh small{color:${t.mute}}
.ti{width:28px;height:28px;display:flex;align-items:center;justify-content:center;border-radius:8px}.ti.g{background:#d1fae5;color:#059669}.ti.s{background:#e0f2fe;color:#0284c7}.ti.a{background:#fef3c7;color:#b45309}.ok{color:#059669;background:#d1fae5;padding:3px 8px;border-radius:999px}
.row{display:flex;justify-content:space-between;font-size:13px;line-height:28px;color:${t.sub}}.row b{color:${t.ink}}.row.tot{border-top:1px dashed ${t.line};margin-top:4px;padding-top:4px}.row.tot b{font-size:15px}.plus{color:#059669!important}
.tl{display:flex;gap:6px;margin-top:18px}.tl span{flex:1;font-size:11px;font-weight:700;color:#059669;border-top:3px solid ${t.a};padding-top:6px}
.big{font-size:26px;font-weight:800}.big small{font-size:14px;margin-left:2px;color:${t.mute}}.bars{display:flex;align-items:flex-end;gap:6px;height:56px;margin-top:8px}.bars i{flex:1;background:#bae6fd;border-radius:3px}.bars i:last-child{background:${t.a2}}

.bub{background:#fef9c3;border-radius:10px 10px 10px 2px;padding:10px 12px;font-size:13px;line-height:20px}.sent{display:flex;align-items:center;gap:4px;margin-top:8px;font-size:12px;color:${t.mute}}
.b-api{display:flex;flex-direction:column;justify-content:center;gap:10px;background:#0e1a15;border-color:#0e1a15}.b-api code{font-size:13px;color:#d1fae5}.b-api code span{color:${t.a};font-weight:700;margin-right:6px}.b-api .r{color:#7dd3fc}
.bento{grid-template-columns:1.3fr 1fr 1fr 1fr;grid-template-rows:170px 170px}.b-inv{grid-column:1;grid-row:1/3}.b-bank{grid-column:2;grid-row:1}.b-msg{grid-column:2;grid-row:2}.b-chart{grid-column:3;grid-row:1/3}.b-card{grid-column:4;grid-row:1}.b-api{grid-column:4;grid-row:2}.b-chart .bars{height:200px}
.stats{display:none}
.band{background:#fff}.lgs span{color:#9aa5a0}
.wc{background:#fff;border:1px solid ${t.line};border-radius:${R}px;box-shadow:0 1px 2px rgba(16,24,40,.04),0 8px 24px rgba(16,24,40,.05)}.c0 .wi{background:#d1fae5;color:#059669}.c1 .wi{background:#e0f2fe;color:#0284c7}.c2 .wi{background:#fef3c7;color:#b45309}.wv{background:${t.bg2}}.wm{color:#2962ff}
.rb{stroke:#d1fae5}.rf{stroke:${t.a}}.snip code{background:#0e1a15;color:#d1fae5}.snip .m{color:${t.a}}.chips span{background:#e0f2fe;color:#0369a1}
.cmp i{background:#eef2f1}.cmp s{background:#cbd5d1}.cmp .me s{background:${t.a3}}.cmp .me span{color:#b45309}
.s21{background:${t.bg2}}.s23{background:${t.bg2}}
.pnl{background:#fff;border:1px solid ${t.line};box-shadow:0 1px 2px rgba(16,24,40,.04),0 16px 40px rgba(16,24,40,.07)}
.arch .ah2 em{background:#d1fae5;color:#059669}.lb{background:#ecfdf5;color:#059669;border:1px solid #a7f3d0}.svs span{background:${t.bg2};border:1px solid ${t.line};color:${t.ink}}.svs i{background:${t.a};box-shadow:0 0 0 3px #d1fae5}.side span{background:#f0f9ff;color:#0369a1}.nums div{border-top:1px solid ${t.line}}.nums small{color:${t.mute}}
.dw{border:1px solid ${t.line};box-shadow:0 8px 24px rgba(16,24,40,.06)}.dbar{border-bottom:1px solid ${t.line};background:${t.bg2}}.aib{background:#2962ff;color:#fff}.dnav{background:${t.bg2}}.dnav span{color:${t.sub}}.dnav .on{background:#e0f2fe;color:#0369a1}.tabs span{color:${t.sub}}.tabs .on{background:#0e1a15;color:#fff}.dmain pre{background:#0e1a15;color:#d1fae5}.cm{color:#6b7f77}
.term{background:#0e1a15;color:#e7f5ef;box-shadow:0 20px 48px rgba(16,24,40,.22)}.pr{color:${t.a}}.mu{color:#7f9a90}.okk{color:${t.a}}
.zero{background:#fffbeb;border:1px solid #fde68a}.zero b{color:#b45309}.zero span{background:#fff;color:#92400e;border:1px solid #fde68a}.sv{background:${t.bg2}}.svr em{background:#fff;border:1px solid ${t.line}}.svr.top em{background:${t.a};color:#fff;border:0}.svr i{background:#e5ebe9}.svr s{background:#cbd5d1}.svr.top s{background:${t.a}}.sv small{color:${t.mute}}
.s24{background:linear-gradient(180deg,#ecfdf5,#f0f9ff)}.stp li{background:#fff;box-shadow:0 1px 2px rgba(16,24,40,.04),0 8px 24px rgba(16,24,40,.06)}.stp li:nth-child(1) .sc{background:#d1fae5;color:#059669}.stp li:nth-child(2) .sc{background:#e0f2fe;color:#0284c7}.stp li:nth-child(3) .sc{background:#fef3c7;color:#b45309}.sn{color:${t.mute}}.stp p{color:${t.sub}}
.pc{background:#fff;border:1px solid ${t.line}}.t-a .pci{background:#d1fae5;color:#059669}.t-a2 .pci{background:#e0f2fe;color:#0284c7}.t-a3 .pci{background:#fef3c7;color:#b45309}.chp span{background:${t.bg2};color:${t.sub}}.pl2{color:#2962ff}
.feat-c,.qc{background:#fff;border:1px solid ${t.line};box-shadow:0 8px 24px rgba(16,24,40,.05)}.ph{background:linear-gradient(135deg,#a7f3d0,#bae6fd)}.ph span{color:#064e3b}.ph em{background:#fff;color:#059669}.qm{color:${t.a}}.tg em{background:#ecfdf5;color:#059669}
.s05{background:${t.bg2}}.fq>div{background:#fff;border:1px solid ${t.line}}.fq .on{box-shadow:0 8px 24px rgba(16,24,40,.06)}.fq .ah b em{color:${t.a}}
.cbox{background:linear-gradient(120deg,#d1fae5,#e0f2fe 55%,#fef3c7)}.cbox .dots{-webkit-mask-image:none;opacity:.6}.ci p{color:${t.sub}}
.lnk{color:#2962ff}`
  }
  return base + V[k]
}

mkdirSync(resolve(here, 'out'), { recursive: true })
for (const k of Object.keys(TH)) {
  const html = page(k)
  writeFileSync(resolve(here, `out/main-v7-${k}.html`), html)
  console.log(`out/main-v7-${k}.html`, (html.length / 1024).toFixed(0) + 'KB')
}
