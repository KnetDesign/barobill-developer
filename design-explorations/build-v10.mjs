#!/usr/bin/env node
/**
 * 메인 시안 v10 — "Clean Dev" 타입 (사용자 제공 레퍼런스: 개발자용 메시징 API 사이트 화면 타입)
 *  타입 특징만 차용: 흰 배경 · 중앙 정렬 섹션 헤더 · 작은 배지 · 코드 윈도 히어로 · 얇은 보더 카드 그리드
 *                   · 회색 교차 섹션 · 다크 코드 탭 블록 · 단순 중앙 CTA. 브랜드/카피/로고는 바로빌 것만 사용.
 *  구성: 와이어프레임 메인 순서 유지 (히어로 → 로고 띠 → WHY 3 → 02-1/02-2/02-3 → 02-4 → 03 → 04 → 05 → 06 → 푸터)
 * 사용: node design-explorations/build-v10.mjs → out/main-v10-clean.html
 */
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { C, ic, logo, font } from './lib.mjs'
const here = dirname(fileURLToPath(import.meta.url))

// v8 듀오톤 아이콘 세트 재사용
const v8 = readFileSync(resolve(here, 'build-v8.mjs'), 'utf8')
const DI = new Function('return ' + v8.slice(v8.indexOf('const DI = {') + 11, v8.indexOf('\n}\n', v8.indexOf('const DI = {')) + 2))()
const di = (k, s, c, op = 0.2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><g fill="${c}" fill-opacity="${op}">${DI[k][0]}</g><g fill="none" stroke="${c}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${DI[k][1]}</g></svg>`

const P = '#2962ff'
// 아이콘 포인트 컬러 (레퍼런스처럼 카드마다 다른 색 아이콘, 바탕 칩 없음)
const HUE = { blue: '#2962ff', green: '#12a35b', orange: '#f2711c', violet: '#7357ff', sky: '#0b9bd8', rose: '#e5476b' }

const btn = (l, k = 'pri', s = '') => `<span class="btn ${k} ${s}">${l}</span>`
const head = (t, d, cls = '') => `<div class="hd ${cls}"><h2>${t}</h2>${d ? `<p>${d}</p>` : ''}</div>`
const win = (name, body, dark = false, tabs = null) => `<div class="win${dark ? ' dk' : ''}"><div class="wb">${tabs ? `<div class="tabs">${tabs.map((t, i) => `<span class="${i === 0 ? 'on' : ''}">${t}</span>`).join('')}</div><span class="cp">${ic('doc', 13)}복사</span>` : `<span class="dots"><i></i><i></i><i></i></span><span class="fn">${name}</span>`}</div><pre>${body}</pre></div>`
const k = s => `<b class="k">${s}</b>`, s_ = s => `<b class="s">${s}</b>`, f = s => `<b class="f">${s}</b>`, cm = s => `<b class="c">${s}</b>`

const gnb = `<header class="gnb"><div class="wrap gi">${logo('#171717', 18)}<nav><span>API 소개</span><span>API 개발 문서</span><span>요금 안내</span><span>고객지원·리소스</span></nav><div class="gr"><span>로그인</span>${btn('테스트 시작하기', 'pri', 'sm')}</div></div></header>`

const heroCode = `${k('import')} { Barobill } ${k('from')} ${s_("'barobill'")}

${k('const')} client = ${k('new')} ${f('Barobill')}({
  certKey: ${s_("'YOUR_CERT_KEY'")},   ${cm('// 테스트·운영 인증키')}
})

${k('const')} result = ${k('await')} client.taxInvoice.${f('issue')}({
  supplier: { corpNum: ${s_("'1234567890'")} },
  buyer:    { corpNum: ${s_("'0987654321'")} },
  items:    [{ name: ${s_("'API 이용료'")}, amount: ${s_('1000000')} }],
})`
const hero = `<section class="hero"><i class="glow"></i><div class="wrap c">
  <span class="badge"><i></i>llms.txt · OpenAPI 3.0 문서 제공</span>
  <h1>${C.h1.join('<br>')}</h1>
  <p class="lead">세금계산서 발행부터 홈택스·계좌·카드 조회, 문자·팩스 발송까지<br>기업에 필요한 연동을 바로빌 API 하나로 완성하세요.</p>
  <div class="btns c">${btn(`테스트 시작하기${ic('arrow', 15)}`, 'pri')}${btn(`${ic('doc', 15)}API 개발 문서`, 'ghost')}</div>
  <div class="hwin">${win('issue-tax-invoice.js', heroCode)}<p class="mock">※ 화면 예시용 코드입니다</p></div>
</div></section>`

const band = `<section class="band"><div class="wrap"><p>2009년부터 다양한 산업의 기업이 바로빌 API로 연동하고 있습니다</p><div class="lgs">${C.logos.slice(0, 8).map(l => `<span>${l}</span>`).join('')}</div></div></section>`

const whyIco = [['shield', HUE.blue], ['code', HUE.green], ['coin', HUE.orange]]
const whyStat = ['2009년부터 운영', '인증키 즉시 발급 · 무료 테스트', '기본료·도입비 0원']
const why = `<section class="sec"><div class="wrap">${head('기업이 원하는 API, 바로빌을 선택하는 이유', '오랜 운영 경험, 빠르고 간편한 연동, 합리적인 비용으로 선택받습니다')}
  <div class="g3">${C.why.map((w, i) => `<div class="card why">${di(whyIco[i][0], 28, whyIco[i][1])}<b>${w.t}</b><p>${w.d}</p><em>${whyStat[i]}</em></div>`).join('')}</div></div></section>`

const acc = items => `<div class="acc">${items.map((x, i) => `<div class="ai${i === 0 ? ' on' : ''}"><div class="ah"><b>${x.t}</b>${ic(i === 0 ? 'chev' : 'plus', 16)}</div>${i === 0 ? `<p>${x.d}</p>` : ''}</div>`).join('')}</div>`
const feat = (gray, eb, t, d, items, panel, extra = '', rev = false) => `<section class="sec${gray ? ' gy' : ''}"><div class="wrap">${head(t, d)}
  <div class="g75${rev ? ' rev' : ''}"><div class="pn">${panel}</div><div class="ft"><span class="eb">${eb}</span>${acc(items)}${extra}</div></div></div></section>`

const status = `<div class="card st"><div class="sth"><b>서비스 상태</b><span class="ok"><i></i>모든 시스템 정상</span></div>
  ${[['전자세금계산서', '99.9%'], ['홈택스 매입매출조회', '99.9%'], ['계좌 통합 조회', '99.9%'], ['카드 통합 조회', '99.9%'], ['문자·팩스 전송', '99.9%']].map(([n]) => `<div class="sr"><span>${n}</span><div class="bars">${Array.from({ length: 30 }, () => '<i></i>').join('')}</div><em>정상</em></div>`).join('')}
  <div class="stf">${C.pillars.map(p => `<span>${di(p.k === 'pulse' ? 'monitor' : p.k, 16, HUE.blue)}${p.t}</span>`).join('')}</div><p class="mock">※ 화면 예시 · 수치는 실제 데이터 확정 후 반영</p></div>`
const s21 = feat(false, '01 운영 안정성', '연동 후, 운영은 바로빌이 함께 합니다', '서버·장애 대응·백업과 정책 변화 대응까지 바로빌이 맡습니다', C.pillars.map(p => ({ t: p.t, d: p.d })), status)

const tabCode = `${k('const')} res = ${k('await')} client.cashReceipt.${f('issue')}({
  tradeType:  ${s_("'승인거래'")},
  identityNum: ${s_("'01012345678'")},
  amount:     ${s_('33000')},
})

${f('console')}.${f('log')}(res.ntsConfirmNum)  ${cm('// 국세청 승인번호')}`
const s22 = feat(true, '02 연동 편의성', 'AI로 더 빠르게, 기술지원은 확실하게', 'AI 도구를 쓰든 직접 개발하든, 바로빌 문서 하나로 막힘없이 연동합니다', C.dev,
  `${win('', tabCode, true, ['JavaScript', 'Java', 'Python', 'PHP', 'C#'])}<div class="ai-row"><span>${di('doc', 16, HUE.violet)}마크다운 원문</span><span>${di('code', 16, HUE.violet)}llms.txt</span><span>${di('apps', 16, HUE.violet)}OpenAPI 3.0</span><span>${di('flask', 16, HUE.violet)}Playground</span></div>`,
  `<p class="note">${di('headset', 16, P)}연동 중 막히면 전담 엔지니어가 1:1로 도와드립니다.</p>`, true)

const cost = `<div class="card cost"><div class="cth"><b>추가 비용 항목</b><span>바로빌</span></div>${['월 기본료', '연동비', '도입비', '유지보수비', '기술지원비'].map(x => `<div class="cr"><span>${ic('check', 16, HUE.green, 2.2)}${x}</span><b>0원</b></div>`).join('')}<div class="cr tot"><span>이용 요금</span><b>사용한 만큼만 (종량제)</b></div><p class="mock">상품별 단가는 파트너 등록 후 콘솔에서 확인</p></div>`
const s23 = feat(false, '03 비용 경쟁력', '도입 비용은 ZERO, 운영은 경제적으로', '이용 단가 외에 도입비·유지보수비·기술지원비가 없습니다', C.cost, cost)

const stIco = [['key', HUE.blue], ['flask', HUE.green], ['swap', HUE.violet]]
const s24 = `<section class="sec gy"><div class="wrap">${head('테스트부터 운영까지, 간편하게 바로 시작하세요', '파트너 등록하면 테스트·운영 인증키가 바로 발급됩니다')}
  <div class="g3">${C.steps.map((s, i) => `<div class="card stp"><div class="sh">${di(stIco[i][0], 26, stIco[i][1])}<span>STEP ${i + 1}</span></div><b>${s.t}</b><p>${s.d}</p></div>`).join('')}</div>
  <div class="btns c">${btn('테스트 시작하기', 'pri', 'lg')}${btn('연동 상담', 'ghost', 'lg')}</div></div></section>`

const solHue = [HUE.blue, HUE.green, HUE.sky, HUE.violet, HUE.orange, HUE.rose]
let n = 0
const s03 = `<section class="sec"><div class="wrap">${head('우리 회사에 필요한 API, 업무 목적에 맞게 선택하세요', '업무 자동화부터 고객 서비스 제공까지, 목적별로 바로 시작할 수 있습니다')}
  ${C.sol.map(g => `<h3>${g.g}</h3><div class="g3">${g.items.map(s => { const h = solHue[n++]; return `<div class="card sol"><div class="so">${di(s.k, 26, h)}<div><b>${s.t}</b><p>${s.d}</p></div></div><div class="sf"><span>${s.l}</span>${ic('arrow', 14)}</div></div>` }).join('')}</div>`).join('')}</div></section>`

const s04 = `<section class="sec gy"><div class="wrap">${head('고객이 직접 경험한 효과를 도입 사례로 확인하세요', '')}
  <div class="g3">${C.cases.map(c => `<div class="card cs"><svg width="22" height="18" viewBox="0 0 28 22"><path d="M0 22V12C0 5 4 1 11 0l1 3c-4 1-6 4-6 8h5v11zm16 0V12c0-7 4-11 11-12l1 3c-4 1-6 4-6 8h5v11z" fill="${P}" fill-opacity=".25"/></svg><p>${c.q}</p><div class="who"><b>${c.c}</b><span>${c.i} · 도입 ${c.y}</span></div></div>`).join('')}</div>
  <div class="btns c">${btn(`고객사 레퍼런스 더보기${ic('arrow', 14)}`, 'ghost')}</div></div></section>`

const s05 = `<section class="sec"><div class="wrap nar">${head('시작하기 전에 많이 묻는 것', '')}
  <div class="fq">${C.faq.map(([q, a], i) => `<div class="fi${i === 0 ? ' on' : ''}"><div class="ah"><b><em>Q</em>${q}</b>${ic(i === 0 ? 'chev' : 'plus', 16)}</div>${a ? `<p>${a}</p>` : ''}</div>`).join('')}</div>
  <div class="btns c">${btn(`질문 전체 보기${ic('arrow', 14)}`, 'ghost')}</div></div></section>`

const s06 = `<section class="cta"><i class="glow"></i><div class="wrap c"><h2>바로빌 API, 지금 무료로 시작하세요</h2><p>테스트 포인트로 실제 과금 없이 연동을 검증할 수 있습니다</p>
  <div class="btns c">${btn(`바로 시작하기${ic('arrow', 15)}`, 'pri', 'lg')}${btn('문의하기', 'ghost', 'lg')}${btn('소개자료 요청하기', 'ghost', 'lg')}</div></div></section>`

const site = [['개발자 문서', ['REST API 가이드', 'REST API 레퍼런스', 'SOAP API 가이드', '오류코드 조회', '샘플 다운로드']]]
const foot = `<footer><div class="wrap fo"><div class="fl">${logo('#171717', 16)}<p><b>(주)케이넷</b> · 대표 이천호<br>광주광역시 북구 첨단과기로208번길 43-22, B1901~1903<br>사업자등록번호 416-81-38772 · 통신판매업신고 제2010-75호<br>고객센터 1544-9256 (평일 09:00~18:00)</p><small>© 2026 BAROBILL (KNET Co., Ltd.)</small></div>
  <div class="fc">${[...C.products, ...site].map(([g, its]) => `<div><b>${g}</b>${its.map(x => `<span>${x}</span>`).join('')}</div>`).join('')}</div></div></footer>`

const css = `@font-face{font-family:Pretendard;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0}body{width:1440px;font-family:Pretendard,sans-serif;background:#fff;color:#171717;-webkit-font-smoothing:antialiased;letter-spacing:-.01em}
svg{display:block;flex-shrink:0}pre{font-family:'JetBrains Mono',ui-monospace,Menlo,monospace}b{font-weight:700}
.wrap{width:1216px;margin:0 auto;position:relative}.wrap.nar{width:880px}.c{text-align:center}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:44px;padding:0 20px;border-radius:8px;font-size:15px;font-weight:700;white-space:nowrap}.btn.sm{height:34px;padding:0 14px;font-size:13px}.btn.lg{height:48px;padding:0 24px;font-size:15px}
.btn.pri{background:${P};color:#fff;box-shadow:0 1px 2px rgba(41,98,255,.25)}.btn.ghost{background:#fff;border:1px solid #e3e6ec;color:#262626}
.btns{display:flex;gap:10px;margin-top:40px}.btns.c{justify-content:center}
.gnb{height:60px;border-bottom:1px solid #f0f1f4;background:#fff}.gi{height:60px;display:flex;align-items:center}.gi nav{display:flex;gap:28px;margin-left:40px;font-size:14px;font-weight:500;color:#525252}.gr{margin-left:auto;display:flex;align-items:center;gap:18px;font-size:14px;color:#525252}
.hero{position:relative;overflow:hidden;padding:96px 0 104px}.glow{position:absolute;left:50%;top:180px;width:1100px;height:560px;transform:translateX(-50%);background:radial-gradient(closest-side,rgba(41,98,255,.10),rgba(115,87,255,.05) 55%,rgba(255,255,255,0));pointer-events:none}
.badge{display:inline-flex;align-items:center;gap:8px;height:28px;padding:0 12px;border-radius:999px;background:#eef3ff;border:1px solid #dbe5ff;color:${P};font-size:12.5px;font-weight:600}.badge i{width:6px;height:6px;border-radius:50%;background:${P}}
.hero h1{margin-top:24px;font-size:52px;line-height:66px;font-weight:800;letter-spacing:-.03em}.lead{margin-top:20px;font-size:17px;line-height:28px;color:#525252}
.hwin{width:760px;margin:64px auto 0;text-align:left;position:relative}.mock{margin-top:10px;font-size:12px;color:#a3a3a3;text-align:right}
.win{border:1px solid #e9ebf0;border-radius:12px;background:#fff;box-shadow:0 1px 2px rgba(16,24,40,.04),0 24px 48px -12px rgba(23,40,90,.12);overflow:hidden}
.wb{height:44px;display:flex;align-items:center;gap:12px;padding:0 16px;border-bottom:1px solid #f0f1f4;background:#fff}.dots{display:flex;gap:6px}.dots i{width:10px;height:10px;border-radius:50%;background:#ff5f57}.dots i:nth-child(2){background:#febc2e}.dots i:nth-child(3){background:#28c840}.fn{font-size:12.5px;color:#a3a3a3;font-family:ui-monospace,Menlo,monospace}
.win pre{padding:24px 28px;font-size:13.5px;line-height:23px;color:#404040;white-space:pre}.win .k{color:#d6336c;font-weight:500}.win .s{color:#2b8a3e;font-weight:500}.win .f{color:${P};font-weight:500}.win .c{color:#a3a3a3;font-weight:400}
.win.dk{border-color:#1f2433;background:#161a26}.win.dk .wb{background:#fff;border-bottom:1px solid #eceef2}.win.dk pre{color:#d4d8e3;padding:28px 32px;font-size:14px;line-height:24px}.win.dk .k{color:#ff7aa8}.win.dk .s{color:#7ee2a1}.win.dk .f{color:#82aaff}.win.dk .c{color:#6b7389}
.tabs{display:flex;gap:4px;height:44px}.tabs span{display:flex;align-items:center;padding:0 12px;font-size:13px;color:#737373;border-bottom:2px solid transparent}.tabs span.on{color:${P};font-weight:700;border-color:${P}}.cp{margin-left:auto;display:flex;align-items:center;gap:4px;font-size:12px;color:#a3a3a3}
.band{padding:8px 0 72px}.band p{text-align:center;font-size:14px;color:#8a8a8a}.lgs{margin-top:24px;display:flex;justify-content:space-between;align-items:center;padding:0 40px}.lgs span{font-size:17px;font-weight:800;color:#b8bcc6;letter-spacing:-.02em}
.sec{padding:120px 0;border-top:1px solid #f0f1f4}.sec.gy{background:#f8f9fb;border-top:0}
.hd{text-align:center;margin-bottom:56px}.hd h2{font-size:36px;line-height:48px;font-weight:800;letter-spacing:-.03em}.hd p{margin-top:12px;font-size:16px;line-height:26px;color:#737373}.cta h2{font-size:40px;line-height:52px;font-weight:800;letter-spacing:-.03em}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.card{background:#fff;border:1px solid #eceef2;border-radius:12px;padding:28px}
.why b{display:block;margin-top:20px;font-size:18px}.why p{margin-top:10px;font-size:14.5px;line-height:24px;color:#737373}.why em{display:inline-block;margin-top:20px;font-style:normal;font-size:12.5px;font-weight:600;color:#525252;background:#f5f6f8;padding:5px 10px;border-radius:6px}
.g75{display:grid;grid-template-columns:7fr 5fr;gap:64px;align-items:center}.g75.rev .pn{order:2}.g75.rev{grid-template-columns:5fr 7fr}.g75.rev .ft{order:1}
.eb{font-size:13px;font-weight:700;color:${P}}
.acc{margin-top:16px;border-top:1px solid #e9ebf0}.ai{border-bottom:1px solid #e9ebf0;padding:20px 0}.ah{display:flex;justify-content:space-between;align-items:center;gap:16px;color:#a3a3a3}.ah b{font-size:17px;color:#171717}.ai:not(.on) .ah b{color:#525252;font-weight:600}.ai p{margin-top:10px;font-size:14.5px;line-height:24px;color:#737373}
.note{margin-top:24px;display:flex;align-items:center;gap:8px;font-size:14px;color:#525252}
.st{padding:24px}.sth{display:flex;justify-content:space-between;align-items:center;padding-bottom:16px;border-bottom:1px solid #f0f1f4}.sth b{font-size:15px}.ok{display:flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;color:#12a35b}.ok i{width:7px;height:7px;border-radius:50%;background:#12a35b}
.sr{display:grid;grid-template-columns:150px 1fr 36px;gap:16px;align-items:center;padding:13px 0;font-size:13.5px;color:#404040}.bars{display:flex;gap:3px}.bars i{flex:1;height:22px;border-radius:2px;background:#4cc38a}.bars i:nth-child(17){background:#c7ead6}.sr em{font-style:normal;font-size:12px;color:#12a35b;font-weight:600}
.stf{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;padding-top:16px;border-top:1px solid #f0f1f4}.stf span{display:flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;color:#404040;background:#f5f7ff;padding:6px 10px;border-radius:6px}
.ai-row{display:flex;gap:8px;margin-top:16px}.ai-row span{display:flex;align-items:center;gap:6px;height:34px;padding:0 12px;background:#fff;border:1px solid #eceef2;border-radius:8px;font-size:13px;font-weight:600;color:#404040}
.cost{padding:8px 28px 20px}.cth{display:flex;justify-content:space-between;padding:18px 0;border-bottom:1px solid #f0f1f4;font-size:13px;color:#8a8a8a;font-weight:600}.cth span{color:${P}}
.cr{display:flex;justify-content:space-between;align-items:center;padding:16px 0;border-bottom:1px solid #f5f6f8;font-size:15px}.cr span{display:flex;align-items:center;gap:10px;color:#404040}.cr b{font-size:16px;color:${P}}.cr.tot{border-bottom:0}.cr.tot b{color:#171717;font-size:15px}
.stp .sh{display:flex;justify-content:space-between;align-items:center}.stp .sh span{font-size:12px;font-weight:700;color:#a3a3a3;letter-spacing:.04em}.stp b{display:block;margin-top:24px;font-size:18px}.stp p{margin-top:10px;font-size:14.5px;line-height:24px;color:#737373}
h3{font-size:15px;font-weight:700;color:#525252;margin:0 0 16px}h3+.g3{margin-bottom:40px}.g3+h3{margin-top:0}
.sol{padding:0;display:flex;flex-direction:column}.so{display:flex;gap:16px;padding:24px 24px 28px}.so b{font-size:16.5px;display:block}.so p{margin-top:6px;font-size:14px;line-height:22px;color:#737373}.sf{margin-top:auto;display:flex;justify-content:space-between;align-items:center;padding:14px 24px;border-top:1px solid #f0f1f4;font-size:13px;color:#8a8a8a}
.cs{display:flex;flex-direction:column}.cs p{margin-top:16px;font-size:15px;line-height:26px;color:#262626}.who{margin-top:auto;padding-top:24px}.who b{display:block;font-size:14.5px}.who span{font-size:13px;color:#8a8a8a}
.fq{border-top:1px solid #e9ebf0}.fi{border-bottom:1px solid #e9ebf0;padding:22px 4px}.fi .ah b{display:flex;gap:12px;font-size:16.5px;font-weight:600}.fi .ah em{font-style:normal;color:${P};font-weight:800}.fi p{margin:12px 0 0 28px;font-size:14.5px;line-height:24px;color:#737373}
.cta{position:relative;overflow:hidden;padding:136px 0;border-top:1px solid #f0f1f4}.cta .glow{top:40px;height:420px}.cta p{margin-top:14px;font-size:16px;color:#737373}
footer{border-top:1px solid #f0f1f4;padding:56px 0 64px;background:#fff}.fo{display:flex;justify-content:space-between}.fl p{margin-top:20px;font-size:12.5px;line-height:21px;color:#8a8a8a}.fl p b{color:#525252}.fl small{display:block;margin-top:16px;font-size:12px;color:#a3a3a3}
.fc{display:flex;gap:56px}.fc div{display:flex;flex-direction:column;gap:9px}.fc b{font-size:13px;color:#262626;margin-bottom:4px}.fc span{font-size:12.5px;color:#8a8a8a}`

const html = `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=1440"><title>Main v10 Clean Dev</title><style>${css}</style></head><body>${gnb}${hero}${band}${why}${s21}${s22}${s23}${s24}${s03}${s04}${s05}${s06}${foot}</body></html>`
mkdirSync(resolve(here, 'out'), { recursive: true })
writeFileSync(resolve(here, 'out/main-v10-clean.html'), html)
console.log('out/main-v10-clean.html', (html.length / 1024).toFixed(0) + 'KB')
