#!/usr/bin/env node
/**
 * 메인 시안 v7 — v6 구조 유지 + 레퍼런스 벤치마크 기준(docs/design/MAIN_BENCHMARK.md)으로 고도화
 *  라이트 전용(사이트 다크모드는 문서 영역만) · 브랜드 블루 #3369E7 계열 액센트 · 소프트 서피스/헤어라인
 *  A 견고함(딥네이비·스틸) = 와이어프레임 각 섹션 "컨셉 A판" 레이아웃
 *  B 혁신성(선명한 블루·아쿠아) = 와이어프레임 각 섹션 "컨셉 B판" 레이아웃
 *  공통 섹션(GNB·02·02-4·03·05·06·푸터)은 같은 구조, 톤만 다름
 *  타입 스케일: 팀 기준 보드 + 토스페이먼츠 실측(docs/DECISIONS.md)
 * 기준 스펙: docs/wireframe/MAIN.md
 */
import { writeFileSync, mkdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { C, ic, logo, symbol, font } from './lib.mjs'
const here = dirname(fileURLToPath(import.meta.url))

const TH = {
  A: { name: 'A · 견고함', ink: '#0e1525', sub: '#4a5468', mute: '#5f687c', surf: '#f4f6f9', line: '#e5e8ee', pri: '#0f2350', link: '#2a5bd7', dark: '#081633', dark2: '#10234b', acc: '#9fb5d4', glow1: 'rgba(91,123,166,.55)', glow2: 'rgba(190,210,235,.9)' },
  B: { name: 'B · 혁신성', ink: '#0b1630', sub: '#45526c', mute: '#5a6684', surf: '#f2f6fd', line: '#e1e8f3', pri: '#2a5bd7', link: '#2a5bd7', dark: '#061445', dark2: '#0d2a8a', acc: '#12c8d4', glow1: 'rgba(31,94,255,.7)', glow2: 'rgba(170,240,255,1)' }
}
const LOGOS16 = ['카카오', '다이소', '코카콜라', 'W컨셉', '현대벤디스', '국가철도공단', '농협정보시스템', 'KB신용정보', '카카오모빌리티', '후지필름', '토스모바일', 'KT엠모바일', '효성ITX', '신세계디에프', '영풍문고', '캐치테이블']

function page(k) {
  const t = TH[k], A = k === 'A'
  const btn = (l, kind = 'pri') => `<span class="btn ${kind}">${l}</span>`
  const lnk = l => `<span class="lnk">${l}${ic('arrow', 16)}</span>`
  const eyeH2 = (eb, h) => `<p class="eb">${eb}</p><h2>${h}</h2>`
  const split = (eb, h, lead) => `<div class="hd split"><div>${eyeH2(eb, h)}</div>${lead ? `<p class="ld">${lead}</p>` : ''}</div>`
  const acc = (items, dk = false) => `<div class="acc${dk ? ' dk' : ''}">${items.map((x, i) => `<div class="ai${i === 0 ? ' on' : ''}"><div class="ah"><b>${x.t}</b>${ic('chev', 20)}</div>${i === 0 ? `<p>${x.d}</p>` : ''}</div>`).join('')}</div>`

  /* GNB (컨셉 공통) */
  const gnb = `<header class="gnb"><div class="gi">${logo('#fff', 22)}<nav><span>API 소개${ic('chev', 15)}</span><span>API 개발 문서</span><span>요금 안내</span><span>고객지원·리소스${ic('chev', 15)}</span></nav><div class="gr"><span>로그인</span>${btn('테스트 시작하기', A ? 'wh sm' : 'pri sm')}</div></div></header>`

  /* 01 Hero — A판: 가운데 정렬 면 + 흐르는 로고 띠 / B판: 6:6 + 연결 도식 + 로고 2줄 정지 */
  const lead3 = `기업에 필요한 기술을 하나로, 더 나은 비즈니스를 위한 연결.<br>세금계산서 발행부터 홈택스·계좌·카드 조회, 문자·팩스 발송까지<br>바로빌 API로 완성하세요.`
  const hero = A
    ? `<section class="hero ha"><div class="hz"><i class="g1"></i><i class="arc"></i></div><div class="wrap hc"><p class="eb">${C.eyebrow}</p><h1>기술의 연결,<br>더 큰 비즈니스 가치</h1><p class="ld">${lead3}</p><div class="btns c">${btn('테스트 시작하기', 'wh w176')}${btn('견적 문의', 'ghost w128')}</div></div></section>
       <div class="band"><div class="mq">${LOGOS16.slice(0, 9).map(l => `<span>${l}</span>`).join('')}</div></div>`
    : `<section class="hero hb"><div class="hz"><i class="g1"></i></div><div class="wrap h66">
        <div><p class="eb">${C.eyebrow}</p><h1>기술의 연결,<br>더 큰 비즈니스 가치</h1><p class="ld">${lead3}</p><div class="btns">${btn('테스트 시작하기', 'pri w176')}${btn('견적 문의', 'ghost w128')}</div></div>
        <figure class="dg" aria-label="연결 개념 도식">
          <svg viewBox="0 0 592 440" fill="none"><defs><linearGradient id="lg" x1="0" x2="1"><stop offset="0" stop-color="#1f5eff" stop-opacity=".3"/><stop offset="1" stop-color="#12c8d4"/></linearGradient></defs>
          <path d="M150 220 H222" stroke="url(#lg)" stroke-width="2.5"/>${[70, 170, 270, 370].map(y => `<path d="M370 220 C 430 220, 430 ${y}, 476 ${y}" stroke="url(#lg)" stroke-width="2.5"/>`).join('')}</svg>
          <div class="ds"><small>우리 시스템</small><b>ERP</b><b>SaaS</b></div>
          <div class="dh">${symbol(52)}<span>바로빌 API</span></div>
          ${['국세청', '은행', '카드사', '통신사'].map((n, i) => `<div class="dd" style="top:${[70, 170, 270, 370][i] - 22}px"><i></i>${n}</div>`).join('')}
        </figure></div></section>
       <div class="band b2"><div class="wrap lg2">${LOGOS16.slice(0, 12).map(l => `<span>${l}</span>`).join('')}</div></div>`

  /* 02 WHY (컨셉 공통 · 안 A) — 라벨(아이콘+H3) → 카드(제목·화면 조각·보조 줄) → 설명 */
  const cards = [
    { k: 'shield', mt: '', mv: `<div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" stroke-width="10" fill="none" class="rb"/><circle cx="60" cy="60" r="50" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="293 314" transform="rotate(-90 60 60)" class="rf"/></svg><b>93.3%</b></div><p class="mvt">2009년 연동 고객 유지율</p>`, mf: '2026년 11월 조사 기준' },
    { k: 'plug', mt: '', mv: `<div class="snip"><div class="code"><span class="cth"><i></i><i></i><i></i></span><span class="cpr">전자세금계산서 발행 코드 작성해 줘</span><span class="cl lt"><i class="k1" style="width:26px"></i><i class="k2" style="width:60px"></i></span><span class="cl lt"><i class="k4" style="width:14px"></i><i class="k3" style="width:48px"></i><i class="k2" style="width:30px"></i></span><span class="cl lt"><i class="k4" style="width:14px"></i><i class="k5" style="width:64px"></i></span></div><div class="nodes">${['Docs', 'OpenAPI MCP', 'SDK', 'Sandbox', 'REST API', 'SOAP API'].map((n, i) => `<span class="${i > 1 && i < 4 ? 'sm' : ''}">${n}</span>`).join('')}</div></div>`, mf: '' },
    { k: 'coin', mt: '월 이용 비용 비교', mv: `<div class="cmp"><div class="r me"><span>바로빌</span><i style="width:28.7%"></i></div><div class="z0"><em>도입비 0원</em><em>기본료 0원</em><em>유지보수비 0원</em></div><div class="r"><span>A사</span><i style="width:57%"></i></div><div class="r"><span>B사</span><i style="width:100%"></i></div></div>`, mf: '' }
  ]
  const why = `<section class="sec why">
    <div class="wrap">${split('WHY BAROBILL', '기업이 원하는 API,<br>바로빌을 선택하는 이유 3가지', '바로빌은 2009년부터 쌓아 온 운영 노하우, 빠르고 간편한 연동, 합리적인 단가로 선택받습니다.')}
    <div class="wg">${C.why.map((w, i) => `<div class="wc"><div class="wl">${ic(w.k, 22)}<b>${w.t}</b></div><div class="mc m${i}">${cards[i].mt ? `<p class="mt">${cards[i].mt}</p>` : ''}<div class="mv">${cards[i].mv}</div>${cards[i].mf ? `<p class="mf">${cards[i].mf}</p>` : ''}</div><p class="wd">${w.d}</p></div>`).join('')}</div></div></section>`

  /* 02-1 운영 안정성 (DARK) — A판: 시각 패널 + 아코디언 / B판: 머리말 + 숫자 칸 + 근거 4칸 */
  const s21h = '연동 후, 운영은<br>바로빌이 함께 합니다'
  const s21l = '매달 약 700만 건을 처리하는 안정적인 엔진을 그대로 연동하세요. 서버·장애 대응·백업과 국세청·은행·카드사 정책 변화 대응까지 바로빌이 맡습니다.'
  const chips = ['AWS 서울 리전 · 내부망 분리', '로드밸런서 · 다중 서버', '', '정기 자동 백업']
  const s21 = A
    ? `<section class="sec dark s21"><div class="wrap g75">
        <div class="pnl"><div class="pt">${ic('cloud', 24)}<b>AWS 서울 리전 운영</b></div><svg class="pl" viewBox="0 0 520 64" fill="none"><path d="M260 0V32 M86 64V32H434V64 M260 32V64"/></svg><div class="pb">${C.pillars.slice(1).map(p => `<div>${ic(p.k, 22)}<b>${p.t}</b></div>`).join('')}</div></div>
        <div>${eyeH2('01 운영 안정성', s21h)}<p class="ld sub">${s21l}</p>${acc(C.pillars.map(p => ({ t: p.t, d: p.d })), true)}</div></div></section>`
    : `<section class="sec dark s21"><div class="wrap">${split('01 운영 안정성', s21h, s21l)}
        <div class="nums"><div><b>25만</b><span>누적 고객사 수</span><small>2026년 11월 11일 기준, 누적 고객사</small></div><div><b>약 700만 건</b><span>월평균 API 호출</span><small>2026년 상반기 월평균, 테스트 호출 제외</small></div></div>
        <div class="ev4">${C.pillars.map((p, i) => `<div><span class="ei">${ic(p.k, 22)}</span><b>${p.t}</b><p>${p.d}</p>${chips[i] ? `<em>${chips[i]}</em>` : ''}</div>`).join('')}</div></div></section>`

  /* 02-2 연동 편의성 — A판: 이미지 + 아코디언 / B판: 머리말 + 점선 칸 셋 + 지원 한 줄 */
  const s22h = 'AI로 더 빠르게,<br>기술지원은 확실하게'
  const s22l = 'AI 도구를 쓰든, 직접 개발하든 바로빌 문서 하나로 막힘없이 연동할 수 있습니다.'
  const term = `<div class="term"><div class="tb"><i></i><i></i><i></i></div><p><span class="pr">&gt;</span> 바로빌 현금영수증 발행 연동 코드 작성해 줘</p><p class="mu">· llms.txt에서 관련 문서를 찾았습니다</p><p class="mu">· 현금영수증 문서(.md)를 읽었습니다</p><p><span class="ok">✓</span> 코드 작성 완료</p><p class="mu">참조: 현금영수증 발행 API 문서</p></div>`
  const doc = `<div class="doc"><div class="db">${logo(t.ink, 13)}<span class="aib">${ic('sparkle', 11, '#fff')}AI로 열기</span></div><div class="dbd"><div class="dn">${['시작하기', '인증키 발급', '현금영수증 발행', '발행 취소', '오류 코드'].map((w, i) => `<span class="${i === 2 ? 'on' : ''}">${w}</span>`).join('')}</div><div class="dm"><small>API 레퍼런스 · 현금영수증</small><b>현금영수증 발행</b><p>주문·결제 시스템에서 현금영수증을 발행하고 국세청에 전송합니다.</p><div class="dc"><span class="dct">요청 예시</span><span class="cl"><i class="k1" style="width:34px"></i><i class="k2" style="width:72px"></i><i class="k3" style="width:40px"></i></span><span class="cl"><i class="k4" style="width:18px"></i><i class="k2" style="width:96px"></i></span><span class="cl"><i class="k4" style="width:18px"></i><i class="k3" style="width:58px"></i><i class="k2" style="width:44px"></i></span><span class="cl"><i class="k4" style="width:18px"></i><i class="k5" style="width:80px"></i></span><span class="cl"><i class="k1" style="width:22px"></i></span></div></div></div></div>`
  const support = `<p class="note">${ic('headset', 16)} 연동 개발 중 막히면 전담 엔지니어가 1:1로 도와드립니다.</p>`
  const s22 = A
    ? `<section class="sec s22"><div class="wrap g75">
        <div class="img">${doc}${term}<div class="qn"><p>“빠르게 도입하고 운영 전환할 수 있는 서비스”</p><span><i>지</i><span><b>주식회사 지구하다 김** 차장</b>2026년 10월 연동 경험 설문</span></span></div></div>
        <div>${eyeH2('02 연동 편의성', s22h)}<p class="ld sub">${s22l}</p>${acc(C.dev)}${support}${lnk('API 개발 문서 보기')}</div></div></section>`
    : `<section class="sec s22"><div class="wrap">${split('02 연동 편의성', s22h, s22l)}
        <div class="dash3">
          <div class="dc3"><div class="gx files">${['.md', 'llms.txt', 'OpenAPI'].map((f, i) => `<span class="${i === 1 ? 'hi' : ''}">${f}</span>`).join('')}</div><b>AI 도구 문서</b><p>AI 도구가 마크다운 원문 · llms.txt · OpenAPI 3.0으로 바로빌 문서를 추측 없이 읽습니다.</p></div>
          <div class="dc3"><div class="gx agent"><div class="ag"><span class="pr">&gt;</span> 바로빌 전자세금계산서 발행 연동 코드를 Node.js로 작성해 줘</div><div class="ag mu">✓ 발행 명세 조회 · ✓ 샘플·오류 코드 확인</div><div class="ag ok">✓ 코드 작성 완료</div></div><b>AI 에이전트 창</b><p>사람이 읽기에도 명확한 문서 — API마다 요청·응답 예시를 두고, 오류 코드마다 원인과 조치를 적습니다.</p></div>
          <div class="dc3"><div class="gx langs">${['Java', 'Node.js', 'Python', '.NET', 'PHP', 'ASP', 'Delphi', 'PowerBuilder', 'Visual Basic'].map(l => `<span>${l}</span>`).join('')}<span class="more">+9</span></div><b>18개 언어 예제 코드</b><p>Java·Node.js부터 Delphi·PowerBuilder까지, 쓰는 언어의 예제 코드로 시작합니다.</p></div>
        </div>
        <div class="sline">${support}${lnk('API 개발 문서 보기')}</div></div></section>`

  /* 02-3 비용 경쟁력 — A판: 설문 카드 패널 + 아코디언 / B판: 머리말 + 점선 칸 둘 + 단가 안내 줄 */
  const s23h = '도입 비용은 ZERO<br>운영은 경제적으로'
  const s23l = '합리적인 이용 단가는 물론, 별도의 도입비·유지보수비·기술지원비도 없습니다. 비용의 차이를 경험하세요.'
  const survey = `<div class="sv"><b>바로빌을 선택한 이유</b>${[['단가', 100], ['개발 환경', 50], ['서비스 범위', 17]].map(([r, w], i) => `<div class="svr${i === 0 ? ' top' : ''}"><span><em>${i + 1}</em>${r}</span><i><s style="width:${w}%"></s></i></div>`).join('')}<small>2026년 10월 연동 경험 설문</small></div>`
  const bill = `<div class="bill"><div class="bh"><span>월 이용 명세</span><em>예시 화면</em></div>${[['도입비','0원'],['월 기본료','0원'],['유지보수비','0원'],['기술지원비','0원']].map(([a,b])=>`<div class="br"><span>${a}</span><b>${b}</b></div>`).join('')}<div class="br tot"><span>API 이용료</span><b>사용한 만큼만</b></div></div>`
  const s23 = A
    ? `<section class="sec s23"><div class="wrap g75">
        <div class="img cost">${bill}${survey}</div>
        <div>${eyeH2('03 비용 경쟁력', s23h)}<p class="ld sub">${s23l}</p>${acc(C.cost)}<p class="note">파트너 등록 후 콘솔에서 단가를 확인할 수 있습니다.</p>${lnk('요금 안내 보기')}</div></div></section>`
    : `<section class="sec s23"><div class="wrap">${split('03 비용 경쟁력', s23h, s23l)}
        <div class="dash2"><div class="dc3 zc"><b class="zero">0원</b><div class="zl">${['월 기본료', '연동비', '도입비', '유지보수비', '기술지원비'].map(x => `<span>${x}</span>`).join('')}</div><p>연동부터 기술 지원까지, API 사용료 외에 추가로 드는 비용은 없습니다.</p></div><div class="dc3">${survey}</div></div>
        <div class="sline"><p class="note">파트너 등록 후 콘솔에서 단가를 확인할 수 있습니다.</p>${lnk('요금 안내 보기')}</div></div></section>`

  /* 02-4 시작 절차 (컨셉 공통 · 연한 면 · 정적 Stepper) */
  const s24 = `<section class="sec s24"><div class="wrap">
    <div class="hd split"><div>${eyeH2('시작도 간단하게', '테스트부터 운영까지,<br>간편하게 바로 시작하세요')}</div><div><p class="ld">파트너 등록하면 테스트·운영 인증키가 바로 발급됩니다. 연동 상담이 필요하시면 운영팀이 신속하게 도와드립니다.</p></div></div>
    <ol class="stp">${C.steps.map((s, i) => `<li><span class="sc">${ic(s.k, 24)}</span><b>${s.t}</b><p>${s.d}</p></li>`).join('')}</ol>
    <div class="btns c">${btn('테스트 시작하기')}</div><div class="c mt16">${lnk('연동 상담')}</div></div></section>`

  /* 03 상황별 솔루션 (컨셉 공통 · 톤만: B는 아이콘) */
  const s03 = `<section class="sec s03"><div class="wrap">${eyeH2('상황별 솔루션', '우리 회사에 필요한 API, 업무 목적에 맞게 선택하세요')}
    ${C.sol.map(g => `<h3>${g.g}</h3><div class="sg3">${g.items.map(s => `<div class="pc"><span class="pci">${ic(s.k, 22)}</span><b>${s.t}</b><p>${s.d}</p>${s.chips.length ? `<div class="chp">${s.chips.map(c => `<span>${c}</span>`).join('')}</div>` : ''}<span class="pl2">${s.l}${ic('arrow', 15)}</span></div>`).join('')}</div>`).join('')}</div></section>`

  /* 04 고객 사례 — A판: 피처 카드 + 인터뷰 카드 2 / B판: 큰 인용 + 로고 탭 */
  const c0 = C.cases[0]
  const s04 = A
    ? `<section class="sec s04"><div class="wrap"><div class="c">${eyeH2('고객 사례', '고객이 직접 경험한 효과를<br>도입 사례로 확인하세요')}</div>
        <div class="cg"><div class="feat" data-slot="case-photo"><span class="qg">“</span><span class="wm">${c0.m || ''}</span><div class="ft"><p>${c0.q}</p><span><b>${c0.c}</b> · ${c0.i}</span><small><em>전자세금계산서</em><em>휴폐업조회</em>도입 시기 ${c0.y}</small></div></div>
        <div class="sm2">${C.cases.slice(1).map(c => `<div><p>${c.q}</p><div class="sf"><span><b>${c.c}</b> · ${c.i}</span><small>도입 시기 ${c.y}</small></div></div>`).join('')}</div></div>
        <div class="c mt48">${lnk('고객사 레퍼런스 더보기')}</div></div></section>`
    : `<section class="sec s04"><div class="wrap"><div class="c">${eyeH2('고객 사례', '고객이 직접 경험한 효과를<br>도입 사례로 확인하세요')}</div>
        <figure class="bq"><span class="rl">W</span><blockquote>“…당사가 사용하고있는 사이트와 연동되어 사이트에서 바로<br>세금계산서 발행되어 수 천 건에 해당하는 세금계산서를<br>편리하게 발행하고 있습니다.”</blockquote><figcaption><b>㈜더블유컨셉코리아</b> · 이커머스(패션 플랫폼)</figcaption><small>도입 시기 2012년</small>${lnk('인터뷰 전체 보기')}</figure>
        <div class="tabs">${['㈜더블유컨셉코리아', '㈜카카오', '㈜아성다이소', '국가철도공단'].map((n, i) => `<span class="${i === 0 ? 'on' : ''}">${['W컨셉', '카카오', '다이소', '국가철도공단'][i]}</span>`).join('')}</div>
        <div class="c mt32">${lnk('고객사 레퍼런스 더보기')}</div></div></section>`

  /* 05 FAQ (컨셉 공통) */
  const s05 = `<section class="sec s05"><div class="wrap">${eyeH2('자주 묻는 질문', '시작하기 전에 많이 묻는 것')}
    <div class="fq">${C.faq.map(([q, a], i) => `<div class="${i === 0 ? 'on' : ''}"><div class="ah"><b>${q}</b>${ic('chev', 20)}</div>${a ? `<p>${a}</p>` : ''}</div>`).join('')}</div><div class="mt32">${lnk('질문 전체 보기')}</div></div></section>`

  /* 06 하단 CTA (DARK · B판만 배경 연결 선 패턴) */
  const s06 = `<section class="cta">${A ? '<i class="carc"></i>' : `<svg class="pat" viewBox="0 0 1440 420" preserveAspectRatio="none" fill="none">${[0, 1, 2, 3].map(i => `<path d="M-20 ${330 - i * 50} C 400 ${300 - i * 40}, 900 ${420 - i * 70}, 1460 ${150 - i * 20}" stroke="rgba(127,243,248,${0.08 + i * 0.04})"/>`).join('')}</svg>`}<div class="wrap c"><h2>바로빌 API<br>지금 무료로 시작하세요</h2><div class="btns c eq">${btn('바로 시작하기', A ? 'wh' : 'pri')}${btn('문의하기', 'ghost')}${btn('소개자료 요청하기', 'ghost')}</div><p class="cs">문서부터 보고 싶다면 <u>API 개발 문서</u></p></div></section>`

  /* 푸터 (사이트 공통 · 4묶음) */
  const site = [['상황별 솔루션', ['회계·경비 데이터 수집', '매출증빙 발행', '입금 확인·정산', 'SaaS·플랫폼에 탑재', '재판매로 수익화', 'SI·외주 구축']], ['개발자 문서', ['REST API 가이드', 'REST API 레퍼런스', 'SOAP API 가이드', 'SOAP API 레퍼런스', '오류코드 조회', '샘플 다운로드']], ['요금·고객지원', ['요금 안내', '이용문의', 'FAQ', '고객사례', '공지사항', '소개자료 요청']], ['약관·정책', ['이용약관', '파트너 이용약관', '<b>개인정보처리방침</b>']]]
  const foot = `<footer><div class="wrap">
    <div class="fbk"><p class="fh">바로빌 API 라인업</p><div class="f4">${C.products.map(([g, its]) => `<div><b>${g}</b>${its.map(x => `<span>${x}</span>`).join('')}</div>`).join('')}<div></div></div></div>
    <div class="fbk"><p class="fh">사이트맵</p><div class="f4">${site.map(([g, its]) => `<div><b>${g}</b>${its.map(x => `<span>${x}</span>`).join('')}</div>`).join('')}</div></div>
    <div class="fbk fco"><div>${logo(t.ink, 20)}<p>바로빌은 ERP·솔루션·쇼핑몰 등 사내 시스템에 전자세금계산서·현금영수증·홈택스 수집·계좌·카드 조회를 연결하는 비즈니스 데이터 API 서비스입니다.</p><small>국세청 지정 시스템사업자(41000022) · 전자세금계산서 표준인증(v3.0) · 2009년부터 API 제공</small><div class="pills"><span>바로빌 블로그</span><span>유튜브</span></div></div>
      <div class="cc"><small>고객센터</small><b>1544-9256</b><span>이메일 barobill@knetbiz.com</span><span>운영시간 평일 09:00~18:00(점심 12:00~13:00) / 주말·공휴일 제외</span></div></div>
    <div class="fbk biz"><p>(주)케이넷 · 대표 이천호 · 사업자등록번호 416-81-38772 · 통신판매업신고 제2010-75호</p><p>광주광역시 북구 첨단과기로208번길 43-22, B1901~1903 (오룡동, 와이어스파크(지식산업센터))</p><small>© 2026 BAROBILL (KNET Co., Ltd.) All rights reserved.</small></div></div></footer>`

  return `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=1440"><title>Main v7.2 ${t.name}</title><style>${css(t, A)}</style></head><body class="k${k}">${gnb}${hero}${why}${s21}${s22}${s23}${s24}${s03}${s04}${s05}${s06}${foot}</body></html>`
}

function css(t, A) {
  return `
@font-face{font-family:Pretendard;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0}html,body{width:1440px}
:root{--ink:${t.ink};--sub:${t.sub};--mute:${t.mute};--surf:${t.surf};--line:${t.line};--pri:${t.pri};--link:${t.link};--dark:${t.dark};--dark2:${t.dark2};--acc:${t.acc}}
body{font-family:Pretendard,sans-serif;color:var(--ink);background:#fff;word-break:keep-all;letter-spacing:-.01em;-webkit-font-smoothing:antialiased}
.wrap{width:1216px;margin:0 auto;position:relative}.c{text-align:center}.mt16{margin-top:16px}.mt32{margin-top:32px}.mt48{margin-top:48px}
.eb{font-size:14px;line-height:24px;font-weight:600;color:${A ? 'var(--link)' : 'var(--pri)'}}
h1{font-size:48px;line-height:62px;font-weight:700;letter-spacing:-.025em;margin-top:16px}
h2{font-size:32px;line-height:42px;font-weight:700;letter-spacing:-.02em;margin-top:12px}
.ld{font-size:18px;line-height:28px;color:var(--sub)}.ld.sub{margin-top:16px}
.btns{display:flex;gap:12px;align-items:center;margin-top:40px}.btns.c{justify-content:center}
.btn{display:inline-flex;align-items:center;justify-content:center;height:48px;padding:0 24px;border-radius:10px;font-size:16px;font-weight:600;white-space:nowrap}
.btn.sm{height:36px;padding:0 14px;font-size:14px;border-radius:8px}.w176{width:176px}.w128{width:128px}
.btn.pri{background:var(--pri);color:#fff}.btn.wh{background:#fff;color:${A ? '#081633' : 'var(--pri)'}}.btn.ghost{color:#fff;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.4)}
.lnk{display:inline-flex;align-items:center;gap:6px;margin-top:24px;font-size:16px;font-weight:700;color:var(--link)}
.sec{padding:120px 0;position:relative;overflow:hidden}
.hd.split{display:grid;grid-template-columns:592px 488px;justify-content:space-between;align-items:end}
.g75{display:grid;grid-template-columns:696px 488px;justify-content:space-between;align-items:center}
/* GNB */
.gnb{height:64px;background:var(--dark);color:#fff;border-bottom:1px solid rgba(255,255,255,.07)}
.gi{height:64px;padding:0 32px;display:flex;align-items:center;gap:40px}.gi nav{display:flex;gap:32px;flex:1;font-size:15px;font-weight:600}.gi nav span{display:flex;align-items:center;gap:4px}.gr{display:flex;align-items:center;gap:16px;font-size:14px;font-weight:600}
/* HERO */
.hero{position:relative;overflow:hidden;background:var(--dark);color:#fff}.hero .eb{color:${A ? '#a9bdd9' : '#8fe9f2'}}.hero .ld{color:rgba(230,238,250,.72);margin-top:24px}
.hz{position:absolute;inset:0;overflow:hidden}.hz .g1{position:absolute;left:50%;top:${A ? 380 : -120}px;width:1300px;height:${A ? 420 : 760}px;margin-left:${A ? -650 : -100}px;background:radial-gradient(ellipse at 50% ${A ? 75 : 50}%,${t.glow1},transparent 65%)}
.ha{height:640px}.ha .hc{text-align:center;padding-top:132px;position:relative}
.hz .arc{position:absolute;left:50%;top:520px;width:2600px;height:2600px;margin-left:-1300px;border-radius:50%;background:var(--dark);box-shadow:0 -2px 0 ${t.glow2},0 -18px 60px rgba(127,156,196,.7),0 -60px 150px rgba(91,123,166,.5)}
.hb{height:576px}.h66{display:grid;grid-template-columns:592px 592px;justify-content:space-between;align-items:center;height:576px;position:relative}
.dg{position:relative;width:592px;height:440px}.dg>svg{position:absolute;inset:0;width:100%;height:100%}
.ds{position:absolute;left:0;top:160px;width:140px;padding:16px;border-radius:16px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);display:flex;flex-direction:column;gap:8px}.ds small{font-size:12px;color:rgba(255,255,255,.55)}.ds b{font-size:14px;padding:8px 10px;border-radius:8px;background:rgba(255,255,255,.07)}
.dh{position:absolute;left:226px;top:140px;width:140px;height:160px;border-radius:32px;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;box-shadow:0 0 0 8px rgba(31,94,255,.18),0 0 80px rgba(18,200,212,.45)}.dh span{font-size:14px;font-weight:700;color:var(--pri)}
.dd{position:absolute;right:0;width:116px;height:44px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(143,233,242,.35);display:flex;align-items:center;gap:10px;padding:0 18px;font-size:14px;font-weight:600}.dd i{width:8px;height:8px;border-radius:50%;background:var(--acc);box-shadow:0 0 0 4px rgba(18,200,212,.2)}
.band{height:96px;background:#fff;border-bottom:1px solid var(--line);overflow:hidden;display:flex;align-items:center}
.mq{display:flex;gap:88px;padding-left:48px;font-size:19px;font-weight:800;color:#8e9bb0;white-space:nowrap;mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
.band.b2{height:auto;padding:32px 0}.lg2{display:grid;grid-template-columns:repeat(6,144px);justify-content:center;gap:16px 40px}.lg2 span{height:40px;display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:800;color:#a3aec0}
/* 02 WHY */
.wg{display:grid;grid-template-columns:repeat(3,384px);gap:32px;margin-top:64px}
.wl{display:flex;align-items:center;justify-content:center;gap:8px;height:32px;color:${A ? 'var(--link)' : 'var(--pri)'}}.wl b{font-size:22px;line-height:32px;color:var(--ink)}
.mc{height:320px;margin-top:24px;padding:32px;border-radius:20px;display:flex;flex-direction:column;text-align:center;position:relative;overflow:hidden}
.m0{background:${A ? 'linear-gradient(150deg,#13306b,#081633)' : 'linear-gradient(150deg,#2a6bff,#0a3cd6)'};color:#fff}
.m1{background:${A ? 'linear-gradient(150deg,#e3e9f2,#c9d4e4)' : 'linear-gradient(150deg,#d4e5ff,#cdf5f8)'}}.m2{background:${A ? 'linear-gradient(150deg,#f3f5f8,#e4e9f0)' : 'linear-gradient(150deg,#eef4ff,#e8fbfc)'}}
.mt{font-size:14px;line-height:20px;font-weight:600;color:var(--sub)}.mv{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center}.mf{padding-top:16px;border-top:1px solid rgba(255,255,255,.2);font-size:13px;color:rgba(255,255,255,.65)}
.ring{position:relative;width:132px;height:132px}.ring svg{width:132px;height:132px}.rb{stroke:rgba(255,255,255,.18)}.rf{stroke:${A ? '#a9bdd9' : '#7ff3f8'}}.ring b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:800}.mvt{margin-top:16px;font-size:15px;font-weight:600}
.snip{width:100%;display:grid;grid-template-columns:1.1fr 1fr;gap:14px;align-items:center}.code{background:#fff;border-radius:12px;padding:16px;text-align:left;font:12px/18px monospace;color:var(--ink);box-shadow:0 18px 32px -18px rgba(10,30,70,.35)}.code .m{color:${A ? '#2b4f8c' : '#0b8b96'};font-weight:700}.code i{display:block;height:6px;border-radius:3px;background:var(--surf);margin-top:10px}
.nodes{display:flex;flex-direction:column;gap:6px;align-items:flex-start}.nodes span{font-size:12px;font-weight:700;padding:6px 10px;border-radius:999px;background:#fff;color:var(--ink);box-shadow:0 8px 16px -10px rgba(10,30,70,.3)}.nodes .sm{font-size:11px;padding:4px 8px;opacity:.75}
.cmp{width:100%;background:#fff;border-radius:14px;padding:20px;text-align:left;box-shadow:0 18px 32px -20px rgba(10,30,70,.3)}.r{display:grid;grid-template-columns:48px 1fr;align-items:center;margin-top:12px;font-size:13px;color:var(--sub)}.r:first-child{margin-top:0}.r i{height:18px;border-radius:0 6px 6px 0;background:${A ? '#d3dae5' : '#d3e2fb'}}.r.me i{background:${A ? 'var(--pri)' : 'linear-gradient(90deg,#1f5eff,#12c8d4)'}}.r.me span{font-weight:700;color:var(--ink)}
.z0{display:flex;gap:4px;padding-left:48px;margin-top:6px}.z0 em{font-style:normal;font-size:10.5px;font-weight:700;color:var(--link);border:1px solid var(--line);padding:2px 5px;border-radius:4px}
.wd{margin-top:24px;min-height:72px;font-size:16px;line-height:24px;color:var(--sub);text-align:center}
/* DARK 02-1 */
.dark{background:var(--dark);color:#fff}.dark .eb{color:${A ? '#a9bdd9' : '#8fe9f2'}}.dark .ld{color:rgba(230,238,250,.7)}
.pnl{height:712px;border-radius:12px;background:${A ? 'linear-gradient(160deg,#122a58,#0b1d40)' : '#0d2a8a'};border:1px solid rgba(255,255,255,.08);display:flex;flex-direction:column;align-items:center;justify-content:center}
.pt{width:360px;height:96px;border-radius:12px;background:#fff;color:var(--ink);display:flex;align-items:center;gap:14px;padding:0 28px;font-size:18px;box-shadow:0 24px 40px -18px rgba(0,0,0,.45)}.pt svg{color:var(--link)}
.pl{width:520px;height:64px}.pl path{stroke:rgba(169,189,217,.45)}.pb{display:grid;grid-template-columns:repeat(3,200px);gap:24px;margin-left:-60px;margin-right:-60px}.pb>div{height:120px;border-radius:12px;background:#fff;color:var(--ink);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;font-size:15px}.pb svg{color:var(--link)}
.acc{margin-top:32px;border-top:1px solid var(--line)}.ai{border-bottom:1px solid var(--line);padding:20px 0}.ah{display:flex;justify-content:space-between;align-items:center;gap:16px}.ah b{font-size:18px;line-height:28px;font-weight:700}
.ai:not(.on) .ah{color:var(--mute)}.ai.on svg{transform:rotate(180deg)}.ai p{margin-top:8px;font-size:16px;line-height:24px;color:var(--sub)}
.acc.dk{border-color:rgba(255,255,255,.16)}.acc.dk .ai{border-color:rgba(255,255,255,.16)}.acc.dk .ai:not(.on) .ah{color:rgba(255,255,255,.5)}.acc.dk .ai p{color:rgba(230,238,250,.7)}
.nums{display:grid;grid-template-columns:repeat(2,1fr);margin-top:64px;padding-top:32px;border-top:1px solid rgba(255,255,255,.14)}.nums>div+div{padding-left:40px;border-left:1px solid rgba(255,255,255,.14)}
.nums b{display:block;font-size:56px;line-height:64px;font-weight:800;letter-spacing:-.03em;background:linear-gradient(90deg,#fff,#8fe9f2);-webkit-background-clip:text;color:transparent}.nums span{display:block;margin-top:10px;font-size:16px;font-weight:600}.nums small{display:block;margin-top:6px;font-size:12px;color:rgba(230,238,250,.5)}
.ev4{display:grid;grid-template-columns:repeat(4,280px);gap:32px;margin-top:48px}.ev4>div{padding-top:24px;border-top:1px solid rgba(255,255,255,.2)}.ei{color:var(--acc)}.ev4 b{display:block;margin-top:16px;font-size:18px}.ev4 p{margin-top:8px;font-size:15px;line-height:24px;color:rgba(230,238,250,.65);min-height:72px}.ev4 em{display:inline-block;margin-top:16px;font-style:normal;font-size:12px;font-weight:700;padding:4px 8px;border-radius:6px;border:1px solid rgba(143,233,242,.35);color:#cff7fa}
/* 02-2 / 02-3 images */
.img{height:712px;border-radius:24px;position:relative;overflow:hidden;background:${A ? 'radial-gradient(at 20% 15%,#cdd8ea 0,transparent 50%),radial-gradient(at 85% 80%,#a3b6d1 0,transparent 55%),linear-gradient(160deg,#e9eef5,#d5deeb)' : 'radial-gradient(at 15% 20%,#a6d3ff 0,transparent 50%),radial-gradient(at 85% 75%,#86ecf2 0,transparent 55%),linear-gradient(150deg,#dbe9ff,#d6f7fa)'}}
.doc{position:absolute;left:48px;top:60px;width:540px;height:400px;background:#fff;border-radius:14px;box-shadow:0 30px 60px -30px rgba(10,30,70,.4);overflow:hidden}
.db{display:flex;justify-content:space-between;align-items:center;padding:14px 20px;border-bottom:1px solid var(--line)}.aib{display:flex;gap:4px;align-items:center;font-size:11px;font-weight:700;color:#fff;background:${A ? '#081633' : 'var(--pri)'};padding:6px 10px;border-radius:999px}
.dbd{display:grid;grid-template-columns:140px 1fr;gap:20px;padding:22px}.dn i{display:block;height:8px;border-radius:4px;background:var(--surf);margin-bottom:16px}.dn i.on{background:${A ? '#c9d5e6' : '#cfe0ff'}}.dm b{font-size:16px}.dm>i{display:block;height:8px;border-radius:4px;background:var(--surf);margin-top:16px}.dc{margin-top:22px;background:#081633;border-radius:10px;padding:18px}.dc i{display:block;height:6px;border-radius:3px;background:rgba(255,255,255,.12);margin:9px 0}
.term{position:absolute;right:40px;top:330px;width:400px;background:#061226;border-radius:14px;padding:18px 22px;font:12.5px/22px monospace;color:#c9d6ee;box-shadow:0 40px 70px -30px rgba(6,18,38,.7)}.tb{display:flex;gap:6px;margin-bottom:12px}.tb i{width:8px;height:8px;border-radius:50%;background:#26334d}.pr{color:${A ? '#a9bdd9' : '#7ff3f8'}}.mu{color:#6f7f9d}.ok{color:#34d399}
.qn{position:absolute;left:48px;bottom:48px;width:300px;background:#fff;border-radius:14px;padding:20px;box-shadow:0 20px 40px -20px rgba(10,30,70,.35)}.qn>p{font-size:16px;line-height:24px;font-weight:700}.qn>span{display:flex;gap:10px;align-items:center;margin-top:12px;font-size:12px;color:var(--mute)}.qn i{width:28px;height:28px;border-radius:50%;background:var(--surf);display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:700;color:var(--sub)}.qn b{display:block;color:var(--ink)}
.note{display:flex;gap:6px;align-items:center;margin-top:24px;font-size:14px;color:var(--sub)}
.img.cost{display:flex;align-items:flex-end;padding:48px}
.sv{width:440px;background:#fff;border-radius:16px;padding:28px;box-shadow:0 24px 48px -24px rgba(10,30,70,.35)}.sv>b{font-size:17px}.svr{display:grid;grid-template-columns:110px 1fr;align-items:center;margin-top:16px;font-size:14px;color:var(--sub)}.svr em{font-style:normal;font-weight:800;margin-right:8px}.svr.top{font-weight:800;color:var(--ink)}
.svr i{height:10px;border-radius:5px;background:var(--surf)}.svr s{display:block;height:10px;border-radius:5px;background:${A ? '#c0cad9' : '#c2d6fa'}}.svr.top s{background:${A ? 'var(--pri)' : 'linear-gradient(90deg,#1f5eff,#12c8d4)'}}.sv small{display:block;margin-top:16px;font-size:12px;color:var(--mute)}
/* B판 점선 칸 */
.dash3{display:grid;grid-template-columns:repeat(3,384px);gap:32px;margin-top:64px}.dash2{display:grid;grid-template-columns:repeat(2,592px);gap:32px;margin-top:64px}
.dc3{border-radius:20px;padding:28px;background:var(--surf);border:1.5px dashed ${A ? '#c8d2e0' : '#a9cbf5'}}.dc3>b{display:block;margin-top:20px;font-size:18px}.dc3>p{margin-top:8px;font-size:15px;line-height:24px;color:var(--sub)}
.gx{height:184px;border-radius:14px;background:#fff;display:flex;align-items:center;justify-content:center;padding:18px}
.files{gap:10px}.files span{width:84px;height:100px;border-radius:10px;border:1px solid var(--line);display:flex;align-items:center;justify-content:center;font:700 12px monospace;color:var(--sub)}.files .hi{border-color:#7fd8e6;color:#0b8b96;transform:translateY(-8px);box-shadow:0 14px 24px -14px rgba(18,200,212,.6)}
.agent{flex-direction:column;align-items:stretch;gap:8px;background:#061226}.ag{font:12px/18px monospace;color:#c9d6ee}.ag.mu{color:#6f7f9d}.ag.ok{color:#34d399}
.langs{flex-wrap:wrap;gap:6px;align-content:center}.langs span{font-size:12px;font-weight:700;padding:5px 10px;border-radius:999px;background:var(--surf);color:var(--ink)}.langs .more{border:1px dashed #a9cbf5;background:#fff;color:var(--mute)}
.sline{display:flex;justify-content:space-between;align-items:center;margin-top:32px;padding-top:24px;border-top:1px solid var(--line)}.sline .note,.sline .lnk{margin-top:0}
.zc .zero{display:block;font-size:72px;line-height:80px;font-weight:800;letter-spacing:-.04em;background:linear-gradient(90deg,#1f5eff,#12a8d4);-webkit-background-clip:text;color:transparent}.zl{display:flex;flex-wrap:wrap;gap:6px;margin-top:16px}.zl span{font-size:13px;font-weight:700;padding:6px 12px;border-radius:999px;background:#fff}
.dash2 .dc3 .sv{width:100%;box-shadow:none}
/* 02-4 */
.s24{background:${A ? '#eef2f7' : '#eef6ff'}}.s24 .hd.split{align-items:end}
.stp{list-style:none;display:grid;grid-template-columns:repeat(3,1fr);margin-top:80px}.stp li{text-align:center;padding:0 24px;position:relative}
.stp li+li::before{content:'';position:absolute;top:28px;left:calc(-50% + 28px);width:calc(100% - 56px);height:2px;background:${A ? '#c3cddb' : 'linear-gradient(90deg,#9cc0ff,#86e3ec)'}}
.sc{width:56px;height:56px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:${A ? 'var(--pri)' : 'linear-gradient(135deg,#1f5eff,#12c8d4)'};color:#fff;position:relative;z-index:1}
.stp b{display:block;margin-top:20px;font-size:18px;line-height:28px}.stp p{margin-top:8px;font-size:15px;line-height:24px;color:var(--sub)}.s24 .btns{margin-top:64px}
/* 03 */
.s03 h3{font-size:22px;line-height:32px;margin:48px 0 20px}.sg3{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.pc{min-height:236px;padding:28px;border-radius:16px;background:#fff;border:1px solid var(--line);display:flex;flex-direction:column;box-shadow:0 1px 2px rgba(10,30,70,.04)}.pci{width:40px;height:40px;border-radius:10px;background:${A ? '#e8edf5' : '#e3f6fa'};color:${A ? 'var(--link)' : '#0b8b96'};display:flex;align-items:center;justify-content:center;margin-bottom:18px}
.pc>b{font-size:18px;line-height:28px}.pc>p{margin-top:8px;font-size:15px;line-height:24px;color:var(--sub)}.chp{display:flex;gap:6px;margin-top:14px}.chp span{font-size:12px;font-weight:600;padding:3px 9px;border-radius:999px;background:var(--surf);color:var(--sub)}
.pl2{display:inline-flex;align-items:center;gap:4px;margin-top:auto;padding-top:20px;font-size:14px;font-weight:700;color:var(--link)}
/* 04 */
.cg{display:grid;grid-template-columns:696px 488px;justify-content:space-between;margin-top:64px}
.feat{height:448px;border-radius:20px;position:relative;overflow:hidden;background:linear-gradient(140deg,#1b2b4f,#081633);display:flex;align-items:flex-end;color:#fff}
.ft{width:100%;padding:40px;background:linear-gradient(transparent,rgba(5,12,30,.88) 45%)}.ft p{font-size:22px;line-height:32px;font-weight:700}.ft>span{display:block;margin-top:16px;font-size:14px;opacity:.9}.ft small{display:flex;gap:8px;align-items:center;margin-top:12px;font-size:12px;opacity:.75}.ft em{font-style:normal;font-weight:700;border:1px solid rgba(255,255,255,.35);padding:2px 8px;border-radius:999px}
.sm2{display:grid;gap:32px}.sm2>div{height:208px;padding:32px;border-radius:20px;background:var(--surf);display:flex;flex-direction:column}.sm2 p{font-size:16px;line-height:24px;font-weight:600}.sf{margin-top:auto}.sf span{font-size:14px;color:var(--sub)}.sf b{color:var(--ink)}.sf small{display:block;margin-top:4px;font-size:12px;color:var(--mute)}
.bq{margin:64px auto 0;width:800px;text-align:center}.rl{display:inline-flex;width:48px;height:48px;border-radius:50%;align-items:center;justify-content:center;background:var(--surf);font-weight:900;color:var(--ink)}
.bq blockquote{margin-top:24px;font-size:22px;line-height:32px;font-weight:700}.bq figcaption{margin-top:24px;font-size:15px;color:var(--sub)}.bq figcaption b{color:var(--ink)}.bq small{display:block;margin-top:6px;font-size:13px;color:var(--mute)}
.tabs{display:grid;grid-template-columns:repeat(4,1fr);margin-top:48px;border-top:1px solid var(--line)}.tabs span{height:96px;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:800;color:#b3bccb;border-top:2px solid transparent;margin-top:-1px}.tabs .on{color:var(--ink);border-color:var(--pri)}
/* 05 */
.fq{margin-top:40px;border-top:1px solid var(--ink)}.fq>div{border-bottom:1px solid var(--line);padding:20px 0}.fq .ah b{font-size:17px}.fq>div:not(.on) .ah{color:var(--ink)}.fq>div.on svg{transform:rotate(180deg)}.fq p{margin-top:10px;font-size:15px;line-height:25px;color:var(--sub);padding-right:48px}
/* 06 */
.cta{position:relative;overflow:hidden;padding:120px 0;background:var(--dark);color:#fff}.cta h2{font-size:40px;line-height:52px;margin:0}.cta .btns{margin-top:40px}.eq .btn{width:200px}.cs{margin-top:28px;font-size:14px;color:rgba(255,255,255,.65)}.cs u{color:#fff;font-weight:700}.cta .wrap{position:relative}
.carc{position:absolute;left:50%;bottom:-2420px;width:2600px;height:2600px;margin-left:-1300px;border-radius:50%;box-shadow:0 -2px 0 ${t.glow2},0 -20px 60px rgba(127,156,196,.6)}.pat{position:absolute;inset:0;width:100%;height:100%}
/* FOOTER */
footer{background:#f7f8fa;padding:64px 0;color:var(--sub)}.fbk{padding:40px 0;border-top:1px solid var(--line)}.fbk:first-child{border-top:0;padding-top:0}
.fh{font-size:18px;line-height:28px;font-weight:700;color:var(--ink)}.f4{display:grid;grid-template-columns:repeat(4,280px);gap:32px;margin-top:24px}.f4 b{display:block;font-size:14px;line-height:20px;color:var(--ink);margin-bottom:8px}.f4 span{display:block;font-size:14px;line-height:32px;white-space:nowrap}
.fco{display:grid;grid-template-columns:696px 488px;justify-content:space-between}.fco p{margin-top:16px;font-size:16px;line-height:24px;color:var(--ink)}.fco small{display:block;margin-top:10px;font-size:14px;color:var(--mute)}.pills{display:flex;gap:8px;margin-top:20px}.pills span{font-size:13px;font-weight:600;padding:6px 14px;border-radius:999px;border:1px solid var(--line);background:#fff}
.cc{background:#fff;border-radius:16px;padding:28px;border:1px solid var(--line)}.cc small{font-size:13px;font-weight:700;color:var(--mute)}.cc b{display:block;font-size:32px;line-height:40px;font-weight:800;color:var(--ink);margin:4px 0 12px}.cc span{display:block;font-size:14px;line-height:22px}
.biz p{font-size:14px;line-height:22px;color:var(--mute)}.biz small{display:block;margin-top:12px;font-size:12px;color:var(--mute)}
${v7(t, A)}
`
}

/* v7 오버라이드 — 벤치마크 기준(docs/design/MAIN_BENCHMARK.md) */
function v7(t, A) {
  const accent = A ? '#2a5bd7' : '#2a5bd7'
  return `
body{letter-spacing:-.015em}
/* 타입 스케일: H1 56/72 · H2 40/54 · Lead 18/30 · Body 16/26 · Eyebrow 15/22 */
h1{font-size:56px;line-height:72px;letter-spacing:-.035em;font-weight:700}
h2{font-size:40px;line-height:54px;letter-spacing:-.03em;margin-top:14px}
.eb{font-size:15px;line-height:22px;font-weight:700;letter-spacing:-.005em;color:${accent}}
.ld{font-size:18px;line-height:30px;letter-spacing:-.01em}.ld.sub{margin-top:20px}
.sec{padding:128px 0}
.hd.split{grid-template-columns:640px 456px}
/* 버튼: 높이 52 · 라운드 12 · 포커스 링 */
.btn{height:52px;padding:0 26px;border-radius:12px;font-size:16px;font-weight:700;letter-spacing:-.01em}
.btn.sm{height:38px;padding:0 16px;border-radius:10px;font-size:14px}
.btn.pri{background:${A ? 'var(--pri)' : accent}}
.btn.ghost{box-shadow:inset 0 0 0 1px rgba(255,255,255,.36);background:rgba(255,255,255,.04)}
.lnk{font-size:16px;font-weight:700;color:${accent}}
/* GNB */
.gnb{height:68px;background:rgba(8,22,51,.96)}.gi{height:68px}.gi nav{font-size:15px;gap:36px;color:rgba(255,255,255,.88)}
/* HERO */
.ha{height:680px}.ha .hc{padding-top:128px}.hero .ld{margin-top:28px;font-size:19px;line-height:32px}.hero .btns{margin-top:44px}
.hero .eb{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:999px;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12);font-size:14px;color:${A ? '#c3d2ea' : '#a6eef5'}}
.hz .arc{top:560px}
.band{height:104px}.mq{font-size:20px;color:#7d8aa1;gap:96px}
.hb .h66 h1{font-size:52px;line-height:68px}
/* 02 WHY */
.wg{gap:24px;grid-template-columns:repeat(3,389px);margin-top:72px}
.wl{justify-content:flex-start;gap:10px}.wl b{font-size:22px}
.mc{height:300px;border-radius:24px;margin-top:20px}
.m1{background:${A ? '#eef2f8' : '#e9f1ff'}}.m2{background:${A ? '#f4f6f9' : '#eef6fb'}}
.wd{text-align:left;margin-top:20px;font-size:16px;line-height:26px}
.code,.nodes span,.cmp{box-shadow:0 0 0 1px rgba(14,21,37,.06),0 12px 28px -14px rgba(14,21,37,.22)}
/* 02-1 */
.pnl{height:640px;border-radius:24px;background:${A ? 'radial-gradient(120% 80% at 50% 0%,#17346d 0%,#0c1f45 60%)' : 'radial-gradient(120% 80% at 50% 0%,#1c47b8 0%,#0d2a8a 60%)'};border:1px solid rgba(255,255,255,.08);position:relative}
.pnl::before{content:'';position:absolute;inset:0;border-radius:24px;background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);background-size:32px 32px;mask-image:radial-gradient(70% 60% at 50% 50%,#000,transparent)}
.pt{width:380px;height:104px;border-radius:16px;font-size:19px;position:relative;z-index:1}.pt b{font-weight:700}
.pb{position:relative;z-index:1;grid-template-columns:repeat(3,192px);gap:20px;margin:0}.pb>div{height:132px;border-radius:16px;font-weight:600}
.pl{position:relative;z-index:1;width:616px}
.acc{margin-top:36px}.ai{padding:22px 0}.ah b{font-size:18px}
/* 02-2 / 02-3 이미지 패널 */
.img{height:640px;border-radius:24px}
.doc{border-radius:16px;box-shadow:0 0 0 1px rgba(14,21,37,.06),0 30px 60px -30px rgba(14,21,37,.35)}
.term{top:300px;border-radius:16px}
.qn{border-radius:16px;box-shadow:0 0 0 1px rgba(14,21,37,.06),0 20px 40px -20px rgba(14,21,37,.3)}
.img.cost{flex-direction:column;align-items:flex-start;justify-content:space-between;padding:48px}
.bill{align-self:flex-end;width:400px;background:#fff;border-radius:16px;padding:28px;box-shadow:0 0 0 1px rgba(14,21,37,.06),0 24px 48px -24px rgba(14,21,37,.3)}
.bh{display:flex;justify-content:space-between;align-items:center;padding-bottom:16px;border-bottom:1px solid var(--line);font-size:16px;font-weight:700}.bh em{font-style:normal;font-size:12px;font-weight:600;color:var(--mute);padding:3px 8px;border-radius:6px;background:var(--surf)}
.br{display:flex;justify-content:space-between;align-items:center;padding:14px 0;font-size:15px;color:var(--sub);border-bottom:1px dashed var(--line)}.br b{font-size:17px;color:${accent}}
.br.tot{border-bottom:0;padding-bottom:0;margin-top:4px;color:var(--ink);font-weight:700}.br.tot b{color:var(--ink);font-size:15px}
.sv{border-radius:16px;box-shadow:0 0 0 1px rgba(14,21,37,.06),0 24px 48px -24px rgba(14,21,37,.3)}
/* 02-4 */
.s24{background:var(--surf)}.stp{margin-top:72px}.sc{width:60px;height:60px;box-shadow:0 0 0 8px ${A ? 'rgba(15,35,80,.06)' : 'rgba(42,91,215,.1)'}}
/* 03 */
.s03 h3{font-size:20px;line-height:30px;margin:56px 0 20px;color:var(--sub)}
.pc{border-radius:20px;padding:32px;min-height:248px;box-shadow:none;transition:none}.pc>b{font-size:19px}
.chp span{background:var(--surf);color:var(--sub)}
/* 04 */
.feat{border-radius:24px;background:${A ? 'radial-gradient(90% 80% at 80% 10%,#29467f 0%,transparent 60%),linear-gradient(150deg,#14284f,#091633)' : 'radial-gradient(90% 80% at 80% 10%,#3a6df0 0%,transparent 60%),linear-gradient(150deg,#163aa6,#0a1f66)'}}
.ft{background:none;padding:44px}.ft p{font-size:24px;line-height:36px;letter-spacing:-.02em}
.sm2>div{border-radius:24px;height:208px}
/* 05 */
.fq .ah b{font-size:18px}.fq>div{padding:24px 0}
/* 06 */
.cta{padding:136px 0}.cta h2{font-size:44px;line-height:58px}
/* footer */
footer{background:#f6f7f9}
/* R2: WHY 카드 톤 통일(소프트 서피스) · 시각물 확대 · 섹션 간격 정리 */
.m0{background:${A ? '#eef2f8' : '#e9f1ff'};color:var(--ink)}.m0 .rb{stroke:${A ? '#dbe3ee' : '#d5e3fb'}}.m0 .rf{stroke:${accent}}.m0 .mf{border-top-color:var(--line);color:var(--mute)}.m0 .ring b{color:var(--ink)}
.m0 .mvt{color:var(--sub)}
.ring,.ring svg{width:148px;height:148px}.ring b{font-size:34px;letter-spacing:-.03em}
.snip{transform:scale(1.12)}.cmp{padding:24px}.r{grid-template-columns:56px 1fr;margin-top:14px;font-size:14px}.r i{height:22px}.z0{padding-left:56px;margin-top:8px}.z0 em{font-size:11px}
.s05{padding-top:96px}.s04{padding-bottom:112px}
.mq{color:#73809a}
.s23{padding-top:96px}.code .m,.files .hi{color:${A ? '#2a5bd7' : '#08707a'}}.mf{color:var(--mute)}.lg2 span{color:#7d8aa1}
/* R3: 레퍼런스(포트원·네이버웍스·카카오뱅크) 대비 — 스켈레톤 막대 → 실제 UI 문구·문법 색 토큰, 아이콘 타일, 파스텔 그라데이션 면 */
.cl{display:flex;gap:6px;margin-top:9px}.cl i{display:block;height:7px;border-radius:4px}
.k1{background:#c792ea}.k2{background:#82aaff}.k3{background:#c3e88d}.k4{background:transparent}.k5{background:#f78c6c}
.cl.lt .k1{background:#b07bd6}.cl.lt .k2{background:#5b8def}.cl.lt .k3{background:#7cbf5b}.cl.lt .k5{background:#e6875f}
.dn span{display:block;font-size:12.5px;line-height:18px;padding:7px 10px;border-radius:8px;color:var(--sub);margin-bottom:2px}.dn span.on{background:${A ? '#edf2fc' : '#e8f0ff'};color:${accent};font-weight:700}
.dm small{display:block;font-size:11px;color:var(--mute);margin-bottom:6px}.dm b{font-size:18px;letter-spacing:-.02em}.dm p{margin-top:8px;font-size:12.5px;line-height:19px;color:var(--sub)}
.dc{margin-top:18px;background:#0b1630;border-radius:10px;padding:14px 16px 16px}.dct{display:block;font-size:10.5px;font-weight:700;color:#7d8bb0;margin-bottom:4px}
.code{padding:14px 16px}.cth{display:flex;gap:5px;margin-bottom:10px}.cth i{width:7px;height:7px;border-radius:50%;background:var(--line)}.cpr{display:block;font:600 11.5px/16px Pretendard,sans-serif;color:var(--ink);padding:8px 10px;border-radius:8px;background:var(--surf);margin-bottom:6px}
.pci{width:44px;height:44px;border-radius:12px}
.sg3:first-of-type .pci{background:#e8f0ff;color:#2a5bd7}
.sg3:last-of-type .pci{background:#e9f7f1;color:#16855a}
.pc{background:#fff}
.m1{background:linear-gradient(160deg,${A ? '#eef3fb,#e3ebf8' : '#e9f2ff,#dff3fb'})}.m2{background:linear-gradient(160deg,${A ? '#f5f7fa,#eaeef4' : '#f1f6ff,#e9f6fb'})}.m0{background:linear-gradient(160deg,${A ? '#eef3fb,#e3ebf8' : '#e9f2ff,#dcebff'})}
.cmp{background:transparent;box-shadow:none;padding:4px 0}.cmp .r i{height:26px;border-radius:0 8px 8px 0}.r{grid-template-columns:60px 1fr}.z0{padding-left:60px}.z0 em{background:#fff;border-color:transparent;box-shadow:0 0 0 1px rgba(42,91,215,.18)}
.feat{align-items:flex-end}.qg{position:absolute;left:40px;top:8px;font-size:160px;line-height:160px;font-weight:800;color:rgba(255,255,255,.12)}.wm{position:absolute;right:40px;top:40px;font-size:15px;font-weight:800;letter-spacing:.08em;color:rgba(255,255,255,.75);padding:10px 14px;border-radius:10px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.2)}
.pb>div svg,.pt svg{width:28px;height:28px;padding:6px;border-radius:10px;background:${A ? '#edf2fc' : '#e8f0ff'};color:${accent};box-sizing:content-box}
.hz .g1{background:radial-gradient(ellipse at 50% 75%,${A ? 'rgba(64,110,210,.55)' : t.glow1},transparent 65%)}
/* R4: 02-1 A판 패널을 명세대로 '연한 면 + 흰 카드 + 회색조 선'으로 — 다크 블록 3연속의 무게 완화, 대비로 시선 집중 */
${A ? `.pnl{background:linear-gradient(165deg,#f4f7fc,#e6ecf6);border:0}.pnl::before{background-image:linear-gradient(rgba(15,35,80,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(15,35,80,.05) 1px,transparent 1px)}
.pl path{stroke:#b9c4d6}.pt,.pb>div{box-shadow:0 0 0 1px rgba(14,21,37,.06),0 16px 32px -18px rgba(14,21,37,.25)}` : ''}
/* 접근성: 포커스 링(문서 전역 규칙과 동일) */
a:focus-visible,button:focus-visible,.btn:focus-visible{outline:2px solid ${accent};outline-offset:3px}
`
}

mkdirSync(resolve(here, 'out'), { recursive: true })
for (const k of ['A', 'B']) {
  const html = page(k)
  writeFileSync(resolve(here, `out/main-v7-${k}.html`), html)
  console.log(`out/main-v7-${k}.html`, (html.length / 1024).toFixed(0) + 'KB')
}
