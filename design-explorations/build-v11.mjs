#!/usr/bin/env node
/**
 * 메인 시안 v11 — 컨셉 B "Connect" (와이어프레임 B판 구조)
 *  컨셉 B: 연동 편의성 · 혁신성 · 앞서나감 · 빠름 / 메인 선명한 블루 · 보조 청록·아쿠아
 *  B판 구조: 히어로 6:6 + 연결 도식 → 정지 로고 2줄(회색조) → WHY 3(아이콘) → 02-1 숫자 칸 3 + 근거 칸 4
 *           → 02-2 점선 칸 3 + 근거 칸 3 + 지원 안내 → 02-3 점선 칸 2 + 단가 안내 → 02-4 절차 → 03 카드(아이콘)
 *           → 04 큰 인용 + 고객사 탭 → 05 FAQ → 06 CTA → 푸터
 * 사용: node build-v11.mjs (단독 HTML) · BRIEF=<dir> node build-v11.mjs (브리핑 사이트용)
 */
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { C, ic, logo, symbol } from './lib.mjs'
import { FAQ, fontFace, RT_CSS, RT_JS, drawer } from './brief-lib.mjs'
const here = dirname(fileURLToPath(import.meta.url))
const BRIEF = process.env.BRIEF

const v8 = readFileSync(resolve(here, 'build-v8.mjs'), 'utf8')
const DI = new Function('return ' + v8.slice(v8.indexOf('const DI = {') + 11, v8.indexOf('\n}\n', v8.indexOf('const DI = {')) + 2))()
const di = (k, s, c, op = 0.2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><g fill="${c}" fill-opacity="${op}">${DI[k][0]}</g><g fill="none" stroke="${c}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${DI[k][1]}</g></svg>`

const B = '#2962ff', AQ = '#06b6d4', TE = '#0ea5a4'
const HU = [B, AQ, TE]
const btn = (l, k = 'pri', s = '') => `<a href="#" class="btn ${k} ${s}">${l}</a>`
const chip = (k, i, s = 44) => `<span class="chip c${i % 3}" style="width:${s}px;height:${s}px">${di(k, Math.round(s * .54), HU[i % 3])}</span>`
const head = (eb, t, d, cls = '') => `<div class="hd ${cls}" data-rv>${eb ? `<p class="eb">${eb}</p>` : ''}<h2>${t}</h2>${d ? `<p class="sub">${d}</p>` : ''}</div>`
const arrow = ic('arrow', 15)

/* GNB */
const gnb = `<header class="gnb"><div class="wrap gi"><a href="#" aria-label="바로빌 개발자센터">${logo('#0b1b47', 19)}</a><nav>${['API 소개', 'API 개발 문서', '요금 안내', '고객지원·리소스'].map(n => `<a href="#">${n}</a>`).join('')}</nav><div class="gr"><a href="#" class="lg-in">로그인</a>${btn('테스트 시작하기', 'pri', 'sm')}<button type="button" class="hb" aria-label="메뉴 열기"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0b1b47" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div></div></header>${drawer(logo('#0b1b47', 16), btn('테스트 시작하기', 'pri', 'lg'))}`

/* HERO 6:6 + 연결 도식 */
const R = [['국세청 · 홈택스', 'receipt', '세금계산서 · 매입매출'], ['은행', 'bank', '계좌 통합 조회'], ['카드사', 'chart', '카드 통합 조회'], ['통신사 · 카카오', 'doc', '문자 · 알림톡'], ['팩스망', 'import', '팩스 전송']]
const hero = `<section class="hero"><i class="grid"></i><i class="gl1"></i><i class="gl2"></i><div class="wrap h66">
  <div class="ht" data-rv><span class="pill"><i></i>기업 업무·데이터 연동 · SINCE 2009</span>
    <h1><span class="grad">${C.h1[0]}</span><br>${C.h1[1]}</h1>
    <p class="lead">${C.lead[0]} <br>${C.lead[1]}</p>
    <div class="btns">${btn(`테스트 시작하기${arrow}`, 'pri', 'lg')}${btn('견적 문의', 'ghost', 'lg')}</div></div>
  <div class="dg" data-rv aria-label="우리 서비스와 국세청·은행·카드사·통신사를 바로빌 API 하나로 연결하는 도식">
    <svg class="ln" viewBox="0 0 600 450" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="lg" x1="0" x2="1"><stop offset="0" stop-color="${B}"/><stop offset="1" stop-color="${AQ}"/></linearGradient></defs>
      <path class="fl" d="M140 225 H245" stroke="${B}"/>
      ${[45, 135, 225, 315, 405].map(y => `<path class="fl" d="M355 225 C 385 225, 390 ${y}, 420 ${y}" stroke="url(#lg)"/>`).join('')}
    </svg>
    <div class="nd me"><span class="ico">${di('apps', 20, B)}</span><b>우리 서비스</b><small>ERP · SaaS · 플랫폼</small></div>
    <div class="hub"><span class="ring"></span>${symbol(34)}<b>BAROBILL API</b><small>REST · SOAP</small></div>
    ${R.map(([t, k, d], i) => `<div class="nd rt r${i}"><span class="ico">${di(k, 18, i % 2 ? AQ : B)}</span><span><b>${t}</b><small>${d}</small></span></div>`).join('')}
    <div class="toast"><span class="ok">${ic('check', 14, '#fff', 2.4)}</span><span><b>세금계산서 발행 완료</b><small>국세청 전송 · 0.8초</small></span></div>
  </div></div></section>`
const logos = `<section class="logos"><div class="wrap"><p>2009년부터 다양한 산업의 기업이 바로빌 API로 연동하고 있습니다</p><ul>${['카카오', '다이소', '코카콜라', 'W컨셉', '현대벤디스', '국가철도공단', '농협정보시스템', 'KB신용정보', '토스모바일', 'FUJIFILM', 'KORAIL', '카카오모빌리티'].map(l => `<li>${l}</li>`).join('')}</ul></div></section>`

/* WHY */
const whyK = ['shield', 'code', 'coin']
const whyL = ['운영 안정성 보기', '연동 편의성 보기', '비용 경쟁력 보기']
const why = `<section class="sec"><div class="wrap">${head('WHY BAROBILL', '기업이 원하는 API,<br>바로빌을 선택하는 이유 3가지', '2009년부터 쌓아 온 운영 노하우, 빠르고 간편한 연동, 합리적인 단가로 선택받습니다.')}
  <div class="g3">${C.why.map((w, i) => `<a href="#" class="card wy" data-rv>${chip(whyK[i], i, 52)}<b>${w.t}</b><p>${w.d}</p><span class="mo">${whyL[i]}${arrow}</span></a>`).join('')}</div></div></section>`

/* 02-1 숫자 칸 + 근거 칸 (DARK) */
const nums = [['25만', '누적 고객사 수', '2026년 11월 11일 기준, 누적 고객사'], ['약 700만 건', '월평균 API 호출', '집계 기준 표기 확인 중'], ['93.3%', '2009년 연동 고객 유지율', '2026년 11월 조사 기준']]
const pchips = ['VPC · 보안 그룹', '로드밸런서', 'APM 실시간 알림', 'DB 정기 백업']
const pk = { cloud: 'cloud', split: 'split', pulse: 'monitor', db: 'db' }
const s21 = `<section class="sec dk"><i class="dkg"></i><div class="wrap">${head('01 운영 안정성', '연동 후, 운영은<br>바로빌이 함께 합니다', '매달 약 700만 건을 처리하는 안정적인 엔진을 그대로 연동하세요.')}
  <div class="nums">${nums.map(([v, l, s]) => `<div class="num" data-rv><b>${v}</b><span>${l}</span><small>${s}</small></div>`).join('')}</div>
  <div class="g4">${C.pillars.map((p, i) => `<div class="ev" data-rv><span class="eico">${di(pk[p.k], 22, i % 2 ? '#67e8f9' : '#9fc0ff', .3)}</span><b>${p.t}</b><p>${p.d}</p><em>${pchips[i]}</em></div>`).join('')}</div></div></section>`

/* 02-2 점선 칸 3 + 근거 칸 3 */
const langs = ['Java', 'Node.js', 'Python', '.NET', 'PHP', 'ASP', 'Delphi', 'PowerBuilder', 'Visual Basic']
const s22 = `<section class="sec"><div class="wrap">${head('02 연동 편의성', 'AI로 더 빠르게,<br>기술지원은 확실하게', 'AI 도구를 쓰든, 직접 개발하든 바로빌 문서 하나로 막힘없이 연동할 수 있습니다.')}
  <div class="g3 dash">
    <div class="dc" data-rv><p class="dl">AI가 읽는 문서</p><div class="docs">${[['doc', '마크다운 원문', '.md'], ['code', 'llms.txt', 'AI 색인'], ['apps', 'OpenAPI 3.0', '명세']].map(([k, t, s], i) => `<div class="dr">${di(k, 18, i === 1 ? AQ : B)}<b>${t}</b><small>${s}</small></div>`).join('')}</div></div>
    <div class="dc" data-rv><p class="dl">AI 에이전트로 연동</p><div class="agent"><div class="ab"><i></i><i></i><i></i><span>AI 코딩 도구</span></div><p class="pr"><span>&gt;</span> 바로빌 현금영수증 발행 연동 코드 작성해 줘</p><p class="st s1">· llms.txt에서 관련 문서를 찾았습니다</p><p class="st s2">· 현금영수증 문서(.md)를 읽었습니다</p><p class="st s3 okk">✓ 코드 작성 완료</p></div><small class="mk">화면 예시</small></div>
    <div class="dc" data-rv><p class="dl">쓰는 언어 그대로</p><div class="lg">${langs.map(l => `<span>${l}</span>`).join('')}<span class="more">외 9종</span></div><em class="tag">18개 언어 예제 코드</em></div>
  </div>
  <div class="g3 evs">${C.dev.map((d, i) => `<div class="ev2" data-rv>${chip(['sparkle' in DI ? 'sparkle' : 'code', 'doc', 'code'][i] === 'sparkle' ? 'code' : ['code', 'doc', 'apps'][i], i, 40)}<b>${d.t}</b><p>${d.d}</p></div>`).join('')}</div>
  <p class="support" data-rv>${di('headset', 18, B)}연동 중 막히면 전담 엔지니어가 1:1로 도와드립니다. <a href="#">API 개발 문서 보기${arrow}</a></p></div></section>`

/* 02-3 점선 칸 2 */
const s23 = `<section class="sec tint"><div class="wrap">${head('03 비용 경쟁력', '도입 비용은 ZERO,<br>운영은 경제적으로', '합리적인 이용 단가는 물론, 별도의 도입비·유지보수비·기술지원비도 없습니다.')}
  <div class="g2 dash">
    <div class="dc zero" data-rv><p class="dl">API 사용료 외 추가 비용</p><b class="z">0<small>원</small></b><ul>${['월 기본료', '연동비', '도입비', '유지보수비', '기술지원비'].map(x => `<li>${ic('check', 14, TE, 2.4)}${x}</li>`).join('')}</ul><p class="zd">처리한 건수와 등록한 계좌·카드 수에 맞춰, 필요한 만큼만 냅니다.</p></div>
    <div class="dc why2" data-rv><p class="dl">바로빌을 선택한 이유</p>${[['단가', 100], ['개발 환경', 50], ['서비스 범위', 17]].map(([t, w], i) => `<div class="rk"><span class="no n${i}">${i + 1}</span><b>${t}</b><i><s style="--w:${w}%"></s></i></div>`).join('')}<small>2026년 10월 연동 경험 설문</small></div>
  </div>
  <p class="support c" data-rv>상품별 단가는 파트너 등록 후 콘솔에서 확인할 수 있습니다. <a href="#">요금 안내 보기${arrow}</a></p></div></section>`

/* 02-4 절차 */
const s24 = `<section class="sec start"><i class="sg"></i><div class="wrap">${head('시작도 간단하게', '테스트부터 운영까지,<br>간편하게 바로 시작하세요', '파트너 등록하면 테스트·운영 인증키가 바로 발급됩니다.', 'c wh')}
  <ol class="steps">${C.steps.map((s, i) => `<li data-rv><span class="sn">${i + 1}</span><div><b>${s.t}</b><p>${s.d}</p></div></li>`).join('')}</ol>
  <div class="btns c">${btn('테스트 시작하기', 'wh', 'lg')}${btn(`연동 상담${arrow}`, 'ol', 'lg')}</div></div></section>`

/* 03 */
let n = 0
const s03 = `<section class="sec"><div class="wrap">${head('목적별 API 활용', '우리 회사에 필요한 API,<br>업무 목적에 맞게 선택하세요', '')}
  ${C.sol.map(g => `<h3>${g.g}</h3><div class="g3 sol">${g.items.map(s => { const i = n++; return `<a href="#" class="card so" data-rv>${chip(s.k, i, 44)}<b>${s.t}</b><p>${s.d}</p>${s.chips.length ? `<div class="chp">${s.chips.map(c => `<span>${c}</span>`).join('')}</div>` : ''}<span class="mo">${s.l}${arrow}</span></a>` }).join('')}</div>`).join('')}</div></section>`

/* 04 큰 인용 + 고객사 탭 */
const s04 = `<section class="sec tint" data-tabroot><div class="wrap">${head('고객 사례', '고객이 직접 경험한 효과를<br>도입 사례로 확인하세요', '', 'c')}
  <div class="qt" data-rv><div class="qtabs" data-tabs>${C.cases.map((c, i) => `<button type="button" data-tab="${i}" class="${i === 0 ? 'on' : ''}">${c.c.replace(/㈜|\(주\)/g, '')}</button>`).join('')}</div>
  ${C.cases.map((c, i) => `<figure data-panel="${i}"${i ? ' hidden' : ''}><svg width="40" height="32" viewBox="0 0 28 22" aria-hidden="true"><path d="M0 22V12C0 5 4 1 11 0l1 3c-4 1-6 4-6 8h5v11zm16 0V12c0-7 4-11 11-12l1 3c-4 1-6 4-6 8h5v11z" fill="url(#qg)"/><defs><linearGradient id="qg" x1="0" x2="1"><stop offset="0" stop-color="${B}"/><stop offset="1" stop-color="${AQ}"/></linearGradient></defs></svg><blockquote>${c.q}</blockquote><figcaption><b>${c.c}</b><span>${c.i} · 도입 시기 ${c.y}</span></figcaption></figure>`).join('')}
  </div><div class="btns c">${btn(`고객사 레퍼런스 더보기${arrow}`, 'ghost')}</div></div></section>`

/* 05 FAQ */
const s05 = `<section class="sec"><div class="wrap g45"><div>${head('자주 묻는 질문', '시작하기 전에<br>많이 묻는 것', '')}<a href="#" class="lnk">질문 전체 보기${arrow}</a></div>
  <div class="fq" data-acc>${FAQ.map(([q, a], i) => `<div class="ai${i === 0 ? ' on' : ''}"><button type="button" class="ah" aria-expanded="${i === 0}"><b>${q}</b><span class="pm">${ic('plus', 16).replace('<svg', '<svg class="rot45"')}</span></button><div class="ap"><div><p>${a}</p></div></div></div>`).join('')}</div></div></section>`

/* 06 CTA */
const s06 = `<section class="cta"><svg class="cl" viewBox="0 0 1440 420" preserveAspectRatio="none" aria-hidden="true">${[60, 140, 220, 300, 380].map((y, i) => `<path class="fl" d="M-20 ${y} C 400 ${y - 60 + i * 20}, 1040 ${y + 60 - i * 20}, 1460 ${y}" stroke="rgba(255,255,255,${0.18 + i * 0.04})"/>`).join('')}</svg><div class="wrap c"><h2>바로빌 API,<br>지금 무료로 시작하세요</h2><p>문서부터 보고 싶다면 <a href="#">API 개발 문서</a></p>
  <div class="btns c">${btn(`바로 시작하기${arrow}`, 'wh', 'lg')}${btn('문의하기', 'ol', 'lg')}${btn('소개자료 요청하기', 'ol', 'lg')}</div></div></section>`

const site = [['목적별 API 활용', ['회계·경비 데이터 수집', '매출증빙 발행', '입금 확인·정산', 'SaaS·플랫폼에 탑재', '재판매로 수익 내기', 'SI·외주 구축']], ['개발자 문서', ['REST API 가이드', 'REST API 레퍼런스', 'SOAP API 가이드', '오류코드 조회', '샘플 다운로드']]]
const foot = `<footer><div class="wrap"><div class="f5">${[...C.products, ...site].map(([g, its]) => `<div><b>${g}</b>${its.map(x => `<a href="#">${x}</a>`).join('')}</div>`).join('')}</div>
  <div class="fco"><div>${logo('#0b1b47', 17)}<p>(주)케이넷 · 대표 이천호 · 사업자등록번호 416-81-38772 · 통신판매업신고 제2010-75호<br>광주광역시 북구 첨단과기로208번길 43-22, B1901~1903</p><small>국세청 지정 시스템사업자 · © 2026 BAROBILL (KNET Co., Ltd.)</small></div><div class="cc"><small>고객센터</small><b>1544-9256</b><span>평일 09:00~18:00 (점심 12:00~13:00)</span></div></div></div></footer>`

const css = `${fontFace(BRIEF)}${RT_CSS}
*{box-sizing:border-box;margin:0;padding:0}a{color:inherit;text-decoration:none}ol,ul{list-style:none}svg{display:block;flex-shrink:0}
body{font-family:Pretendard,sans-serif;background:#fff;color:#0b1b47;-webkit-font-smoothing:antialiased;letter-spacing:-.01em;overflow-x:clip}
.wrap{width:min(1216px,calc(100% - 48px));margin:0 auto;position:relative}.c{text-align:center}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:44px;padding:0 20px;border-radius:10px;font-size:15px;font-weight:700;white-space:nowrap}.btn.sm{height:36px;padding:0 14px;font-size:14px}.btn.lg{height:52px;padding:0 26px;font-size:16px}
.btn.pri{background:linear-gradient(100deg,${B} 0%,#1f7bff 60%,#1b9cf0 100%);color:#fff;box-shadow:0 8px 20px -10px rgba(41,98,255,.7)}.btn.ghost{background:#fff;border:1px solid #d9e2f2;color:#0b1b47}.btn.ghost:hover{border-color:#a9c0ee}
.btn.wh{background:#fff;color:#0b2a8c}.btn.ol{border:1px solid rgba(255,255,255,.6);color:#fff}.btn.ol:hover{background:rgba(255,255,255,.1)}
.btns{display:flex;gap:10px;flex-wrap:wrap;margin-top:36px}.btns.c{justify-content:center}
.gnb{height:64px;background:rgba(255,255,255,.86);backdrop-filter:saturate(1.6) blur(12px);-webkit-backdrop-filter:saturate(1.6) blur(12px);border-bottom:1px solid #edf1f8}.gi{height:64px;display:flex;align-items:center}
.gi nav{display:flex;gap:32px;margin-left:56px;font-size:15px;font-weight:600;color:#33415f}.gi nav a:hover{color:${B}}.gr{margin-left:auto;display:flex;align-items:center;gap:20px;font-size:14px;font-weight:600;color:#33415f}.hb{display:none;background:none;border:0;cursor:pointer;padding:4px}
.drawer .panel .btn{justify-content:center}
.eb{display:inline-flex;align-items:center;gap:8px;font-size:14px;font-weight:700;color:${B}}.eb::before{content:"";width:18px;height:2px;border-radius:2px;background:linear-gradient(90deg,${B},${AQ})}
.hd h2{margin-top:12px;font-size:36px;line-height:48px;font-weight:800;letter-spacing:-.03em}.hd .sub{margin-top:16px;font-size:17px;line-height:28px;color:#4a5878;max-width:640px}.hd.c .sub{margin-left:auto;margin-right:auto}
.sec{position:relative;padding:120px 0;overflow:hidden}.sec .hd{margin-bottom:56px}.tint{background:linear-gradient(180deg,#f5f9ff 0%,#f2fbfd 100%)}
/* hero */
.hero{position:relative;overflow:hidden;background:linear-gradient(180deg,#f3f7ff 0%,#fff 100%)}
.hero .grid{position:absolute;inset:0;background-image:linear-gradient(rgba(41,98,255,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(41,98,255,.06) 1px,transparent 1px);background-size:48px 48px;-webkit-mask-image:radial-gradient(ellipse at 70% 40%,#000 20%,transparent 70%);mask-image:radial-gradient(ellipse at 70% 40%,#000 20%,transparent 70%)}
.gl1,.gl2{position:absolute;border-radius:50%;pointer-events:none}.gl1{right:-160px;top:-120px;width:720px;height:720px;background:radial-gradient(circle,rgba(41,98,255,.20),transparent 62%)}.gl2{right:24%;bottom:-200px;width:520px;height:520px;background:radial-gradient(circle,rgba(6,182,212,.18),transparent 65%)}
.h66{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:48px;align-items:center;min-height:576px;padding:72px 0}
.pill{display:inline-flex;align-items:center;gap:8px;height:32px;padding:0 14px;border-radius:999px;background:#fff;border:1px solid #dbe6ff;font-size:13px;font-weight:700;color:#33415f;box-shadow:0 4px 12px -8px rgba(41,98,255,.4)}.pill i{width:7px;height:7px;border-radius:50%;background:${AQ};box-shadow:0 0 0 4px rgba(6,182,212,.18)}
.hero h1{margin-top:22px;font-size:56px;line-height:70px;font-weight:800;letter-spacing:-.035em}.grad{background:linear-gradient(95deg,${B} 0%,#1f86ff 55%,${AQ} 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.lead{margin-top:22px;font-size:17px;line-height:29px;color:#4a5878}
.dg{position:relative;aspect-ratio:4/3;width:100%}.ln{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.fl{fill:none;stroke-width:2;stroke-linecap:round;stroke-dasharray:3 9;animation:flow 1.1s linear infinite;vector-effect:non-scaling-stroke}@keyframes flow{to{stroke-dashoffset:-24}}
.nd{position:absolute;display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #e3eaf7;border-radius:12px;padding:10px 12px;box-shadow:0 12px 28px -16px rgba(23,55,143,.35);transform:translateY(-50%);white-space:nowrap}
.nd b{display:block;font-size:13.5px;line-height:18px}.nd small{display:block;font-size:11.5px;color:#6b7896;line-height:16px}.nd .ico{width:32px;height:32px;border-radius:9px;background:#eef3ff;display:flex;align-items:center;justify-content:center}
.nd.me{left:0;top:50%;flex-direction:column;align-items:flex-start;width:23%;white-space:normal;padding:14px}.nd.me .ico{margin-bottom:4px}
.nd.rt{left:70%;right:0;width:auto;min-width:0}.nd.rt b{white-space:nowrap}.r0{top:10%}.r1{top:30%}.r2{top:50%}.r3{top:70%}.r4{top:90%}
.hub{position:absolute;left:41%;top:50%;width:18.5%;aspect-ratio:1;transform:translateY(-50%);border-radius:24px;background:linear-gradient(150deg,#0b2a8c 0%,${B} 60%,#1b9cf0 100%);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;box-shadow:0 24px 48px -18px rgba(41,98,255,.75);text-align:center}
.hub svg path{fill:#fff}.hub b{font-size:12px;letter-spacing:.02em}.hub small{font-size:10.5px;opacity:.8}.ring{position:absolute;inset:-10px;border-radius:30px;border:1.5px dashed rgba(41,98,255,.35);animation:spin 18s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}
.toast{position:absolute;left:8%;bottom:-2%;display:flex;align-items:center;gap:10px;background:#0b1b47;color:#fff;border-radius:12px;padding:10px 14px;box-shadow:0 18px 36px -16px rgba(11,27,71,.6);animation:pop 4s ease-in-out infinite}.toast b{display:block;font-size:13px}.toast small{font-size:11.5px;color:#9fb3e6}.toast .ok{width:24px;height:24px;border-radius:50%;background:${TE};display:flex;align-items:center;justify-content:center}
@keyframes pop{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
.logos{padding:40px 0 56px;border-bottom:1px solid #eef2f8}.logos p{text-align:center;font-size:14px;color:#7a86a3}.logos ul{margin-top:28px;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:22px 12px;text-align:center}.logos li{font-size:17px;font-weight:800;color:#a7b0c2;letter-spacing:-.02em;filter:grayscale(1);transition:color .2s}.logos li:hover{color:#5f6b85}
/* cards */
.g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}.g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}.g4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px}
.card{display:block;background:#fff;border:1px solid #e6ecf6;border-radius:16px;padding:32px;transition:transform .25s ease,box-shadow .25s ease,border-color .25s}.card:hover{transform:translateY(-4px);border-color:#c5d6fb;box-shadow:0 24px 44px -26px rgba(41,98,255,.55)}
.chip{display:inline-flex;align-items:center;justify-content:center;border-radius:12px}.chip.c0{background:#e9f0ff}.chip.c1{background:#e0f7fb}.chip.c2{background:#ddf5f2}
.wy b{display:block;margin-top:24px;font-size:20px}.wy p{margin-top:10px;font-size:15px;line-height:25px;color:#4a5878}.mo{display:inline-flex;align-items:center;gap:6px;margin-top:24px;font-size:14px;font-weight:700;color:${B}}.card:hover .mo svg{transform:translateX(3px)}.mo svg{transition:transform .2s}
/* dark 02-1 */
.dk{background:#06123d;color:#fff}.dkg{position:absolute;inset:0;background:radial-gradient(900px 480px at 85% 0%,rgba(41,98,255,.45),transparent 60%),radial-gradient(700px 420px at 0% 100%,rgba(6,182,212,.22),transparent 60%)}.dk .eb{color:#8fd8ff}.dk .hd .sub{color:rgba(255,255,255,.75)}
.nums{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}.num{padding:28px 28px 24px;border-radius:16px;background:linear-gradient(160deg,rgba(255,255,255,.10),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.14)}
.num b{display:block;font-size:48px;line-height:56px;font-weight:800;letter-spacing:-.03em;background:linear-gradient(95deg,#fff 30%,#9fe7ff 100%);-webkit-background-clip:text;background-clip:text;color:transparent}.num span{display:block;margin-top:6px;font-size:16px;font-weight:600}.num small{display:block;margin-top:18px;font-size:12px;color:rgba(255,255,255,.55)}
.g4{margin-top:20px}.ev{padding:26px;border-radius:16px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);transition:background .25s,border-color .25s}.ev:hover{background:rgba(255,255,255,.08);border-color:rgba(143,216,255,.4)}
.eico{width:44px;height:44px;border-radius:12px;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center}.ev b{display:block;margin-top:20px;font-size:17px}.ev p{margin-top:8px;font-size:14px;line-height:23px;color:rgba(255,255,255,.7)}.ev em{display:inline-block;margin-top:16px;font-style:normal;font-size:12px;font-weight:600;color:#8fd8ff;border:1px solid rgba(143,216,255,.35);border-radius:999px;padding:4px 10px}
/* dashed cells */
.dash .dc{position:relative;border:1.5px dashed #b9cdf6;border-radius:16px;padding:28px;background:rgba(255,255,255,.7)}.dl{font-size:13px;font-weight:700;color:#5a6a8c}
.docs{margin-top:18px;display:flex;flex-direction:column;gap:10px}.dr{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #e6ecf6;border-radius:10px;padding:12px 14px}.dr b{font-size:14px}.dr small{margin-left:auto;font-size:12px;color:#7a86a3}
.agent{margin-top:18px;background:#0b1b47;border-radius:12px;padding:0 0 14px;font-family:ui-monospace,Menlo,monospace;font-size:12.5px;line-height:21px;color:#c7d6ff;overflow:hidden}.ab{display:flex;align-items:center;gap:5px;padding:9px 12px;border-bottom:1px solid rgba(255,255,255,.08);font-family:Pretendard,sans-serif;font-size:11px;color:#8ea2d6}.ab i{width:8px;height:8px;border-radius:50%;background:#33447a}.ab span{margin-left:6px}
.agent p{padding:0 14px}.pr{margin-top:10px;color:#fff}.pr span{color:#67e8f9}.st{opacity:0;animation:typ 6s infinite}.s1{animation-delay:.6s}.s2{animation-delay:1.4s}.s3{animation-delay:2.2s}.okk{color:#5eead4}
@keyframes typ{0%{opacity:0}8%,85%{opacity:1}100%{opacity:0}}.mk{position:absolute;right:16px;top:16px;font-size:11px;color:#a3aec4}
.lg{margin-top:18px;display:flex;flex-wrap:wrap;gap:8px}.lg span{font-size:13px;font-weight:600;padding:7px 11px;border-radius:8px;background:#fff;border:1px solid #e1e8f5;transition:border-color .2s,color .2s}.lg span:hover{border-color:${AQ};color:#0b7f93}.lg .more{border-style:dashed;color:#7a86a3}
.tag{display:inline-block;margin-top:18px;font-style:normal;font-size:12.5px;font-weight:700;color:#0b7f93;background:#e0f7fb;padding:5px 10px;border-radius:999px}
.evs{margin-top:24px}.ev2{padding:8px 4px}.ev2 b{display:block;margin-top:16px;font-size:17px}.ev2 p{margin-top:8px;font-size:14.5px;line-height:24px;color:#4a5878}
.support{margin-top:40px;display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:15px;color:#33415f}.support.c{justify-content:center}.support a{display:inline-flex;align-items:center;gap:4px;font-weight:700;color:${B}}
/* 02-3 */
.zero .z{display:block;margin-top:10px;font-size:88px;line-height:1;font-weight:800;letter-spacing:-.04em;background:linear-gradient(95deg,${B},${AQ});-webkit-background-clip:text;background-clip:text;color:transparent}.zero .z small{font-size:36px}
.zero ul{margin-top:22px;display:flex;flex-wrap:wrap;gap:8px}.zero li{display:flex;align-items:center;gap:6px;font-size:14px;font-weight:600;background:#fff;border:1px solid #e1e8f5;border-radius:999px;padding:7px 12px}.zd{margin-top:20px;font-size:14.5px;color:#4a5878}
.rk{display:grid;grid-template-columns:28px 88px minmax(0,1fr);align-items:center;gap:12px;margin-top:22px}.no{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;background:#eef2f8;color:#5a6a8c}.no.n0{background:linear-gradient(135deg,${B},${AQ});color:#fff}
.rk b{font-size:15px}.rk i{height:12px;border-radius:6px;background:#eef2f8;overflow:hidden}.rk s{display:block;height:100%;width:0;border-radius:6px;background:linear-gradient(90deg,${B},${AQ});transition:width 1.1s cubic-bezier(.2,.8,.2,1)}.why2.in .rk s{width:var(--w)}.why2 .rk:not(:first-of-type) s{background:#bfd0f1}
.why2 small{display:block;margin-top:24px;font-size:12px;color:#7a86a3}
/* 02-4 */
.start{background:linear-gradient(120deg,#1546e0 0%,${B} 45%,#0fa3d8 100%);color:#fff}.sg{position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.18) 1px,transparent 1px);background-size:22px 22px;-webkit-mask-image:linear-gradient(180deg,#000,transparent);mask-image:linear-gradient(180deg,#000,transparent)}
.hd.wh .eb{color:#cfefff}.hd.wh .eb::before{background:#fff}.hd.wh .sub{color:rgba(255,255,255,.82)}
.steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;position:relative}.steps::before{content:"";position:absolute;left:8%;right:8%;top:24px;border-top:2px dashed rgba(255,255,255,.4)}
.steps li{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;gap:18px}.sn{width:48px;height:48px;border-radius:50%;background:#fff;color:${B};display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:800;box-shadow:0 0 0 8px rgba(255,255,255,.15)}
.steps b{font-size:19px}.steps p{margin-top:8px;font-size:15px;line-height:25px;color:rgba(255,255,255,.82);max-width:320px}
/* 03 */
h3{font-size:16px;font-weight:700;color:#5a6a8c;margin:0 0 18px}.sol+h3{margin-top:48px}
.so{display:flex;flex-direction:column}.so b{display:block;margin-top:20px;font-size:18px}.so p{margin-top:8px;font-size:14.5px;line-height:24px;color:#4a5878}.chp{display:flex;gap:6px;margin-top:16px;flex-wrap:wrap}.chp span{font-size:12px;font-weight:600;color:#33415f;background:#f1f5fc;border-radius:6px;padding:4px 8px}.so .mo{margin-top:auto;padding-top:20px}
/* 04 */
.qt{max-width:920px;margin:0 auto;background:#fff;border:1px solid #e3eaf7;border-radius:20px;padding:40px 48px 44px;box-shadow:0 30px 60px -40px rgba(23,55,143,.35)}
.qtabs{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;padding:6px;background:#f1f5fc;border-radius:12px;width:max-content;max-width:100%;margin:0 auto}.qtabs button{border:0;background:none;font:inherit;font-size:14px;font-weight:700;color:#5a6a8c;padding:9px 16px;border-radius:9px;cursor:pointer;transition:background .2s,color .2s}.qtabs button.on{background:#fff;color:${B};box-shadow:0 2px 8px -4px rgba(23,55,143,.3)}
.qt figure{margin-top:32px;text-align:center}.qt svg{margin:0 auto}.qt blockquote{margin-top:18px;font-size:24px;line-height:38px;font-weight:700;letter-spacing:-.02em}.qt figcaption{margin-top:24px}.qt figcaption b{display:block;font-size:16px}.qt figcaption span{font-size:14px;color:#7a86a3}
/* 05 */
.g45{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:64px}.g45 .hd{margin-bottom:28px}.lnk{display:inline-flex;align-items:center;gap:6px;font-weight:700;color:${B}}
.fq .ai{border-bottom:1px solid #e6ecf6}.fq .ai:first-child{border-top:1px solid #e6ecf6}.fq .ah{display:flex;justify-content:space-between;align-items:center;gap:20px;padding:22px 0}.fq .ah b{font-size:17px;line-height:26px}.fq .ah:hover b{color:${B}}
.pm{width:28px;height:28px;border-radius:50%;background:#f1f5fc;display:flex;align-items:center;justify-content:center;flex-shrink:0;color:${B}}.fq .ai.on .pm{background:linear-gradient(135deg,${B},${AQ});color:#fff}.fq p{padding:0 48px 24px 0;font-size:15px;line-height:26px;color:#4a5878}
/* 06 */
.cta{position:relative;overflow:hidden;padding:120px 0;background:linear-gradient(115deg,#0b2a8c 0%,${B} 50%,#0aa5c9 100%);color:#fff}.cl{position:absolute;inset:0;width:100%;height:100%}.cta h2{position:relative;font-size:44px;line-height:58px;font-weight:800;letter-spacing:-.03em}.cta p{position:relative;margin-top:16px;font-size:16px;color:rgba(255,255,255,.82)}.cta p a{text-decoration:underline;color:#fff}.cta .btns{position:relative}
footer{padding:64px 0 56px;background:#f7f9fc}.f5{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:24px}.f5 b{display:block;font-size:14px;margin-bottom:12px}.f5 a{display:block;font-size:13.5px;line-height:28px;color:#5a6a8c}.f5 a:hover{color:${B}}
.fco{margin-top:48px;padding-top:32px;border-top:1px solid #e3e8f1;display:flex;justify-content:space-between;gap:32px}.fco p{margin-top:16px;font-size:13px;line-height:22px;color:#6b7896}.fco small{display:block;margin-top:8px;font-size:12px;color:#94a0b8}.cc{text-align:right}.cc small{font-size:13px;color:#6b7896}.cc b{display:block;font-size:26px;font-weight:800;margin-top:2px}.cc span{font-size:13px;color:#6b7896}
/* responsive */
@media (max-width:1100px){.gi nav{gap:22px;margin-left:32px}.g4{grid-template-columns:repeat(2,minmax(0,1fr))}.f5{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:1023px){
.gi nav,.lg-in{display:none}.hb{display:block}
.h66{grid-template-columns:1fr;gap:56px;min-height:0;padding:64px 0 72px}.hero h1{font-size:46px;line-height:58px}.dg{max-width:640px;margin:0 auto}
.logos ul{grid-template-columns:repeat(4,minmax(0,1fr))}
.sec{padding:96px 0}.sec .hd{margin-bottom:44px}.hd h2{font-size:32px;line-height:42px}
.g3{grid-template-columns:1fr}.g3.sol,.g3.evs{grid-template-columns:repeat(2,minmax(0,1fr))}.nums{grid-template-columns:repeat(3,minmax(0,1fr))}.num b{font-size:36px;line-height:44px}
.g45{grid-template-columns:1fr;gap:24px}.qt{padding:32px}
}
@media (max-width:640px){
.wrap{width:calc(100% - 40px)}.gnb,.gi{height:56px}.gr .btn.sm{display:none}
.h66{padding:48px 0 56px;gap:40px}.hero h1{font-size:36px;line-height:46px}.lead{font-size:15.5px;line-height:26px}.lead br{display:none}.btns .btn{flex:1 1 100%}
.nd{padding:7px 8px;gap:6px;border-radius:9px}.nd .ico{width:22px;height:22px;border-radius:6px}.nd .ico svg{width:13px;height:13px}.nd b{font-size:10.5px;line-height:14px}.nd small{display:none}.nd.me{padding:8px}.nd.rt{left:auto;right:0;min-width:0}.hub{border-radius:16px}.hub svg{width:22px}.hub b{font-size:9px}.hub small{display:none}.ring{inset:-6px;border-radius:20px}.toast{left:0;bottom:-8%;padding:8px 10px}.toast b{font-size:11.5px}.toast small{font-size:10.5px}
.logos ul{grid-template-columns:repeat(3,minmax(0,1fr))}.logos li{font-size:14.5px}
.sec{padding:72px 0}.sec .hd{margin-bottom:32px}.hd h2{font-size:26px;line-height:36px}.hd .sub{font-size:15px;line-height:25px}
.card{padding:24px}.g2,.g3.sol,.g3.evs,.nums,.g4{grid-template-columns:1fr}.num b{font-size:40px;line-height:48px}
.zero .z{font-size:72px}.rk{grid-template-columns:28px 76px minmax(0,1fr)}
.steps{grid-template-columns:1fr;gap:28px}.steps::before{left:24px;right:auto;top:24px;bottom:24px;border-top:0;border-left:2px dashed rgba(255,255,255,.4)}.steps li{flex-direction:row;align-items:flex-start;text-align:left}
.qt{padding:24px 20px}.qt blockquote{font-size:18px;line-height:30px}.qtabs button{padding:8px 10px;font-size:13px}
.fq .ah b{font-size:15.5px}.fq p{padding-right:0}
.cta{padding:80px 0}.cta h2{font-size:30px;line-height:40px}
.f5{grid-template-columns:repeat(2,minmax(0,1fr))}.fco{flex-direction:column}.cc{text-align:left}
}`

const html = `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Main v11 · Concept B Connect</title><style>${css}</style></head><body>${gnb}<main>${hero}${logos}${why}${s21}${s22}${s23}${s24}${s03}${s04}${s05}${s06}</main>${foot}<script>${RT_JS}</script></body></html>`
if (BRIEF) { mkdirSync(BRIEF, { recursive: true }); writeFileSync(resolve(BRIEF, 'index.html'), html); console.log(BRIEF + '/index.html', (html.length / 1024).toFixed(0) + 'KB') }
else { mkdirSync(resolve(here, 'out'), { recursive: true }); writeFileSync(resolve(here, 'out/main-v11-connect.html'), html); console.log('out/main-v11-connect.html', (html.length / 1024).toFixed(0) + 'KB') }
