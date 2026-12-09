#!/usr/bin/env node
/**
 * 메인 시안 v8 — 팀 시안(type1~4 · 확정안) 컨셉 유지 + 컬러·아이콘 베리에이션 4종
 *  구성/레이아웃: 팀 type4 · v3와 동일 (네이비 히어로 → 흰 로고 띠 → WHY 그라데이션 타일 3 → 7:5 시각 패널 + 아코디언 ×3
 *               → 시작 3단계 → 솔루션 6 → 고객 사례 → FAQ → CTA → 푸터)
 *  컬러 근거: 팀 type4 WHY(블루·틸·코랄), 레퍼런스 PortOne/clobe(바이올렛), clobe 히어로 UI 콜라주(REF-050)
 *  아이콘: 라인 아이콘 → 듀오톤(면 18% + 선 1.7) 아이콘 칩으로 교체
 *  DA Horizon · DB Violet (다크 히어로) / LA Pastel · LB Sky (라이트 히어로)
 * 사용: node design-explorations/build-v8.mjs → out/main-v8-{DA,DB,LA,LB}.html
 */
import { writeFileSync, mkdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { C, ic, logo, symbol, font } from './lib.mjs'
const here = dirname(fileURLToPath(import.meta.url))

/* ---------- 듀오톤 아이콘 ---------- */
const DI = {
  shield: ['<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/>', '<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z M9 12l2 2 4-4"/>'],
  code: ['<rect x="3" y="5" width="18" height="14" rx="2.5"/>', '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M8.5 10l-2 2 2 2 M15.5 10l2 2-2 2 M13 9l-2 6"/>'],
  coin: ['<circle cx="12" cy="12" r="9"/>', '<circle cx="12" cy="12" r="9"/><path d="M12 6.5v11 M14.8 9.3c-.4-.9-1.4-1.4-2.8-1.4-1.6 0-2.8.8-2.8 2s1.2 1.7 2.8 2 2.8.8 2.8 2-1.2 2-2.8 2c-1.4 0-2.4-.5-2.8-1.4"/>'],
  cloud: ['<path d="M7 18a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 9a4 4 0 0 1 0 9z"/>', '<path d="M7 18a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 9a4 4 0 0 1 0 9z M10 13.5h4v3h-4z M11 13.5v-1a1 1 0 0 1 2 0v1"/>'],
  split: ['<rect x="2.5" y="9" width="6" height="6" rx="1.5"/>', '<rect x="2.5" y="9" width="6" height="6" rx="1.5"/><path d="M8.5 12h3 M11.5 12l3.5-5.5h6 M11.5 12l3.5 5.5h6"/>'],
  monitor: ['<rect x="3" y="4" width="18" height="12" rx="2"/>', '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8 M12 16v4 M6.5 10.5h2.5l1.5-2.5 2 4.5 1.5-2h3.5"/>'],
  db: ['<path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6z"/>', '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6 M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>'],
  key: ['<circle cx="8" cy="15" r="4.5"/>', '<circle cx="8" cy="15" r="4.5"/><path d="M11.2 11.8L20 3 M16.5 6.5l2.5 2.5 M14 9l2 2"/>'],
  flask: ['<path d="M6.3 15h11.4l1.6 3.3A1.2 1.2 0 0 1 18.2 20H5.8a1.2 1.2 0 0 1-1.1-1.7z"/>', '<path d="M9 3h6 M10 3v6l-5.3 9.3A1.2 1.2 0 0 0 5.8 20h12.4a1.2 1.2 0 0 0 1.1-1.7L14 9V3 M6.3 15h11.4"/>'],
  swap: ['<rect x="3" y="3" width="18" height="18" rx="5"/>', '<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M7.5 9.5h9l-2.5-2.5 M16.5 14.5h-9l2.5 2.5"/>'],
  import: ['<ellipse cx="12" cy="6" rx="8" ry="3"/>', '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3 M20 6v4 M4 12v6c0 1.7 3.6 3 8 3 M15 18h6 M18 15l3 3-3 3"/>'],
  receipt: ['<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/>', '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z M9 8h6 M9 12h6 M9 16h3"/>'],
  bank: ['<path d="M12 3l9 5H3z"/>', '<path d="M3 21h18 M5 10v8 M9.7 10v8 M14.3 10v8 M19 10v8 M12 3l9 5H3z"/>'],
  apps: ['<rect x="13" y="4" width="7" height="7" rx="1.8"/><rect x="4" y="13" width="7" height="7" rx="1.8"/>', '<rect x="4" y="4" width="7" height="7" rx="1.8"/><rect x="13" y="4" width="7" height="7" rx="1.8"/><rect x="4" y="13" width="7" height="7" rx="1.8"/><rect x="13" y="13" width="7" height="7" rx="1.8"/>'],
  chart: ['<path d="M4.5 20v-6h4v6z M10 20V9.5h4V20z M15.5 20V5h4v15z"/>', '<path d="M4.5 20v-6h4v6z M10 20V9.5h4V20z M15.5 20V5h4v15z M3 20h18"/>'],
  tool: ['<rect x="3" y="7" width="18" height="13" rx="2"/>', '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2 M3 13h18 M11 12v2.5h2V12"/>'],
  headset: ['<path d="M4 14h3v5H5a1 1 0 0 1-1-1z M20 14h-3v5h2a1 1 0 0 0 1-1z"/>', '<path d="M4 14v-2a8 8 0 0 1 16 0v2 M4 14h3v5H5a1 1 0 0 1-1-1z M20 14h-3v5h2a1 1 0 0 0 1-1z"/>'],
  doc: ['<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/>', '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z M14 3v5h5 M9 13h6 M9 17h4"/>']
}
const di = (k, s, c, op = 0.18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><g fill="${c}" fill-opacity="${op}">${DI[k][0]}</g><g fill="none" stroke="${c}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${DI[k][1]}</g></svg>`

/* ---------- 테마 ---------- */
const TH = {
  DA: {
    name: 'DA · Horizon (Dark · 블루·틸·코랄)', dark: true, pri: '#2962ff', link: '#2354db',
    hero: 'arc', heroBg: 'linear-gradient(180deg,#020821 0%,#051443 52%,#0a2a8c 100%)', arc: ['#ffffff', '#4f86ff', '#2bd1d6'],
    hue: ['#2962ff', '#0e9fb5', '#ef5f86'], tint: ['#e5ecff', '#d8f5f4', '#ffe4ec'],
    tile: ['linear-gradient(160deg,#17378f 0%,#2962ff 70%,#6d94ff 100%)', 'linear-gradient(160deg,#0b7f9a 0%,#1fb6c9 60%,#8fe6e0 100%)', 'linear-gradient(160deg,#ee6e98 0%,#f99aa8 55%,#ffc89e 100%)'], tileInk: '#fff',
    panel: ['linear-gradient(140deg,#dbe7ff 0%,#a9c4ff 100%)', 'linear-gradient(140deg,#dcf6f4 0%,#9fe0e0 100%)', 'linear-gradient(140deg,#ffe6ee 0%,#ffd2bf 100%)'],
    s24: 'gray', cta: 'arc', whyCard: 'tile'
  },
  DB: {
    name: 'DB · Violet (Dark · 바이올렛·인디고·마젠타)', dark: true, pri: '#6a4cff', link: '#5a3df0',
    hero: 'beam', heroBg: 'linear-gradient(180deg,#07061a 0%,#120c38 60%,#22145e 100%)',
    hue: ['#6a4cff', '#3f63ff', '#c13fd6'], tint: ['#ebe6ff', '#e3e9ff', '#f8e3fb'],
    tile: ['linear-gradient(160deg,#2a1d78 0%,#5b3df5 65%,#9b84ff 100%)', 'linear-gradient(160deg,#1f2f9e 0%,#4364ff 65%,#9fb4ff 100%)', 'linear-gradient(160deg,#7a2399 0%,#c548d8 60%,#ff9ccf 100%)'], tileInk: '#fff',
    panel: ['linear-gradient(140deg,#efeaff 0%,#c9bcff 100%)', 'linear-gradient(140deg,#e9eeff 0%,#bccbff 100%)', 'linear-gradient(140deg,#fbeaf8 0%,#e3c8ff 100%)'],
    s24: 'violet', cta: 'beam', whyCard: 'glass'
  },
  LA: {
    name: 'LA · Pastel (Light · 블루·민트·앰버)', dark: false, pri: '#2962ff', link: '#2354db',
    hero: 'collage', heroBg: 'linear-gradient(180deg,#f2f6ff 0%,#f8faff 70%,#ffffff 100%)',
    hue: ['#2962ff', '#0f9d7a', '#e08a00'], tint: ['#e5ecff', '#dcf6ee', '#fff0d6'],
    tile: ['linear-gradient(160deg,#eef3ff 0%,#ccd9ff 100%)', 'linear-gradient(160deg,#ecfbf6 0%,#bfeedd 100%)', 'linear-gradient(160deg,#fff8ea 0%,#ffe1ad 100%)'], tileInk: '#0b1b47',
    panel: ['linear-gradient(140deg,#f2f6ff 0%,#d3e0ff 100%)', 'linear-gradient(140deg,#effbf7 0%,#c7efe2 100%)', 'linear-gradient(140deg,#fff9ee 0%,#ffe6bf 100%)'],
    s24: 'light', cta: 'light', whyCard: 'stripe'
  },
  LB: {
    name: 'LB · Sky (Light · 블루·스카이·라일락)', dark: false, pri: '#2962ff', link: '#2354db',
    hero: 'softarc', heroBg: 'radial-gradient(1100px 520px at 50% 118%,#cfe0ff 0%,rgba(207,224,255,0) 70%),linear-gradient(180deg,#ffffff 0%,#f3f7ff 100%)', arc: ['#ffffff', '#6d94ff', '#a78bfa'],
    hue: ['#2962ff', '#0b9bd8', '#7c5cf0'], tint: ['#e5ecff', '#dff3fd', '#eee8ff'],
    tile: ['linear-gradient(160deg,#2354db 0%,#4f7dff 60%,#a5bdff 100%)', 'linear-gradient(160deg,#0a8fd1 0%,#38b8f0 60%,#a9e6ff 100%)', 'linear-gradient(160deg,#6a4ae0 0%,#9a7bff 60%,#d6c9ff 100%)'], tileInk: '#fff',
    panel: ['linear-gradient(140deg,#eef4ff 0%,#c9dbff 100%)', 'linear-gradient(140deg,#edf8ff 0%,#c3e9ff 100%)', 'linear-gradient(140deg,#f4f0ff 0%,#dcd0ff 100%)'],
    s24: 'outline', cta: 'softarc', whyCard: 'tile'
  }
}
const LOGOS = ['카카오', '다이소', '코카콜라', 'W컨셉', '현대벤디스', '국가철도공단', '농협정보시스템', 'KB신용정보', '토스모바일']
const LEAD = '기업에 필요한 기술을 하나로, 더 나은 비즈니스를 위한 연결.<br>세금계산서 발행부터 홈택스·계좌·카드 조회, 문자·팩스 발송까지<br>바로빌 API로 완성하세요.'

function page(k) {
  const t = TH[k], H = t.hue
  const btn = (l, kind = 'pri') => `<span class="btn ${kind}">${l}</span>`
  const lnk = l => `<span class="lnk">${l}${ic('arrow', 16)}</span>`
  const chip = (key, i, s = 40) => `<span class="chip" style="width:${s}px;height:${s}px;background:${t.tint[i]}">${di(key, Math.round(s * 0.55), H[i])}</span>`
  const eb = l => `<p class="eb">${l}</p>`
  const acc = items => `<div class="acc">${items.map((x, i) => `<div class="ai${i === 0 ? ' on' : ''}"><div class="ah"><b>${x.t}</b>${ic('chev', 18)}</div>${i === 0 ? `<p>${x.d}</p>` : ''}</div>`).join('')}</div>`

  const heroDark = t.dark
  const gnb = `<header class="gnb${heroDark ? ' dk' : ''}"><div class="wrap gi">${logo(heroDark ? '#fff' : '#0b1b47', 22)}<nav><span>API 소개${ic('chev', 14)}</span><span>API 개발 문서</span><span>요금 안내</span><span>고객지원·리소스${ic('chev', 14)}</span></nav><div class="gr"><span>로그인</span>${btn('테스트 시작하기', heroDark ? 'wh sm' : 'pri sm')}</div></div></header>`

  /* ---------- HERO ---------- */
  const arcSvg = (c, op = 1) => `<svg class="arc" viewBox="0 0 1440 300" preserveAspectRatio="none" fill="none"><defs><linearGradient id="ag${k}" x1="0" x2="1"><stop offset="0" stop-color="${c[2]}" stop-opacity="0"/><stop offset=".25" stop-color="${c[1]}"/><stop offset=".5" stop-color="${c[0]}"/><stop offset=".75" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}" stop-opacity="0"/></linearGradient><radialGradient id="ar${k}" cx=".5" cy="1" r=".6"><stop offset="0" stop-color="${c[1]}" stop-opacity="${0.8 * op}"/><stop offset="1" stop-color="${c[1]}" stop-opacity="0"/></radialGradient></defs><ellipse cx="720" cy="560" rx="900" ry="420" fill="url(#ar${k})"/><path d="M-60 300 C 260 70, 1180 70, 1500 300" stroke="url(#ag${k})" stroke-width="3"/><path d="M-60 300 C 260 70, 1180 70, 1500 300" stroke="url(#ag${k})" stroke-width="18" stroke-opacity=".28"/><path d="M-60 300 C 260 70, 1180 70, 1500 300" stroke="url(#ag${k})" stroke-width="44" stroke-opacity=".10"/></svg>`
  const htext = (center, white) => `<div class="ht${center ? ' c' : ''}"><p class="pill${white ? ' w' : ''}">${C.eyebrow}</p><h1>기술의 연결,<br>더 큰 비즈니스 가치</h1><p class="ld">${LEAD}</p><div class="btns${center ? ' c' : ''}">${btn('테스트 시작하기', white ? 'wh lg' : 'pri lg')}${btn(`견적 문의${ic('arrow', 16)}`, white ? 'ol lg' : 'ghost lg')}</div></div>`
  let hero
  if (t.hero === 'arc') {
    hero = `<section class="hero dk" style="background:${t.heroBg}"><i class="stars"></i>${htext(true, true)}${arcSvg(t.arc)}</section>`
  } else if (t.hero === 'beam') {
    const beams = [[6, '#5b3df5', 0.55], [18, '#9b6bff', 0.45], [30, '#3f63ff', 0.5], [44, '#c548d8', 0.35], [58, '#6a4cff', 0.55], [72, '#3f63ff', 0.4], [86, '#ff7ac0', 0.3]]
    hero = `<section class="hero dk beam" style="background:${t.heroBg}">${beams.map(([x, c, o]) => `<i class="bm" style="left:${x}%;background:linear-gradient(180deg,transparent,${c} 55%,transparent);opacity:${o}"></i>`).join('')}<i class="beam-fade"></i>${htext(true, true)}
      <div class="wrap pchips">${[['receipt', '전자세금계산서'], ['bank', '계좌 통합 조회'], ['chart', '카드 통합 조회'], ['import', '홈택스 수집'], ['doc', '문자·팩스 전송']].map(([key, l]) => `<span>${di(key, 18, '#c9bcff', .25)}${l}</span>`).join('')}</div></section>`
  } else if (t.hero === 'collage') {
    hero = `<section class="hero" style="background:${t.heroBg}"><div class="wrap h66">${htext(false, false)}
      <div class="clg">
        <div class="cc1 card"><div class="ch">${chip('bank', 0, 32)}<b>계좌 통합 조회</b><small>12개 계좌</small></div><p class="cl">가용 자금</p><p class="cv">128,450,000<small>원</small></p><div class="spark"><svg viewBox="0 0 300 54" fill="none"><path d="M0 40 C 40 36, 60 44, 90 30 S 150 20, 180 26 S 240 8, 300 12" stroke="${H[0]}" stroke-width="2.5"/><path d="M0 40 C 40 36, 60 44, 90 30 S 150 20, 180 26 S 240 8, 300 12 V54 H0Z" fill="${H[0]}" fill-opacity=".1"/></svg></div></div>
        <div class="cc2 card"><div class="ch">${chip('chart', 1, 32)}<b>카드 이용</b></div>${[['클라우드 서버', '412,000'], ['사무용품', '38,500'], ['출장 교통비', '126,000']].map(([a, b]) => `<div class="row"><span>${a}</span><b>${b}</b></div>`).join('')}</div>
        <div class="cc3 card"><div class="ch">${chip('import', 2, 32)}<b>홈택스 매입매출</b><em class="ok">수집 완료</em></div><div class="bar"><i style="width:100%"></i></div><small>2026년 11월 · 128건</small></div>
        <div class="cc4 toast">${chip('receipt', 0, 28)}<span><b>세금계산서 발행 완료</b><small>국세청 전송 대기 · 1,100,000원</small></span></div>
      </div></div></section>`
  } else {
    hero = `<section class="hero lt" style="background:${t.heroBg}">${htext(true, false)}${arcSvg(t.arc, .6)}<div class="wrap lstat">${[['SINCE', '2009'], ['REST·SOAP', '13개 API'], ['국세청', '지정 시스템사업자']].map(([a, b]) => `<div><small>${a}</small><b>${b}</b></div>`).join('')}</div></section>`
  }
  const band = `<div class="band" data-band><div class="wrap lgs">${LOGOS.map(l => `<span>${l}</span>`).join('')}</div></div>`

  /* ---------- 02 WHY ---------- */
  const v1 = `<div class="w93"><b>93.3<small>%</small></b><span>2009년 연동 고객 유지율</span></div><svg class="wring" viewBox="0 0 200 200" fill="none"><circle cx="100" cy="100" r="78" stroke="rgba(255,255,255,.25)" stroke-width="26"/><circle cx="100" cy="100" r="78" stroke="#fff" stroke-opacity=".92" stroke-width="26" stroke-dasharray="457 490" transform="rotate(-90 100 100)"/></svg><small class="wf">2026년 11월 조사 기준</small>`
  const v2 = `<div class="wflow"><div class="wn main"><span class="pl">+</span><i style="width:60%"></i><i style="width:40%"></i><div class="cd"><b>POST</b> /tax-invoice</div></div><svg class="wl2" viewBox="0 0 60 120" fill="none"><path d="M0 60 C 30 60, 30 20, 60 20 M0 60 C 30 60, 30 100, 60 100" stroke="#fff" stroke-opacity=".8" stroke-width="1.5"/></svg><div class="wn s1"><span class="dt"></span>OpenAPI · MCP</div><div class="wn s2"><span class="dt"></span>REST · SOAP</div></div>`
  const v3 = `<div class="wcmp"><p>기본료 · 도입비 · 유지보수비 0원</p>${[['바로빌', 28, 1], ['A사', 57], ['B사', 100]].map(([n, w, me]) => `<div class="r${me ? ' me' : ''}"><span>${n}</span><i style="width:${w}%"></i>${me ? '<em>0원</em>' : ''}</div>`).join('')}</div>`
  const vis = [v1, v2, v3]
  const keys = ['shield', 'code', 'coin']
  const whyCards = C.why.map((w, i) => {
    if (t.whyCard === 'stripe') return `<div class="wc st"><div class="sv" style="background:${t.tile[i]}">${vis[i]}</div><div class="sb">${chip(keys[i], i, 36)}<b>${w.t}</b><p>${w.d}</p></div></div>`
    return `<div class="wc"><div class="tl ${t.whyCard}" style="background:${t.tile[i]}"><div class="tt">${t.whyCard === 'glass' ? `<span class="gchip">${di(keys[i], 20, '#fff', .3)}</span>` : ''}<b>${w.t}</b></div>${vis[i]}</div><p class="wd">${w.d}</p></div>`
  }).join('')
  const why = `<section class="sec why"><div class="wrap"><div class="hd sp"><div>${eb('WHY BAROBILL')}<h2>기업이 원하는 API, 바로빌을<br>선택하는 이유 3가지</h2></div><p class="ld">바로빌은 2009년부터 쌓아 온 운영 노하우,<br>빠르고 간편한 연동, 합리적인 단가로 선택받습니다.</p></div><div class="wg ${t.whyCard}">${whyCards}</div></div></section>`

  /* ---------- 02-1 / 02-2 / 02-3 ---------- */
  const p21 = `<div class="pn" style="background:${t.panel[0]}"><div class="gc top">${chip('cloud', 0, 44)}<span><b>AWS 서울 리전 운영</b><small>VPC 내부망 · 보안 그룹 접근 통제</small></span></div><svg class="cn" viewBox="0 0 520 90" fill="none"><path d="M260 0 V45 M84 90 V45 H436 V90 M260 45 V90" stroke="${H[0]}" stroke-opacity=".55" stroke-width="1.5"/><circle cx="260" cy="45" r="4" fill="${H[0]}"/></svg><div class="g3">${[['split', '트래픽 분산 처리', '로드밸런서 분산'], ['monitor', '실시간 모니터링', 'APM 실시간 알림'], ['db', '자동 백업', 'DB 정기 자동 백업']].map(([key, a, b]) => `<div class="gc">${chip(key, 0, 36)}<b>${a}</b><small>${b}</small></div>`).join('')}</div></div>`
  const p22 = `<div class="pn" style="background:${t.panel[1]}"><div class="dw gcw"><div class="dbar"><span class="dots"><i></i><i></i><i></i></span>${logo('#0b1b47', 11)}<span class="aib" style="background:${H[1]}">${ic('sparkle', 11, '#fff')}AI로 열기</span></div><div class="dbody"><div class="dnav">${['시작하기', '인증', '현금영수증 발행', '세금계산서', '오류 코드'].map((n, i) => `<span class="${i === 2 ? 'on' : ''}" ${i === 2 ? `style="background:${t.tint[1]};color:${H[1]}"` : ''}>${n}</span>`).join('')}</div><div class="dmain"><b>현금영수증 발행</b><div class="tabs">${['Java', 'Node.js', 'Python'].map((l, i) => `<span class="${i === 1 ? 'on' : ''}">${l}</span>`).join('')}</div><pre><span class="cm">// 18개 언어 예제 코드 제공</span>\n<span class="kw">const</span> res = <span class="kw">await</span> barobill\n  .cashReceipt.issue(payload)</pre></div></div></div>
    <div class="term"><p><span class="pr" style="color:${H[1] === '#0e9fb5' ? '#5fe0e6' : '#9fc0ff'}">&gt;</span> 바로빌 현금영수증 발행 연동 코드 작성해 줘</p><p class="mu">· llms.txt에서 관련 문서를 찾았습니다</p><p class="mu">· 현금영수증 문서(.md)를 읽었습니다</p><p class="okk">✓ 코드 작성 완료</p></div>
    <div class="qn gc">${chip('headset', 1, 32)}<span><b>“빠르게 도입하고 운영 전환할 수 있는 서비스”</b><small>주식회사 지구하다 · 2026년 10월 연동 경험 설문</small></span></div></div>`
  const p23 = `<div class="pn" style="background:${t.panel[2]}"><div class="gc svc"><b>바로빌을 선택한 이유</b>${[['단가', 100], ['개발 환경', 50], ['서비스 범위', 17]].map(([r, w], i) => `<div class="svr"><span><em style="${i === 0 ? `background:${H[2]};color:#fff` : ''}">${i + 1}</em>${r}</span><i><s style="width:${w}%;background:${i === 0 ? H[2] : '#c9d2e3'}"></s></i></div>`).join('')}<small>2026년 10월 연동 경험 설문</small></div><div class="gc zero"><b style="color:${H[2]}">0<small>원</small></b><div>${['월 기본료', '연동비', '도입비', '유지보수비', '기술지원비'].map(x => `<span style="background:${t.tint[2]}">${x}</span>`).join('')}</div></div></div>`
  const feat = (cls, l, h, lead, items, panel, extra) => `<section class="sec feat ${cls}"><div class="wrap g75"><div>${panel}</div><div class="ft">${eb(l)}<h2>${h}</h2><p class="ld">${lead}</p>${acc(items)}${extra}</div></div></section>`
  const s21 = feat('s21', '01 운영 안정성', '연동 후, 운영은<br>바로빌이 함께 합니다', '매달 약 700만 건을 처리하는 엔진을 그대로 연동하세요. 서버·장애 대응·백업과 정책 변화 대응까지 바로빌이 맡습니다.', C.pillars, p21, '')
  const s22 = feat('s22', '02 연동 편의성', 'AI로 더 빠르게,<br>기술지원은 확실하게', 'AI 도구를 쓰든, 직접 개발하든 바로빌 문서 하나로 막힘없이 연동할 수 있습니다.', C.dev, p22, `<p class="note">${di('headset', 18, H[1])} 연동 중 막히면 전담 엔지니어가 1:1로 도와드립니다.</p>${lnk('API 개발 문서 보기')}`)
  const s23 = feat('s23', '03 비용 경쟁력', '도입 비용은 ZERO<br>운영은 경제적으로', '합리적인 이용 단가는 물론, 별도의 도입비·유지보수비·기술지원비도 없습니다.', C.cost, p23, `<p class="note">파트너 등록 후 콘솔에서 단가를 확인할 수 있습니다.</p>${lnk('요금 안내 보기')}`)

  /* ---------- 02-4 ---------- */
  const s24 = `<section class="sec s24 ${t.s24}"><div class="wrap"><div class="hd sp"><div>${eb('시작도 간단하게')}<h2>테스트부터 운영까지,<br>간편하게 바로 시작하세요</h2></div><p class="ld">파트너 등록하면 테스트·운영 인증키가 바로 발급됩니다.<br>연동 상담이 필요하시면 운영팀이 신속하게 도와드립니다.</p></div>
    <ol class="stp">${C.steps.map((s, i) => `<li><div class="sh">${t.s24 === 'violet' ? `<span class="gchip">${di(s.k, 22, '#fff', .3)}</span>` : chip(s.k, i, 48)}<span class="sn">STEP ${i + 1}</span></div><b>${s.t}</b><p>${s.d}</p></li>`).join('')}</ol>
    <div class="btns c">${btn('테스트 시작하기', t.s24 === 'violet' ? 'wh lg' : 'pri lg')}${btn(`연동 상담${ic('arrow', 16)}`, t.s24 === 'violet' ? 'ol lg' : 'ghost lg')}</div></div></section>`

  /* ---------- 03 ---------- */
  let n = 0
  const s03 = `<section class="sec s03"><div class="wrap">${eb('상황별 솔루션')}<h2 class="h2">우리 회사에 필요한 API, 업무 목적에 맞게 선택하세요</h2>
    ${C.sol.map(g => `<h3>${g.g}</h3><div class="sg3">${g.items.map(s => { const i = n++ % 3; return `<div class="pc">${chip(s.k, i, 44)}<b>${s.t}</b><p>${s.d}</p><div class="chp">${s.chips.map(c => `<span>${c}</span>`).join('')}</div><span class="pl2">${s.l}${ic('arrow', 15)}</span></div>` }).join('')}</div>`).join('')}</div></section>`

  /* ---------- 04 ---------- */
  const c0 = C.cases[0]
  const s04 = `<section class="sec s04"><div class="wrap"><div class="c">${eb('고객 사례')}<h2 class="h2">고객이 직접 경험한 효과를<br>도입 사례로 확인하세요</h2></div>
    <div class="cg"><div class="fc"><div class="ph" data-photo style="background:${t.panel[0]}"><span>W CONCEPT</span></div><div class="fb"><p>${c0.q}</p><div class="who"><b>${c0.c}</b><span>${c0.i} · 도입 시기 ${c0.y}</span></div><div class="tg"><em style="background:${t.tint[0]};color:${H[0]}">전자세금계산서</em><em style="background:${t.tint[1]};color:${H[1]}">휴폐업조회</em></div></div></div>
    <div class="sm2">${C.cases.slice(1).map((c, i) => `<div class="qc"><svg width="28" height="22" viewBox="0 0 28 22"><path d="M0 22V12C0 5 4 1 11 0l1 3c-4 1-6 4-6 8h5v11zm16 0V12c0-7 4-11 11-12l1 3c-4 1-6 4-6 8h5v11z" fill="${H[i + 1]}" fill-opacity=".35"/></svg><p>${c.q}</p><div class="who"><b>${c.c}</b><span>${c.i} · 도입 시기 ${c.y}</span></div></div>`).join('')}</div></div>
    <div class="c mt40">${lnk('고객사 레퍼런스 더보기')}</div></div></section>`

  /* ---------- 05 ---------- */
  const s05 = `<section class="sec s05"><div class="wrap g45"><div>${eb('자주 묻는 질문')}<h2 class="h2">시작하기 전에<br>많이 묻는 것</h2><div class="mt24">${lnk('질문 전체 보기')}</div></div>
    <div class="fq">${C.faq.map(([q, a], i) => `<div class="${i === 0 ? 'on' : ''}"><div class="ah"><b>${q}</b><span class="pm">${ic('plus', 16)}</span></div>${a ? `<p>${a}</p>` : ''}</div>`).join('')}</div></div></section>`

  /* ---------- 06 ---------- */
  let ctaIn = `<h2>바로빌 API<br>지금 무료로 시작하세요</h2><div class="btns c">BTN</div><p class="cs">문서부터 보고 싶다면 <u>API 개발 문서</u></p>`
  let s06
  if (t.cta === 'arc') s06 = `<section class="cta dk" style="background:linear-gradient(180deg,#020821,#051443)">${arcSvg(t.arc)}<div class="wrap ci">${ctaIn.replace('BTN', btn('바로 시작하기', 'wh lg') + btn('문의하기', 'ol lg') + btn('소개자료 요청하기', 'ol lg'))}</div></section>`
  else if (t.cta === 'beam') s06 = `<section class="cta dk beam" style="background:linear-gradient(180deg,#120c38,#07061a)">${[[12, '#5b3df5'], [32, '#c548d8'], [52, '#3f63ff'], [72, '#9b6bff'], [90, '#ff7ac0']].map(([x, c]) => `<i class="bm" style="left:${x}%;background:linear-gradient(180deg,transparent,${c},transparent);opacity:.4"></i>`).join('')}<div class="wrap ci">${ctaIn.replace('BTN', btn('바로 시작하기', 'wh lg') + btn('문의하기', 'ol lg') + btn('소개자료 요청하기', 'ol lg'))}</div></section>`
  else if (t.cta === 'light') s06 = `<section class="cta"><div class="wrap"><div class="cbox" style="background:linear-gradient(120deg,#eef3ff 0%,#e5f8f1 55%,#fff4e0 100%)"><span class="sym">${symbol(220)}</span><div class="ci">${ctaIn.replace('BTN', btn('바로 시작하기', 'pri lg') + btn('문의하기', 'ghost lg') + btn('소개자료 요청하기', 'ghost lg'))}</div></div></div></section>`
  else s06 = `<section class="cta"><div class="wrap"><div class="cbox lbx" style="background:linear-gradient(180deg,#f3f7ff,#e3ecff)">${arcSvg(t.arc, .5)}<div class="ci">${ctaIn.replace('BTN', btn('바로 시작하기', 'pri lg') + btn('문의하기', 'ghost lg') + btn('소개자료 요청하기', 'ghost lg'))}</div></div></div></section>`

  /* ---------- 푸터 ---------- */
  const site = [['상황별 솔루션', ['회계·경비 데이터 수집', '매출증빙 발행', '입금 확인·정산', 'SaaS·플랫폼에 탑재', '재판매로 수익화', 'SI·외주 구축']], ['개발자 문서', ['REST API 가이드', 'REST API 레퍼런스', 'SOAP API 가이드', 'SOAP API 레퍼런스', '오류코드 조회', '샘플 다운로드']]]
  const foot = `<footer><div class="wrap"><div class="f5">${C.products.map(([g, its]) => `<div><b>${g}</b>${its.map(x => `<span>${x}</span>`).join('')}</div>`).join('')}${site.map(([g, its]) => `<div><b>${g}</b>${its.map(x => `<span>${x}</span>`).join('')}</div>`).join('')}</div>
    <div class="fco"><div>${logo('#0b1b47', 20)}<p>(주)케이넷 · 대표 이천호 · 사업자등록번호 416-81-38772 · 통신판매업신고 제2010-75호<br>광주광역시 북구 첨단과기로208번길 43-22, B1901~1903</p><small>국세청 지정 시스템사업자(41000022) · 전자세금계산서 표준인증(v3.0) · © 2026 BAROBILL (KNET Co., Ltd.)</small></div><div class="ccx"><small>고객센터</small><b>1544-9256</b><span>평일 09:00~18:00 (점심 12:00~13:00)</span></div></div></div></footer>`

  return `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=1440"><title>Main v8 ${t.name}</title><style>${css(k, t)}</style></head><body>${gnb}${hero}${band}${why}${s21}${s22}${s23}${s24}${s03}${s04}${s05}${s06}${foot}</body></html>`
}

function css(k, t) {
  const H = t.hue
  return `@font-face{font-family:Pretendard;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0}body{width:1440px;font-family:Pretendard,sans-serif;background:#fff;color:#0b1b47;-webkit-font-smoothing:antialiased;letter-spacing:-.01em}
ol{list-style:none}svg{display:block;flex-shrink:0}pre{font-family:'JetBrains Mono',monospace}
.wrap{width:1216px;margin:0 auto;position:relative}.c{text-align:center}.mt40{margin-top:40px}.mt24{margin-top:24px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:44px;padding:0 20px;border-radius:8px;font-size:15px;font-weight:700;white-space:nowrap}.btn.sm{height:36px;padding:0 14px;font-size:14px}.btn.lg{height:50px;padding:0 24px;font-size:16px}
.btn.pri{background:${t.pri};color:#fff}.btn.wh{background:#fff;color:#0b1b47}.btn.ol{border:1px solid rgba(255,255,255,.55);color:#fff}.btn.ghost{background:#fff;border:1px solid #dfe4ee;color:#0b1b47}
.btns{display:flex;gap:10px;margin-top:36px}.btns.c{justify-content:center}.lnk{display:inline-flex;align-items:center;gap:6px;font-size:15px;font-weight:700;color:${t.link}}
.chip{display:inline-flex;align-items:center;justify-content:center;border-radius:10px;flex-shrink:0}.gchip{width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center;border-radius:10px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.28)}
.eb{font-size:14px;font-weight:700;color:${t.link}}h2,.h2{font-size:32px;line-height:42px;font-weight:700;letter-spacing:-.02em;margin-top:12px}.ld{font-size:17px;line-height:28px;color:#4a5878}
.sec{padding:112px 0}.hd.sp{display:flex;justify-content:space-between;align-items:flex-end}.hd.sp .ld{text-align:right;font-size:16px;line-height:26px}
/* GNB */
.gnb{height:64px;background:#fff;border-bottom:1px solid #eef1f6}.gnb.dk{background:#020821;border-color:rgba(255,255,255,.08)}.gi{height:64px;display:flex;align-items:center}.gi nav{display:flex;gap:32px;margin-left:56px;font-size:15px;font-weight:600;color:#33415f}.gnb.dk nav,.gnb.dk .gr{color:rgba(255,255,255,.82)}.gi nav span{display:flex;align-items:center;gap:4px}.gr{margin-left:auto;display:flex;align-items:center;gap:20px;font-size:14px;font-weight:600;color:#33415f}
/* HERO */
.hero{position:relative;overflow:hidden;height:672px}.hero .ht.c{position:relative;z-index:2;padding-top:104px;text-align:center}.hero h1{font-size:48px;line-height:62px;font-weight:700;letter-spacing:-.025em;margin-top:22px}.hero .ld{font-size:17px;line-height:28px;margin-top:20px}.hero.dk{color:#fff}.hero.dk .ld{color:rgba(255,255,255,.78)}
.pill{display:inline-flex;align-items:center;height:30px;padding:0 14px;border-radius:999px;font-size:13px;font-weight:700;background:${t.tint[0]};color:${t.link}}.pill.w{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);color:#fff}
.arc{position:absolute;left:0;bottom:0;width:100%;height:300px}
.stars{position:absolute;inset:0;background-image:radial-gradient(1px 1px at 12% 22%,#fff,transparent),radial-gradient(1px 1px at 28% 60%,rgba(255,255,255,.7),transparent),radial-gradient(1px 1px at 66% 18%,#fff,transparent),radial-gradient(1px 1px at 82% 48%,rgba(255,255,255,.6),transparent),radial-gradient(1px 1px at 46% 36%,rgba(255,255,255,.5),transparent),radial-gradient(1px 1px at 92% 14%,#fff,transparent);opacity:.6}
.beam .bm{position:absolute;top:-10%;width:110px;height:120%;filter:blur(34px);transform:skewX(-12deg)}.beam-fade{position:absolute;inset:auto 0 0 0;height:220px;background:linear-gradient(180deg,transparent,#22145e)}
.pchips{position:absolute;left:112px;bottom:56px;display:flex;justify-content:center;gap:12px;z-index:2}.pchips span{display:flex;align-items:center;gap:8px;height:44px;padding:0 18px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);color:#fff;font-size:14px;font-weight:600}
.h66{display:grid;grid-template-columns:540px 1fr;gap:56px;align-items:center;height:672px}
.clg{position:relative;height:460px}.card,.toast{position:absolute;background:#fff;border-radius:12px;border:1px solid #e6ecf7;box-shadow:0 1px 2px rgba(16,24,40,.04),0 18px 40px rgba(23,55,143,.10);padding:20px}
.ch{display:flex;align-items:center;gap:10px;margin-bottom:14px}.ch b{font-size:14px}.ch small,.ch em{margin-left:auto;font-style:normal;font-size:12px;font-weight:700;color:#7a86a3}.ok{color:${H[1]}!important;background:${t.tint[1]};padding:3px 8px;border-radius:999px}
.cc1{left:0;top:20px;width:360px}.cl{font-size:12px;color:#7a86a3}.cv{font-size:28px;font-weight:800;letter-spacing:-.02em}.cv small{font-size:15px;margin-left:2px}.spark svg{width:100%;height:54px;margin-top:8px}
.cc2{right:0;top:0;width:250px}.row{display:flex;justify-content:space-between;font-size:13px;line-height:30px;color:#4a5878}.row b{color:#0b1b47}
.cc3{right:0;top:236px;width:300px}.bar{height:8px;border-radius:4px;background:#eef1f6}.bar i{display:block;height:8px;border-radius:4px;background:${H[2]}}.cc3 small{display:block;margin-top:8px;font-size:12px;color:#7a86a3}
.cc4{left:20px;top:356px;display:flex;align-items:center;gap:12px;padding:14px 18px;width:330px}.cc4 b{display:block;font-size:14px}.cc4 small{font-size:12px;color:#7a86a3}
.lt .ht.c{padding-top:96px}.lstat{position:absolute;left:112px;bottom:48px;display:flex;justify-content:center;gap:72px;z-index:2}.lstat div{text-align:center}.lstat small{display:block;font-size:12px;font-weight:700;color:#7a86a3;letter-spacing:.04em}.lstat b{font-size:20px;font-weight:800}
.band{height:76px;display:flex;align-items:center;border-bottom:1px solid #eef1f6;background:#fff}.lgs{display:flex;justify-content:space-between}.lgs span{font-size:16px;font-weight:800;color:#a4adbf}
/* WHY */
.wg{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:48px}
.tl{position:relative;overflow:hidden;height:320px;border-radius:12px;padding:28px 30px;color:${t.tileInk}}.tt{display:flex;align-items:center;gap:12px}.tt b{font-size:20px;font-weight:700}.wd{margin-top:20px;font-size:15px;line-height:25px;color:#4a5878}
.w93{margin-top:28px}.w93 b{font-size:48px;line-height:56px;font-weight:800;letter-spacing:-.03em}.w93 b small{font-size:24px}.w93 span{display:block;font-size:15px;opacity:.9}.wring{position:absolute;right:-40px;bottom:-70px;width:240px;height:240px}.wf{position:absolute;left:30px;bottom:24px;font-size:12px;opacity:.75}
.wflow{position:relative;height:180px;margin-top:28px}.wn{position:absolute;background:#fff;border-radius:10px;box-shadow:0 12px 28px rgba(11,27,71,.16);color:#0b1b47;font-size:12px;font-weight:700}.wn.main{left:0;top:30px;width:170px;padding:14px}.wn.main i{display:block;height:6px;border-radius:3px;background:#dfe6f5;margin:6px 0 0 26px}.pl{position:absolute;left:12px;top:12px;width:18px;height:18px;border-radius:50%;background:${H[1]};color:#fff;font-size:12px;display:flex;align-items:center;justify-content:center}.cd{margin-top:12px;font-family:'JetBrains Mono',monospace;font-size:11px;padding:6px 8px;border-radius:6px;background:#f3f6fb}.cd b{color:${H[1]}}
.wl2{position:absolute;left:170px;top:30px;width:60px;height:120px}.wn.s1,.wn.s2{left:230px;width:140px;padding:12px 12px;display:flex;align-items:center;gap:8px}.wn.s1{top:26px}.wn.s2{top:106px}.dt{width:8px;height:8px;border-radius:50%;background:${H[1]}}
.wcmp{position:absolute;left:30px;right:-10px;bottom:-10px;top:96px;background:#fff;border-radius:12px 0 0 0;padding:22px 24px;color:#0b1b47;box-shadow:0 -6px 30px rgba(0,0,0,.08)}.wcmp p{font-size:12px;color:#7a86a3;margin-bottom:14px}.wcmp .r{display:grid;grid-template-columns:52px 1fr 40px;align-items:center;font-size:12px;font-weight:700;margin-top:12px}.wcmp i{display:block;height:20px;border-radius:4px;background:#e8eef9}.wcmp .me i{background:${H[2]}}.wcmp .me span,.wcmp em{color:${H[2]};font-style:normal;padding-left:8px}
.glass .wn,.glass .wcmp{background:rgba(255,255,255,.94)}.tl.glass{border:1px solid rgba(255,255,255,.18)}
/* WHY stripe (LA) */
.wc.st{border:1px solid #e6ecf7;border-radius:12px;overflow:hidden;background:#fff}.wc.st .sv{position:relative;height:270px;overflow:hidden;padding:24px 28px;color:#0b1b47}.wc.st .sb{padding:24px 28px 28px}.wc.st .sb b{display:block;font-size:20px;margin-top:14px}.wc.st .sb p{font-size:15px;line-height:25px;color:#4a5878;margin-top:8px}
.st .w93{margin-top:4px}.st .wring circle:first-child{stroke:rgba(41,98,255,.15)}.st .wring circle:last-child{stroke:${H[0]}}.st .wflow{margin-top:20px}.st .wl2 path{stroke:${H[1]}}.st .wcmp{top:70px;box-shadow:0 -6px 24px rgba(11,27,71,.08)}.st .wf{left:28px}
/* FEAT */
.g75{display:grid;grid-template-columns:600px 1fr;gap:96px;align-items:center}.ft h2{margin-top:12px}.ft .ld{margin-top:16px;font-size:16px;line-height:26px}
.acc{margin-top:28px;border-top:1px solid #e6ebf3}.ai{border-bottom:1px solid #e6ebf3;padding:18px 0}.ah{display:flex;justify-content:space-between;align-items:center;gap:12px}.ai .ah b{font-size:16px}.ai.on svg{transform:rotate(180deg)}.ai p{font-size:14px;line-height:23px;color:#5b6883;margin-top:8px}.note{display:flex;align-items:center;gap:8px;font-size:14px;color:#6b7690;margin:22px 0 12px}
.pn{position:relative;height:540px;border-radius:16px;overflow:hidden;padding:56px 48px}
.gc{background:rgba(255,255,255,.88);border:1px solid rgba(255,255,255,.9);border-radius:12px;box-shadow:0 12px 32px rgba(11,27,71,.10)}
.gc.top{display:flex;align-items:center;gap:14px;width:340px;margin:24px auto 0;padding:20px 22px}.gc.top b{display:block;font-size:17px}.gc small{display:block;font-size:13px;color:#5b6883;margin-top:2px}
.cn{display:block;width:420px;height:72px;margin:0 auto}.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.g3 .gc{padding:20px 18px}.g3 .gc b{display:block;font-size:15px;margin-top:14px}
.dw{border-radius:12px;overflow:hidden;width:440px}.dbar{display:flex;align-items:center;gap:10px;height:36px;padding:0 14px;border-bottom:1px solid #eef1f6}.dots{display:flex;gap:5px;margin-right:4px}.dots i{width:8px;height:8px;border-radius:50%;background:#dfe4ee}.aib{margin-left:auto;display:flex;align-items:center;gap:4px;font-size:11px;font-weight:700;color:#fff;padding:4px 8px;border-radius:5px}
.dbody{display:grid;grid-template-columns:128px 1fr;height:224px}.dnav{padding:14px 10px;background:#f7f9fc;display:flex;flex-direction:column;gap:2px}.dnav span{font-size:12px;padding:7px 10px;border-radius:6px;color:#5b6883}.dnav .on{font-weight:700}.dmain{padding:16px}.dmain b{font-size:16px}.tabs{display:flex;gap:4px;margin:12px 0}.tabs span{font-size:11px;font-weight:600;padding:5px 9px;border-radius:5px;color:#5b6883}.tabs .on{background:#0b1b47;color:#fff}.dmain pre{font-size:11px;line-height:19px;padding:12px;border-radius:8px;background:#0b1b47;color:#d8e2ff}.cm{color:#7d8bb0}.kw{color:#9fc0ff}
.term{position:absolute;right:40px;top:220px;width:330px;padding:16px 18px;border-radius:12px;background:#0b1b47;color:#eef2ff;font-family:'JetBrains Mono',monospace;font-size:11.5px;line-height:21px;box-shadow:0 20px 44px rgba(11,27,71,.3)}.mu{color:#8e9bc0}.okk{color:#6ee7b7}.pr{margin-right:6px}
.qn{position:absolute;left:48px;right:48px;bottom:40px;display:flex;align-items:center;gap:12px;padding:16px 18px}.qn b{font-size:14px}
.svc{padding:28px;width:300px}.svc>b{font-size:16px}.svr{margin-top:18px}.svr span{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700}.svr em{font-style:normal;width:20px;height:20px;border-radius:50%;background:#eef1f6;display:flex;align-items:center;justify-content:center;font-size:11px}.svr i{display:block;height:8px;border-radius:4px;background:#eef1f6;margin-top:8px}.svr s{display:block;height:8px;border-radius:4px}.svc small{display:block;margin-top:20px;font-size:12px;color:#7a86a3}
.zero{position:absolute;right:40px;bottom:56px;width:260px;padding:24px}.zero b{font-size:56px;line-height:60px;font-weight:800;letter-spacing:-.03em}.zero b small{display:inline;font-size:22px;margin-left:2px;color:inherit}.zero div{display:flex;flex-wrap:wrap;gap:6px;margin-top:14px}.zero span{font-size:12px;font-weight:700;padding:4px 9px;border-radius:999px;color:#33415f}
/* STEPS */
.s24.gray{background:#f7f8fa}.s24.light{background:linear-gradient(180deg,#f3f7ff,#fff)}.s24.outline{background:#fff}.s24.violet{background:linear-gradient(160deg,#1b1250 0%,#3a23a8 60%,#5b3df5 100%);color:#fff}.s24.violet .eb{color:#c9bcff}.s24.violet .ld{color:rgba(255,255,255,.75)}
.stp{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:48px}.stp li{padding:32px 30px;border-radius:12px;background:#fff;box-shadow:0 1px 2px rgba(16,24,40,.04),0 8px 24px rgba(11,27,71,.05)}.sh{display:flex;align-items:center;justify-content:space-between;margin-bottom:22px}.sn{font-size:12px;font-weight:800;letter-spacing:.06em;color:#9aa5bd}.stp b{font-size:19px;line-height:28px}.stp p{font-size:15px;line-height:25px;color:#5b6883;margin-top:8px}
.outline .stp li{box-shadow:none;border:1px solid #dfe7f7;background:linear-gradient(180deg,#fff,#f6f9ff)}.violet .stp li{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);box-shadow:none}.violet .stp p{color:rgba(255,255,255,.72)}.violet .sn{color:#c9bcff}
/* SOL */
.s03 h3{font-size:18px;font-weight:700;color:#33415f;margin:44px 0 16px}.sg3{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}.pc{padding:28px;border-radius:12px;border:1px solid #e6ebf3;background:#fff;display:flex;flex-direction:column;min-height:256px}.pc b{font-size:18px;line-height:27px;margin-top:22px}.pc p{font-size:14px;line-height:23px;color:#5b6883;margin-top:6px}.chp{display:flex;gap:6px;margin-top:14px;flex:1;align-items:flex-start}.chp span{font-size:12px;font-weight:600;padding:4px 9px;border-radius:5px;background:#f2f4f8;color:#4a5878}.pl2{display:flex;align-items:center;gap:6px;font-size:14px;font-weight:700;color:${t.link};margin-top:16px}
/* CASES */
.cg{display:grid;grid-template-columns:1fr 392px;gap:24px;margin-top:48px}.fc{border-radius:12px;overflow:hidden;border:1px solid #e6ebf3;background:#fff}.ph{height:300px;display:flex;align-items:center;justify-content:center}.ph span{font-size:28px;font-weight:900;color:rgba(11,27,71,.5)}.fb{padding:28px 32px}.fb p{font-size:17px;line-height:28px;font-weight:600}.who{margin-top:16px}.who b{font-size:15px;display:block}.who span{font-size:13px;color:#7a86a3}.tg{display:flex;gap:6px;margin-top:14px}.tg em{font-style:normal;font-size:12px;font-weight:700;padding:4px 10px;border-radius:5px}
.sm2{display:flex;flex-direction:column;gap:24px}.qc{flex:1;padding:28px;border-radius:12px;border:1px solid #e6ebf3;background:#fff}.qc p{font-size:15px;line-height:25px;margin-top:14px}
/* FAQ */
.s05{background:#f7f8fa}.g45{display:grid;grid-template-columns:400px 1fr;gap:72px}.fq{display:flex;flex-direction:column;gap:10px}.fq>div{background:#fff;border-radius:12px;border:1px solid #e6ebf3;padding:22px 26px}.fq .ah b{font-size:16px}.pm{width:28px;height:28px;border-radius:50%;background:#f2f4f8;display:flex;align-items:center;justify-content:center}.fq .on .pm{background:${t.tint[0]};color:${H[0]}}.fq .on .pm svg{transform:rotate(45deg)}.fq p{font-size:14px;line-height:24px;color:#5b6883;margin-top:10px;padding-right:40px}
/* CTA */
.cta{position:relative;overflow:hidden}.cta.dk{color:#fff;padding:120px 0 150px}.cta.dk .arc{height:240px}.ci{position:relative;z-index:2;text-align:center}.ci h2{font-size:40px;line-height:52px;font-weight:700;margin:0}.cs{margin-top:24px;font-size:14px;opacity:.75}.cs u{font-weight:700}
.cta:not(.dk){padding:112px 0}.cbox{position:relative;overflow:hidden;border-radius:16px;padding:88px 0}.sym{position:absolute;right:-30px;top:-40px;opacity:.12}.lbx .arc{height:220px}
.beam.cta .bm{position:absolute;top:-10%;width:120px;height:120%;filter:blur(40px);transform:skewX(-12deg)}
/* FOOTER */
footer{background:#f7f8fa;padding:64px 0 48px;color:#5b6883;border-top:1px solid #eef1f6}.f5{display:grid;grid-template-columns:repeat(5,1fr);gap:24px}.f5 b{display:block;font-size:14px;color:#0b1b47;margin-bottom:10px}.f5 span{display:block;font-size:13px;line-height:30px;white-space:nowrap}.fco{display:flex;justify-content:space-between;align-items:flex-end;margin-top:48px;padding-top:32px;border-top:1px solid #e6ebf3}.fco p{font-size:13px;line-height:22px;margin-top:16px}.fco small{display:block;font-size:12px;color:#8a94ab;margin-top:8px}.ccx{text-align:right}.ccx small{font-size:12px;font-weight:700}.ccx b{display:block;font-size:28px;line-height:36px;color:#0b1b47;font-weight:800}.ccx span{font-size:13px}
`
}

mkdirSync(resolve(here, 'out'), { recursive: true })
for (const k of Object.keys(TH)) {
  const html = page(k)
  writeFileSync(resolve(here, `out/main-v8-${k}.html`), html)
  console.log(`out/main-v8-${k}.html`, (html.length / 1024).toFixed(0) + 'KB')
}
