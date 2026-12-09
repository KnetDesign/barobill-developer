#!/usr/bin/env node
/**
 * 메인 시안 v3 — 사용자 방향 취합본
 *  공통: 큰 타이포 · 넓은 여백 · 섹션당 메시지 하나 · 테두리 최소화 · 로고 심볼(캡슐 3개) 모티프
 *  A 견고함: 딥네이비 + 스틸블루·그레이 / 기술의 견고함 → 믿고 맡길 수 있다
 *  B 혁신성: 선명한 블루 + 청록·아쿠아 / 기술의 활용 가능성 → 쉽고 빠르게 연결
 * 사용: node design-explorations/build-v3.mjs → out/main-v3-{A,B}.html
 */
import { writeFileSync, mkdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { C, ic, logo, symbol, font, sym } from './lib.mjs'
const here = dirname(fileURLToPath(import.meta.url))

const TH = {
  A: { name: 'A · 견고함', ink: '#0b1530', sub: '#46526b', mute: '#6b7690', surf: '#f4f6f9', line: '#e2e7ee', pri: '#12254f', link: '#2b4f8c', dark: '#0a1733', dark2: '#11234a', acc: '#7f9cc4', accSoft: '#e9eef5' },
  B: { name: 'B · 혁신성', ink: '#071a3d', sub: '#3d4d6e', mute: '#61708e', surf: '#f1f7ff', line: '#dde8f6', pri: '#1f5eff', link: '#1747d1', dark: '#0a3cd6', dark2: '#1f5eff', acc: '#12c8d4', accSoft: '#e2f9fb' }
}

/* 캡슐 심볼을 큰 그래픽으로: 로고의 3획을 둥근 막대로 재구성 */
const capsules = (k, w = 520) => {
  const A = k === 'A'
  const g1 = A ? ['#2a4a80', '#13306b'] : ['#5b8cff', '#1f5eff']
  const g2 = A ? ['#9fb5d4', '#5b7ba6'] : ['#7ff3f8', '#12c8d4']
  const g3 = A ? ['#5b7ba6', '#2b4f8c'] : ['#3d7bff', '#2a6bff']
  return `<svg width="${w}" height="${w * 1.1}" viewBox="0 0 51 57" fill="none" class="caps">
  <defs>${[g1, g2, g3].map((g, i) => `<linearGradient id="cg${k}${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${g[0]}"/><stop offset="1" stop-color="${g[1]}"/></linearGradient>`).join('')}</defs>
  ${sym.map((p, i) => `<path d="${p.d}" fill="url(#cg${k}${[0, 1, 2][i]})"/>`).join('')}</svg>`
}

function page(k) {
  const t = TH[k], A = k === 'A'
  const btn = (l, kind = 'pri') => `<span class="btn ${kind}">${l}</span>`
  const lnk = l => `<span class="lnk">${l}${ic('arrow', 18)}</span>`
  const hd = (eb, h, lead, cls = '') => `<div class="hd ${cls}"><div><p class="eb">${eb}</p><h2>${h}</h2></div>${lead ? `<p class="ld">${lead}</p>` : ''}</div>`
  const acc = (items, dark = false) => `<div class="acc${dark ? ' dk' : ''}">${items.map((x, i) => `<div class="ai${i === 0 ? ' on' : ''}"><div class="ah"><b>${x.t}</b>${ic(i === 0 ? 'chev' : 'chev', 22)}</div>${i === 0 ? `<p>${x.d}</p>` : ''}</div>`).join('')}</div>`

  const gnb = `<header class="gnb"><div class="gi">${logo('#fff', 22)}<nav><span>API 소개${ic('chev', 16)}</span><span>API 개발 문서</span><span>요금 안내</span><span>고객지원·리소스${ic('chev', 16)}</span></nav><div class="gr"><span>로그인</span>${btn('테스트 시작하기', A ? 'wh sm' : 'pri sm')}</div></div></header>`

  /* 01 HERO */
  const hero = `<section class="hero"><div class="hz"><i class="h1g"></i><i class="h2g"></i><i class="arc"></i></div><div class="wrap hc">
        <p class="eb">${C.eyebrow}</p><h1>기술의 연결,<br>더 큰 비즈니스 가치</h1><p class="ld">${C.lead[0]}<br>${C.lead[1]}</p><div class="btns">${btn('테스트 시작하기', A ? 'wh' : 'pri')}${btn('견적 문의', 'ghost')}</div>
      </div></section><div class="logos" data-slot="logo-band"><div class="wrap lrow">${C.logos.slice(0, 8).map(l => `<span>${l}</span>`).join('')}</div></div>`

  /* 02 WHY */
  const vis = [
    `<div class="v-num"><b>93.3<small>%</small></b><span>2009년 연동 고객 유지율</span><div class="meter"><i style="width:93.3%"></i></div><em>2026년 11월 조사 기준</em></div>`,
    `<div class="v-code"><div class="cl"><span class="m">POST</span> /tax-invoice</div><i style="width:76%"></i><i style="width:52%"></i><i style="width:64%"></i><div class="tags"><span>API 문서</span><span>REST</span><span>SOAP</span><span>예제 코드</span></div></div>`,
    `<div class="v-bar"><p>월 이용 비용 비교</p><div class="br me"><span>바로빌</span><i style="width:28%"></i></div><div class="z">도입비 0원 · 기본료 0원 · 유지보수비 0원</div><div class="br"><span>A사</span><i style="width:57%"></i></div><div class="br"><span>B사</span><i style="width:100%"></i></div></div>`
  ]
  const why = `<section class="sec"><div class="wrap">${hd('WHY BAROBILL', '기업이 원하는 API,<br>바로빌을 선택하는 이유 3가지', '바로빌은 2009년부터 쌓아 온 운영 노하우, 빠르고 간편한 연동, 합리적인 단가로 선택받습니다.', 'split')}
    <div class="why">${C.why.map((w, i) => `<div class="wc"><div class="wv">${vis[i]}</div><span class="no">0${i + 1}</span><b>${w.t}</b><p>${w.d}</p></div>`).join('')}</div></div></section>`

  /* 02-1 운영 안정성 */
  const stab = `<section class="sec stab"><div class="wrap">${hd('01 운영 안정성', '연동 후, 운영은<br>바로빌이 함께 합니다', '매달 약 700만 건을 처리하는 안정적인 엔진을 그대로 연동하세요. 서버·장애 대응·백업과 국세청·은행·카드사 정책 변화 대응까지 바로빌이 맡습니다.', 'split')}
    <div class="big3"><div><b>25만</b><span>누적 고객사 수</span><small>2026년 11월 11일 기준, 누적 고객사</small></div><div><b>약 700만 건</b><span>월평균 API 호출</span><small>2026년 상반기 월평균, 테스트 호출 제외</small></div></div>
    <div class="p4">${C.pillars.map(p => `<div>${ic(p.k, 26, A ? '#9fb5d4' : '#12c8d4')}<b>${p.t}</b><p>${p.d}</p></div>`).join('')}</div>
    ${A ? `<div class="stab-caps">${capsules('A', 520)}</div>` : ''}</div></section>`

  /* 02-2 연동 편의성 */
  const term = `<div class="term"><div class="tb"><i></i><i></i><i></i></div><p><span class="pr">&gt;</span> 바로빌 현금영수증 발행 연동 코드 작성해 줘</p><p class="mu">· llms.txt에서 관련 문서를 찾았습니다</p><p class="mu">· 현금영수증 문서(.md)를 읽었습니다</p><p><span class="ok">✓</span> 코드 작성 완료</p><p class="mu">참조: 현금영수증 발행 API 문서</p></div>`
  const doc = `<div class="doc"><div class="db">${logo(t.ink, 13)}<span class="aib">${ic('sparkle', 12, '#fff')}AI로 열기</span></div><div class="dbd"><div class="dn">${[64, 50, 78, 58, 70].map((w, i) => `<i style="width:${w}%" class="${i === 2 ? 'on' : ''}"></i>`).join('')}</div><div class="dm"><b>현금영수증 발행</b><i style="width:88%"></i><i style="width:70%"></i><div class="dc"><i style="width:66%"></i><i style="width:44%"></i><i style="width:58%"></i></div></div></div></div>`
  const integ = `<section class="sec integ"><div class="wrap two">
    <div>${hd('02 연동 편의성', 'AI로 더 빠르게,<br>기술지원은 확실하게', 'AI 도구를 쓰든, 직접 개발하든 바로빌 문서 하나로 막힘없이 연동할 수 있습니다.')}${acc(C.dev)}
      <p class="note">${ic('headset', 18)} 연동 개발 중 막히면 전담 엔지니어가 1:1로 도와드립니다.</p>${lnk('API 개발 문서 보기')}</div>
    <div class="stage">${doc}${term}<div class="qt"><p>“빠르게 도입하고 운영 전환할 수 있는 서비스”</p><span><b>주식회사 지구하다 김** 차장</b>2026년 10월 연동 경험 설문</span></div></div></div></section>`

  /* 02-3 비용 경쟁력 */
  const reasons = [['단가', 100], ['개발 환경', 50], ['서비스 범위', 17]]
  const cost = `<section class="sec cost"><div class="wrap two">
    <div class="stage zero-stage"><div class="zero"><b>0<small>원</small></b><div class="zl">${['월 기본료', '연동비', '도입비', '유지보수비', '기술지원비'].map(x => `<span>${x}</span>`).join('')}</div></div>
      <div class="sv"><b>바로빌을 선택한 이유</b>${reasons.map(([r, w], i) => `<div class="svr${i === 0 ? ' top' : ''}"><span>${i + 1}&nbsp;&nbsp;${r}</span><i><s style="width:${w}%"></s></i></div>`).join('')}<small>2026년 10월 연동 경험 설문</small></div></div>
    <div>${hd('03 비용 경쟁력', '도입 비용은 ZERO<br>운영은 경제적으로', '합리적인 이용 단가는 물론, 별도의 도입비·유지보수비·기술지원비도 없습니다. 비용의 차이를 경험하세요.')}${acc(C.cost)}
      <p class="note">파트너 등록 후 콘솔에서 단가를 확인할 수 있습니다.</p>${lnk('요금 안내 보기')}</div></div></section>`

  /* 02-4 시작 절차 */
  const steps = `<section class="sec steps"><div class="wrap">${hd('시작도 간단하게', '테스트부터 운영까지,<br>간편하게 바로 시작하세요', '파트너 등록하면 테스트·운영 인증키가 바로 발급됩니다. 연동 상담이 필요하시면 운영팀이 신속하게 도와드립니다.', 'split')}
    <div class="st3">${C.steps.map((s, i) => `<div><div class="sh"><span class="sn">${i + 1}</span><i class="sl"></i></div><b>${s.t}</b><p>${s.d}</p></div>`).join('')}</div>
    <div class="btns">${btn(A ? '테스트 시작하기' : '테스트 시작하기', A ? 'pri' : 'pri')}${lnk('연동 상담')}</div></div></section>`

  /* 03 상황별 솔루션 */
  const sol = `<section class="sec sol"><div class="wrap">${hd('상황별 솔루션', '우리 회사에 필요한 API,<br>업무 목적에 맞게 선택하세요', '', 'split')}
    ${C.sol.map(g => `<div class="sg"><h3>${g.g}</h3><div class="sr">${g.items.map(s => `<div class="si">${ic(s.k, 26, A ? t.link : t.pri)}<b>${s.t}</b><p>${s.d}</p>${s.chips.length ? `<div class="ch">${s.chips.map(c => `<span>${c}</span>`).join('')}</div>` : '<div class="ch"></div>'}<span class="sl2">${s.l}${ic('arrow', 16)}</span></div>`).join('')}</div></div>`).join('')}</div></section>`

  /* 04 고객 사례 */
  const cases = `<section class="sec cases"><div class="wrap">${hd('고객 사례', '고객이 직접 경험한 효과를<br>도입 사례로 확인하세요', '', 'center')}
    <div class="photo" data-slot="case-photo"><span>고객 인터뷰 사진 (팀 시안 이미지 사용)</span></div><figure class="bq"><span class="qm">“</span><blockquote>${C.cases[0].q.replace(/[“”]/g, '')}</blockquote><figcaption><b>${C.cases[0].c}</b> · ${C.cases[0].i} · 도입 시기 ${C.cases[0].y}</figcaption></figure>
    <div class="q2">${C.cases.slice(1).map(c => `<figure><blockquote>${c.q}</blockquote><figcaption><b>${c.c}</b> · ${c.i} · 도입 시기 ${c.y}</figcaption></figure>`).join('')}</div>
    <div class="ctr">${lnk('고객사 레퍼런스 더보기')}</div></div></section>`

  /* 05 FAQ */
  const faq = `<section class="sec faq"><div class="wrap fg"><div><p class="eb">자주 묻는 질문</p><h2>시작하기 전에<br>많이 묻는 것</h2>${lnk('질문 전체 보기')}</div>
    <div class="fq">${C.faq.map(([q, a], i) => `<div class="${i === 0 ? 'on' : ''}"><div class="ah"><b>${q}</b>${ic(i === 0 ? 'chev' : 'plus', 22)}</div>${a ? `<p>${a}</p>` : ''}</div>`).join('')}</div></div></section>`

  /* 06 CTA */
  const cta = `<section class="cta">${A ? `<div class="cta-caps">${capsules('A', 420)}</div>` : '<div class="wash2"></div>'}<div class="wrap"><h2>바로빌 API<br>지금 무료로 시작하세요</h2><div class="btns">${btn('바로 시작하기', 'wh')}${btn('문의하기', 'ghost')}${btn('소개자료 요청하기', 'ghost')}</div><p class="cs">문서부터 보고 싶다면 <u>API 개발 문서</u></p></div></section>`

  const foot = `<footer><div class="wrap"><p class="ft">바로빌 API 라인업</p><div class="fc">${C.products.map(([g, its]) => `<div><b>${g}</b>${its.map(x => `<span>${x}</span>`).join('')}</div>`).join('')}<div></div></div>
    <div class="fb"><div>${logo(t.ink, 20)}<p>바로빌은 ERP·솔루션·쇼핑몰 등 사내 시스템에 전자세금계산서·현금영수증·홈택스 수집·계좌·카드 조회를 연결하는 비즈니스 데이터 API 서비스입니다.</p><small>국세청 지정 시스템사업자(41000022) · 전자세금계산서 표준인증(v3.0) · 2009년부터 API 제공</small></div>
    <div class="cc"><small>고객센터</small><b>1544-9256</b><span>barobill@knetbiz.com</span><span>평일 09:00~18:00 (점심 12:00~13:00) · 주말·공휴일 제외</span></div></div>
    <p class="cp">(주)케이넷 · 대표 이천호 · 사업자등록번호 416-81-38772 · 통신판매업신고 제2010-75호 · 광주광역시 북구 첨단과기로208번길 43-22, B1901~1903<br>© 2026 BAROBILL (KNET Co., Ltd.) All rights reserved.</p></div></footer>`

  return `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=1440"><title>Main v5 ${t.name}</title><style>${css(t, A)}</style></head><body class="k${k}">${gnb}${hero}${why}${stab}${integ}${cost}${steps}${sol}${cases}${faq}${cta}${foot}</body></html>`
}

function css(t, A) {
  return `
@font-face{font-family:Pretendard;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0}html,body{width:1440px}
:root{--ink:${t.ink};--sub:${t.sub};--mute:${t.mute};--surf:${t.surf};--line:${t.line};--pri:${t.pri};--link:${t.link};--dark:${t.dark};--dark2:${t.dark2};--acc:${t.acc};--accS:${t.accSoft}}
body{font-family:Pretendard,sans-serif;color:var(--ink);background:#fff;word-break:keep-all;letter-spacing:-.02em;-webkit-font-smoothing:antialiased}
.wrap{width:1216px;margin:0 auto;position:relative}
.eb{font-size:15px;line-height:24px;font-weight:700;letter-spacing:0;color:${A ? 'var(--link)' : 'var(--pri)'}}
h1{font-size:76px;line-height:90px;font-weight:800;letter-spacing:-.045em;margin-top:20px}
h2{font-size:48px;line-height:62px;font-weight:${A ? 800 : 700};letter-spacing:-.04em;margin-top:16px}
.ld{font-size:19px;line-height:32px;color:var(--sub);letter-spacing:-.015em}
.btns{display:flex;gap:12px;align-items:center;margin-top:44px}
.btn{display:inline-flex;align-items:center;height:56px;padding:0 30px;border-radius:${A ? 8 : 999}px;font-size:17px;font-weight:700;white-space:nowrap}
.btn.sm{height:40px;padding:0 18px;font-size:14px}
.btn.pri{background:var(--pri);color:#fff}.btn.wh{background:#fff;color:${A ? '#0a1733' : 'var(--pri)'}}
.btn.ghost{color:#fff;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.35)}.btn.line{color:var(--ink);box-shadow:inset 0 0 0 1.5px var(--line);background:#fff}
.lnk{display:inline-flex;align-items:center;gap:6px;margin-top:32px;font-size:17px;font-weight:700;color:var(--link)}
.sec{padding:160px 0;position:relative;overflow:hidden}
.hd .ld{margin-top:20px;max-width:560px}.hd.split{display:grid;grid-template-columns:640px 480px;justify-content:space-between;align-items:end}.hd.split .ld{margin:0}
.hd.center{text-align:center}.hd.center .ld{margin:20px auto 0}
.two{display:grid;grid-template-columns:536px 600px;justify-content:space-between;align-items:center}.cost .two{grid-template-columns:600px 536px}
/* GNB */
.gnb{height:68px;position:relative;z-index:3;${A ? 'background:var(--dark);color:#fff;border-bottom:1px solid rgba(159,181,212,.14)' : 'background:transparent'}}
.gi{height:68px;padding:0 32px;display:flex;align-items:center;gap:48px}.gi nav{display:flex;gap:36px;flex:1;font-size:16px;font-weight:600}.gi nav span{display:flex;align-items:center;gap:4px}
.gr{display:flex;align-items:center;gap:20px;font-size:14px;font-weight:600}
/* HERO */
.hero{position:relative;overflow:hidden;${A ? 'background:var(--dark);color:#fff;margin-top:0' : 'background:#fff;margin-top:-68px;padding-top:68px'}}
.hrow{display:grid;grid-template-columns:660px 1fr;align-items:center;min-height:${A ? 680 : 700}px}
.hero .eb{color:${A ? '#9fb5d4' : 'var(--pri)'}}.hero .ld{margin-top:28px;color:${A ? 'rgba(226,234,245,.68)' : 'var(--sub)'}}
${A ? `.hgrid{position:absolute;inset:0;background-image:linear-gradient(rgba(159,181,212,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(159,181,212,.06) 1px,transparent 1px);background-size:76px 76px;mask-image:linear-gradient(90deg,transparent 30%,#000)}
.hvis{position:relative;height:560px;display:flex;flex-direction:column;align-items:center;justify-content:center}
.hvis .caps{filter:drop-shadow(0 40px 60px rgba(0,0,0,.35))}
.hstat{display:flex;gap:28px;margin-top:40px;font-size:14px;color:#9fb5d4}.hstat span{display:flex;align-items:center;gap:6px}
.logos{border-top:1px solid rgba(159,181,212,.14)}.lrow{display:flex;justify-content:space-between;padding:30px 0;font-size:20px;font-weight:800;color:rgba(226,234,245,.36)}`
  : `.wash{position:absolute;right:-200px;top:-160px;width:1100px;height:1000px;background:radial-gradient(circle at 60% 40%,rgba(18,200,212,.28),transparent 55%),radial-gradient(circle at 40% 60%,rgba(31,94,255,.30),transparent 60%);filter:blur(10px)}
.hero h1 em{font-style:normal;background:linear-gradient(90deg,#1f5eff,#12a8d4);-webkit-background-clip:text;color:transparent}
.hvis{position:relative;height:520px}.fl{position:absolute;inset:0;width:100%;height:100%}
.src{position:absolute;left:0;top:200px;width:130px;padding:16px;border-radius:20px;background:rgba(255,255,255,.75);box-shadow:0 20px 40px -20px rgba(7,26,61,.25);display:flex;flex-direction:column;gap:8px;backdrop-filter:blur(10px)}
.src small{font-size:12px;color:var(--mute)}.src b{font-size:15px;padding:8px 10px;border-radius:10px;background:var(--surf)}
.hub{position:absolute;left:200px;top:180px;width:150px;height:160px;border-radius:36px;background:#fff;box-shadow:0 30px 60px -20px rgba(31,94,255,.45),0 0 0 8px rgba(31,94,255,.08);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px}
.hub span{font-size:12px;font-weight:800;letter-spacing:.1em;color:var(--pri)}
.dst{position:absolute;right:0;width:112px;height:48px;border-radius:999px;background:rgba(255,255,255,.85);box-shadow:0 14px 30px -14px rgba(7,26,61,.25);display:flex;align-items:center;gap:10px;padding:0 18px;font-size:15px;font-weight:700;backdrop-filter:blur(10px)}
.dst i{width:8px;height:8px;border-radius:50%;background:var(--acc);box-shadow:0 0 0 4px rgba(18,200,212,.18)}
.logos{position:relative}.lrow{display:flex;justify-content:space-between;padding:36px 0;font-size:20px;font-weight:800;color:#a9b5c9}`}
/* WHY */
.why{display:grid;grid-template-columns:repeat(3,1fr);gap:32px;margin-top:80px}
.wv{height:300px;border-radius:24px;background:var(--surf);display:flex;align-items:center;justify-content:center;padding:36px}
.no{display:block;margin-top:32px;font:700 14px/1 Pretendard;color:${A ? 'var(--link)' : 'var(--pri)'};letter-spacing:.04em}
.wc>b{display:block;margin-top:12px;font-size:26px;line-height:36px;font-weight:700}.wc>p{margin-top:12px;font-size:17px;line-height:28px;color:var(--sub)}
.v-num{width:100%}.v-num b{font-size:72px;line-height:1;font-weight:800;letter-spacing:-.05em;color:${A ? 'var(--pri)' : 'var(--pri)'}}.v-num small{font-size:36px}
.v-num span{display:block;margin-top:14px;font-size:15px;font-weight:600}.meter{height:8px;border-radius:4px;background:${A ? '#dbe2ec' : '#d6e6ff'};margin-top:18px}.meter i{display:block;height:8px;border-radius:4px;background:${A ? 'var(--pri)' : 'linear-gradient(90deg,#1f5eff,#12c8d4)'}}
.v-num em{display:block;margin-top:10px;font-style:normal;font-size:12px;color:var(--mute)}
.v-code{width:100%;background:${A ? '#0a1733' : '#071a3d'};border-radius:16px;padding:22px;color:#c9d6ee;font:13px/20px monospace}.v-code .m{color:${A ? '#9fb5d4' : '#7ff3f8'};font-weight:700}.v-code>i{display:block;height:6px;border-radius:3px;background:rgba(255,255,255,.1);margin-top:12px}
.tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:18px}.tags span{font:700 11px/1 Pretendard;padding:6px 9px;border-radius:999px;background:rgba(255,255,255,.08);color:#dfe8f7}
.v-bar{width:100%}.v-bar p{font-size:14px;font-weight:700}.br{display:grid;grid-template-columns:56px 1fr;align-items:center;margin-top:14px;font-size:14px;color:var(--sub)}.br i{height:22px;border-radius:0 8px 8px 0;background:${A ? '#cfd7e3' : '#cfe0fb'}}.br.me i{background:${A ? 'var(--pri)' : 'linear-gradient(90deg,#1f5eff,#12c8d4)'}}.br.me span{font-weight:800;color:var(--ink)}
.z{padding-left:56px;margin-top:8px;font-size:12px;font-weight:700;color:var(--link)}
/* STAB */
.stab{${A ? 'background:var(--dark);color:#fff' : 'background:var(--surf)'}}
.stab .eb{color:${A ? '#9fb5d4' : 'var(--pri)'}}.stab .ld{color:${A ? 'rgba(226,234,245,.68)' : 'var(--sub)'}}
.big3{display:grid;grid-template-columns:repeat(2,1fr);margin-top:88px;border-top:1px solid ${A ? 'rgba(159,181,212,.22)' : 'var(--line)'}}
.big3>div{padding-top:40px}.big3>div+div{padding-left:48px;border-left:1px solid ${A ? 'rgba(159,181,212,.22)' : 'var(--line)'}}
.big3 b{display:block;font-size:96px;line-height:1;font-weight:800;letter-spacing:-.05em;${A ? 'color:#fff' : 'background:linear-gradient(90deg,#1f5eff,#12a8d4);-webkit-background-clip:text;color:transparent'}}
.big3 span{display:block;margin-top:18px;font-size:20px;font-weight:700}.big3 small{display:block;margin-top:6px;font-size:13px;color:${A ? 'rgba(226,234,245,.5)' : 'var(--mute)'}}
.p4{display:grid;grid-template-columns:repeat(4,1fr);gap:40px;margin-top:96px;position:relative;z-index:1}
.p4 b{display:block;margin-top:20px;font-size:19px}.p4 p{margin-top:10px;font-size:15px;line-height:25px;color:${A ? 'rgba(226,234,245,.62)' : 'var(--sub)'}}
.stab-caps{position:absolute;right:-180px;top:-120px;opacity:.12}
/* ACCORDION */
.acc{margin-top:48px;border-top:1px solid var(--line)}.ai{border-bottom:1px solid var(--line);padding:24px 0}.ah{display:flex;justify-content:space-between;align-items:center;gap:16px}
.ah b{font-size:20px;line-height:30px;font-weight:700}.ai:not(.on) .ah{color:var(--mute)}.ai.on svg{transform:rotate(180deg)}.ai p{margin-top:12px;font-size:16px;line-height:27px;color:var(--sub)}
.note{display:flex;gap:8px;align-items:center;margin-top:28px;font-size:15px;color:var(--sub)}
/* STAGE */
.stage{height:680px;border-radius:32px;background:${A ? 'linear-gradient(160deg,#eef2f7,#e3e9f1)' : 'linear-gradient(150deg,#e8f1ff,#dff8fb)'};position:relative;overflow:hidden}
.doc{position:absolute;left:44px;top:56px;width:500px;height:380px;background:#fff;border-radius:16px;box-shadow:0 30px 60px -30px rgba(7,26,61,.35);overflow:hidden}
.db{display:flex;justify-content:space-between;align-items:center;padding:14px 20px;border-bottom:1px solid var(--line)}.aib{display:flex;gap:4px;align-items:center;font-size:11px;font-weight:700;color:#fff;background:${A ? '#0a1733' : 'var(--pri)'};padding:6px 10px;border-radius:999px}
.dbd{display:grid;grid-template-columns:130px 1fr;gap:20px;padding:22px}.dn i{display:block;height:8px;border-radius:4px;background:var(--surf);margin-bottom:16px}.dn i.on{background:${A ? '#c9d5e6' : '#cfe0ff'}}
.dm b{font-size:17px}.dm>i{display:block;height:8px;border-radius:4px;background:var(--surf);margin-top:16px}.dc{margin-top:22px;background:#0a1733;border-radius:10px;padding:18px}.dc i{display:block;height:6px;border-radius:3px;background:rgba(255,255,255,.12);margin:9px 0}
.term{position:absolute;right:36px;top:330px;width:400px;background:#071226;border-radius:16px;padding:18px 22px 22px;font:13px/23px monospace;color:#c9d6ee;box-shadow:0 40px 70px -30px rgba(7,18,38,.7)}
.tb{display:flex;gap:6px;margin-bottom:14px}.tb i{width:9px;height:9px;border-radius:50%;background:#26334d}.pr{color:${A ? '#9fb5d4' : '#7ff3f8'}}.mu{color:#6f7f9d}.ok{color:#34d399}
.qt{position:absolute;left:44px;bottom:44px;width:300px;background:#fff;border-radius:16px;padding:22px;box-shadow:0 20px 40px -20px rgba(7,26,61,.3)}.qt p{font-size:16px;line-height:25px;font-weight:700}.qt span{display:block;margin-top:12px;font-size:12px;color:var(--mute)}.qt b{display:block;color:var(--ink)}
.zero-stage{display:flex;flex-direction:column;justify-content:center;padding:56px}
.zero b{display:block;font-size:180px;line-height:.9;font-weight:800;letter-spacing:-.06em;${A ? 'color:var(--pri)' : 'background:linear-gradient(90deg,#1f5eff,#12a8d4);-webkit-background-clip:text;color:transparent'}}.zero small{font-size:64px}
.zl{display:flex;flex-wrap:wrap;gap:8px;margin-top:24px}.zl span{font-size:14px;font-weight:700;padding:8px 14px;border-radius:999px;background:#fff;color:var(--ink)}
.sv{margin-top:48px;background:#fff;border-radius:20px;padding:28px}.sv>b{font-size:17px}.svr{display:grid;grid-template-columns:110px 1fr;align-items:center;margin-top:16px;font-size:14px;color:var(--sub)}.svr.top{font-weight:800;color:var(--ink)}
.svr i{height:10px;border-radius:5px;background:var(--surf)}.svr s{display:block;height:10px;border-radius:5px;background:${A ? '#b8c4d6' : '#bcd3fb'}}.svr.top s{background:${A ? 'var(--pri)' : 'linear-gradient(90deg,#1f5eff,#12c8d4)'}}.sv small{display:block;margin-top:16px;font-size:12px;color:var(--mute)}
/* STEPS */
.steps{background:${A ? 'var(--surf)' : '#fff'}}
.st3{display:grid;grid-template-columns:repeat(3,1fr);gap:40px;margin-top:88px}
.sh{display:flex;align-items:center;gap:16px}.sn{width:56px;height:56px;border-radius:${A ? 10 : 999}px;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:800;color:#fff;background:${A ? 'var(--pri)' : 'linear-gradient(135deg,#1f5eff,#12c8d4)'};flex:none}
.sl{flex:1;height:2px;background:${A ? '#cfd7e3' : 'linear-gradient(90deg,#9cc0ff,transparent)'}}.st3>div:last-child .sl{background:transparent}
.st3 b{display:block;margin-top:28px;font-size:22px;line-height:32px}.st3 p{margin-top:10px;font-size:16px;line-height:27px;color:var(--sub);padding-right:24px}
.steps .btns{margin-top:72px}.steps .lnk{margin-top:0;margin-left:16px}
/* SOL */
.sg{margin-top:72px}.sg h3{font-size:22px;font-weight:700;padding-bottom:20px;border-bottom:2px solid var(--ink)}
.sr{display:grid;grid-template-columns:repeat(3,1fr)}.si{padding:36px 36px 36px 0;border-bottom:1px solid var(--line);display:flex;flex-direction:column}.si+.si{padding-left:36px;border-left:1px solid var(--line)}
.si b{display:block;margin-top:24px;font-size:21px;line-height:31px}.si p{margin-top:10px;font-size:16px;line-height:26px;color:var(--sub)}
.ch{display:flex;gap:6px;margin-top:16px;min-height:26px}.ch span{font-size:12px;font-weight:700;padding:5px 10px;border-radius:999px;background:var(--surf);color:var(--sub)}
.sl2{display:inline-flex;align-items:center;gap:4px;margin-top:auto;padding-top:24px;font-size:15px;font-weight:700;color:var(--link)}
/* CASES */
.cases{background:${A ? '#fff' : 'var(--surf)'}}
.bq{margin:88px auto 0;max-width:980px;text-align:center}.qm{display:block;font-size:120px;line-height:.6;font-weight:800;color:${A ? '#c9d5e6' : '#9cdcf0'}}
.bq blockquote{margin-top:28px;font-size:34px;line-height:50px;font-weight:700;letter-spacing:-.035em}.bq figcaption{margin-top:28px;font-size:16px;color:var(--sub)}.bq b{color:var(--ink)}
.q2{display:grid;grid-template-columns:1fr 1fr;gap:32px;margin-top:88px}.q2 figure{padding:40px;border-radius:24px;background:${A ? 'var(--surf)' : '#fff'}}
.q2 blockquote{font-size:19px;line-height:31px;font-weight:600}.q2 figcaption{margin-top:24px;font-size:14px;color:var(--sub)}.q2 b{color:var(--ink)}.ctr{text-align:center;margin-top:24px}
/* FAQ */
.fg{display:grid;grid-template-columns:400px 1fr;gap:96px}.fq{border-top:2px solid var(--ink)}.fq>div{border-bottom:1px solid var(--line);padding:26px 0}.fq .ah b{font-size:19px}.fq>div:not(.on) .ah{color:var(--ink)}.fq p{margin-top:14px;font-size:16px;line-height:27px;color:var(--sub);padding-right:56px}
/* CTA */
.cta{position:relative;overflow:hidden;padding:160px 0;text-align:center;color:#fff;background:${A ? 'var(--dark)' : 'linear-gradient(120deg,#1f5eff,#1146e0 55%,#0b9fc4)'}}
.cta h2{font-size:56px;line-height:70px;margin:0}.cta .btns{justify-content:center;margin-top:48px}.cta .btn{min-width:200px;justify-content:center}.cs{margin-top:32px;font-size:15px;color:rgba(255,255,255,.65)}.cs u{color:#fff;font-weight:700}
.cta-caps{position:absolute;left:-120px;top:-160px;opacity:.16}.wash2{position:absolute;right:-200px;top:-300px;width:900px;height:900px;background:radial-gradient(circle,rgba(127,243,248,.45),transparent 60%)}
.cta .wrap{position:relative}
/* FOOTER */
footer{background:#f7f8fa;padding:72px 0;color:var(--sub)}.ft{font-size:18px;font-weight:700;color:var(--ink)}.fc{display:grid;grid-template-columns:repeat(4,280px);gap:32px;margin-top:24px}.fc b{display:block;font-size:14px;color:var(--ink);margin-bottom:8px}.fc span{display:block;font-size:14px;line-height:32px}
.fb{display:grid;grid-template-columns:680px 480px;justify-content:space-between;margin-top:64px;padding-top:56px;border-top:1px solid var(--line)}.fb p{margin-top:16px;font-size:15px;line-height:25px;color:var(--ink)}.fb small{display:block;margin-top:10px;font-size:13px;color:var(--mute)}
.cc{background:#fff;border-radius:20px;padding:28px}.cc small{font-size:13px;font-weight:700;color:var(--mute)}.cc b{display:block;font-size:34px;line-height:44px;font-weight:800;color:var(--ink);margin:2px 0 10px}.cc span{display:block;font-size:14px;line-height:23px}
.cp{margin-top:48px;padding-top:28px;border-top:1px solid var(--line);font-size:13px;line-height:22px;color:var(--mute)}
/* ===== v4: 팀 시안 시각 언어 반영 ===== */
.gnb{background:${A ? '#071330' : '#05103a'}!important;color:#fff!important;border-bottom:1px solid rgba(255,255,255,.06)!important}
.hero{margin-top:0!important;padding-top:0!important;background:${A ? '#071330' : '#05103a'}!important;color:#fff;height:780px}
.hc{text-align:center;padding-top:120px;position:relative;z-index:2}.hc .ld{margin:28px auto 0!important;color:rgba(230,238,250,.72)!important}.hc .btns{justify-content:center}.hero .eb{color:${A ? '#a9bdd9' : '#8fe9f2'}!important}
.hero h1{color:#fff}
.hz{position:absolute;inset:0;overflow:hidden}
.hz .arc{position:absolute;left:50%;top:660px;width:2600px;height:2600px;margin-left:-1300px;border-radius:50%;background:${A ? '#071330' : '#05103a'};box-shadow:0 -2px 0 ${A ? 'rgba(190,210,235,.9)' : 'rgba(170,240,255,1)'},0 -18px 60px ${A ? 'rgba(127,156,196,.75)' : 'rgba(31,94,255,.95)'},0 -60px 160px ${A ? 'rgba(91,123,166,.55)' : 'rgba(18,200,212,.55)'}}
.hz .h1g{position:absolute;left:50%;top:500px;width:1300px;height:420px;margin-left:-650px;background:radial-gradient(ellipse at 50% 70%,${A ? 'rgba(91,123,166,.55)' : 'rgba(31,94,255,.75)'},transparent 65%)}
.hz .h2g{position:absolute;left:50%;top:-200px;width:1400px;height:700px;margin-left:-700px;background:radial-gradient(ellipse at 50% 30%,${A ? 'rgba(43,79,140,.35)' : 'rgba(31,94,255,.35)'},transparent 60%)}
.logos{background:#fff!important;border:0!important;border-bottom:1px solid var(--line)!important}.lrow{color:#9aa6b8!important;padding:28px 0!important}
/* WHY tiles */
.wv{border-radius:24px}
.wc:nth-child(1) .wv{background:${A ? 'linear-gradient(150deg,#13306b,#0a1a3c)' : 'linear-gradient(150deg,#1f5eff,#0a3cd6)'}}
.wc:nth-child(2) .wv{background:${A ? 'linear-gradient(150deg,#dfe7f2,#c3d0e2)' : 'linear-gradient(150deg,#cfe3ff,#c9f4f7)'}}
.wc:nth-child(3) .wv{background:${A ? 'linear-gradient(150deg,#f1f3f7,#e2e7ef)' : 'linear-gradient(150deg,#eef4ff,#e6fbfc)'}}
.wc:nth-child(1) .v-num b,.wc:nth-child(1) .v-num span{color:#fff;background:none;-webkit-background-clip:initial}.wc:nth-child(1) .v-num em{color:rgba(255,255,255,.6)}.wc:nth-child(1) .meter{background:rgba(255,255,255,.2)}.wc:nth-child(1) .meter i{background:${A ? '#a9bdd9' : '#7ff3f8'}}
.v-code{background:#fff!important;color:var(--ink)!important;box-shadow:0 24px 40px -20px rgba(10,30,70,.35)}.v-code>i{background:var(--surf)!important}.v-code .m{color:${A ? '#2b4f8c' : '#0b8b96'}!important}.tags span{background:var(--surf)!important;color:var(--sub)!important}
.v-bar{background:#fff;border-radius:16px;padding:22px;box-shadow:0 24px 40px -20px rgba(10,30,70,.25)}
/* mesh panels */
.stage{background:${A ? 'radial-gradient(at 20% 15%,#c9d6e8 0,transparent 50%),radial-gradient(at 85% 80%,#9fb3cf 0,transparent 55%),linear-gradient(160deg,#e8edf4,#d3dcea)' : 'radial-gradient(at 15% 20%,#9fd0ff 0,transparent 50%),radial-gradient(at 85% 75%,#7fe9f0 0,transparent 55%),radial-gradient(at 60% 10%,#b9c9ff 0,transparent 45%),linear-gradient(150deg,#dbe9ff,#d6f7fa)'}!important}
.doc,.qt,.sv{box-shadow:0 30px 60px -24px rgba(10,30,70,.35)!important}
/* steps: tinted bg + white cards */
.steps{background:${A ? '#eef2f7' : '#eef6ff'}!important}.st3>div{background:#fff;border-radius:24px;padding:36px;box-shadow:0 20px 40px -28px rgba(10,30,70,.3)}.st3 .sl{display:none}.st3 p{padding-right:0}
/* solutions: white cards */
.sr{gap:20px}.si,.si+.si{border:0!important;padding:32px!important;border-radius:20px;background:var(--surf)}.sg h3{border-bottom:0;padding-bottom:0;margin-bottom:20px}
/* cases with photo */
.photo{height:420px;border-radius:28px;margin-top:72px;background:${A ? 'linear-gradient(140deg,#1b2b4f,#0a1733)' : 'linear-gradient(140deg,#1f5eff,#0aa5c0)'};display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.6);font-size:14px}
.bq{margin-top:56px!important}
/* cta: horizon glow reuse */
.cta{background:${A ? '#071330' : '#05103a'}!important}
.cta::after{content:'';position:absolute;left:50%;bottom:-2380px;width:2600px;height:2600px;margin-left:-1300px;border-radius:50%;box-shadow:0 -2px 0 ${A ? 'rgba(190,210,235,.8)' : 'rgba(170,240,255,1)'},0 -20px 70px ${A ? 'rgba(127,156,196,.6)' : 'rgba(31,94,255,.9)'}}
.cta-caps,.wash2{display:none}

/* ===== v5: 토스페이먼츠 실측 + 팀 기준 보드 타입 스케일 (작고 정제된 리듬) ===== */
body{letter-spacing:-.01em}
h1{font-size:48px!important;line-height:62px!important;font-weight:700!important;letter-spacing:-.025em!important}
h2{font-size:32px!important;line-height:42px!important;font-weight:700!important;letter-spacing:-.02em!important;margin-top:10px!important}
.cta h2{font-size:36px!important;line-height:48px!important}
.eb{font-size:14px!important;line-height:22px!important;font-weight:600!important}
.ld{font-size:17px!important;line-height:28px!important}.hc .ld{font-size:18px!important;line-height:30px!important;margin-top:20px!important}
.gi nav{font-size:15px!important;gap:32px!important}.gnb,.gi{height:64px!important}
.btn{height:46px!important;padding:0 22px!important;font-size:15px!important;font-weight:600!important;border-radius:10px!important}.btn.sm{height:36px!important;padding:0 14px!important;font-size:14px!important;border-radius:8px!important}
.btns{margin-top:32px!important}.lnk{font-size:15px!important;margin-top:24px!important}
.sec{padding:112px 0!important}.cta{padding:112px 0!important}
.hd.split{grid-template-columns:600px 460px!important}.hd .ld{margin-top:14px!important}
.hero{height:620px!important}.hc{padding-top:112px!important}.hz .arc{top:520px!important}.hz .h1g{top:390px!important}
/* WHY */
.why{margin-top:56px!important;gap:24px!important}.wv{height:240px!important;border-radius:20px!important;padding:28px!important}
.no{margin-top:24px!important;font-size:13px!important}.wc>b{font-size:20px!important;line-height:30px!important;margin-top:8px!important}.wc>p{font-size:15px!important;line-height:25px!important;margin-top:8px!important}
.v-num b{font-size:48px!important}.v-num small{font-size:24px!important}.v-num span{font-size:14px!important;margin-top:10px!important}
/* STAB */
.big3{margin-top:56px!important}.big3>div{padding-top:28px!important}.big3 b{font-size:56px!important}.big3 span{font-size:16px!important;margin-top:12px!important}
.p4{margin-top:56px!important;gap:32px!important}.p4 b{font-size:17px!important;margin-top:14px!important}.p4 p{font-size:14px!important;line-height:23px!important}
/* ACC */
.acc{margin-top:32px!important}.ai{padding:18px 0!important}.ah b{font-size:17px!important;line-height:26px!important}.ai p{font-size:15px!important;line-height:25px!important;margin-top:8px!important}
.note{font-size:14px!important;margin-top:20px!important}
/* STAGE */
.two{grid-template-columns:520px 620px!important}.cost .two{grid-template-columns:620px 520px!important}
.stage{height:560px!important;border-radius:24px!important}.doc{left:36px!important;top:44px!important;width:460px!important;height:330px!important}.term{top:270px!important;width:380px!important;font-size:12px!important;line-height:21px!important}.qt{left:36px!important;bottom:36px!important;width:280px!important;padding:18px!important}.qt p{font-size:15px!important}
.zero-stage{padding:44px!important}.zero b{font-size:112px!important}.zero small{font-size:44px!important}.zl span{font-size:13px!important;padding:6px 12px!important}.sv{margin-top:32px!important;padding:24px!important}
/* STEPS / SOL */
.st3{margin-top:56px!important;gap:24px!important}.st3>div{padding:28px!important;border-radius:20px!important}.sn{width:44px!important;height:44px!important;font-size:17px!important}.st3 b{font-size:18px!important;line-height:28px!important;margin-top:20px!important}.st3 p{font-size:15px!important;line-height:25px!important}
.steps .btns{margin-top:48px!important}
.sg{margin-top:48px!important}.sg h3{font-size:18px!important;margin-bottom:16px!important}.sr{gap:16px!important}.si,.si+.si{padding:26px!important;border-radius:16px!important}.si b{font-size:17px!important;line-height:26px!important;margin-top:16px!important}.si p{font-size:14px!important;line-height:23px!important}.sl2{font-size:14px!important}
/* CASES / FAQ */
.photo{height:360px!important;margin-top:48px!important;border-radius:24px!important}.qm{font-size:72px!important}.bq blockquote{font-size:24px!important;line-height:36px!important;margin-top:16px!important}.bq figcaption{font-size:14px!important;margin-top:18px!important}
.q2{margin-top:48px!important;gap:24px!important}.q2 figure{padding:28px!important;border-radius:20px!important}.q2 blockquote{font-size:16px!important;line-height:26px!important}
.fg{grid-template-columns:360px 1fr!important;gap:72px!important}.fq>div{padding:20px 0!important}.fq .ah b{font-size:17px!important}.fq p{font-size:15px!important;line-height:25px!important}
.cta .btn{min-width:160px!important}.cs{font-size:14px!important;margin-top:24px!important}
footer{padding:56px 0!important}

`
}

mkdirSync(resolve(here, 'out'), { recursive: true })
for (const k of ['A', 'B']) {
  const html = page(k)
  writeFileSync(resolve(here, `out/main-v5-${k}.html`), html)
  console.log(`out/main-v5-${k}.html`, (html.length / 1024).toFixed(0) + 'KB')
}
