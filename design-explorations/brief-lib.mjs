/**
 * 브리핑 사이트용 공통 요소 — 정적 시안(v10·v11)에 웹사이트 기본 인터랙션을 붙인다.
 *  - [data-acc] 아코디언(한 번에 하나, 부드럽게 펼침) · [data-tabs] 탭 · 스크롤 시 GNB 그림자
 *  - .hb 모바일 메뉴(드로어) · [data-rv] 스크롤 등장 · [data-copy] 복사 피드백
 *  - 키보드 ←/→/Esc를 상위 브리핑 화면으로 전달(postMessage)
 */
import { readFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
const here = dirname(fileURLToPath(import.meta.url))

// FAQ 전체 답변 — 와이어프레임 원문(05 자주 묻는 질문)
export const FAQ = [
  ['요금은 어떻게 정해지나요?', '상품마다 다릅니다. 세금계산서·문자처럼 처리한 건수만큼 내는 상품이 있고, 계좌·카드·홈택스 조회처럼 등록한 계좌·카드·사업자 수만큼 매월 내는 상품이 있습니다. 상품별 단가는 파트너 등록 후 콘솔에서 확인할 수 있습니다.'],
  ['월 기본료나 초기 연동비가 있나요?', '월 기본료와 초기 연동비는 없습니다. 언제든 해지할 수 있습니다.'],
  ['어디까지 테스트할 수 있나요?', '운영과 같은 테스트 환경에서 연동을 미리 확인할 수 있습니다. 세금계산서·현금영수증은 국세청으로 실제 전송하는 단계만 빠집니다. 파트너 등록하면 테스트 포인트 1만 점이 지급됩니다.'],
  ['가입부터 운영 전환까지 얼마나 걸리나요?', '파트너로 등록하면 승인을 기다리지 않고 바로 테스트를 시작할 수 있습니다. 운영 적용까지 걸리는 기간은 연동 개발과 테스트 진행에 따라 다릅니다. 테스트를 마치면 운영용 인증키로 바꾸고, 필요한 서비스를 신청해 이용하시면 됩니다.'],
  ['사용자 수나 계정 수에 제한이 있나요? 늘리면 비용이 드나요?', '계정 수에 제한이 없고, 계정을 늘려도 추가 요금은 없습니다. 요금은 이용한 서비스만큼만 포인트에서 차감됩니다.']
]

export const NAV = ['API 소개', 'API 개발 문서', '요금 안내', '고객지원·리소스']

// 폰트: 브리핑 사이트에서는 공용 파일을 상대 경로로, 단독 파일(Figma 임포트)에서는 base64 내장
export const fontFace = (brief) => brief
  ? `@font-face{font-family:Pretendard;src:url(../assets/PretendardVariable.woff2) format('woff2');font-weight:100 900;font-display:swap}`
  : `@font-face{font-family:Pretendard;src:url(data:font/woff2;base64,${readFileSync(resolve(here, '../node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2')).toString('base64')}) format('woff2');font-weight:100 900}`

// 공통 인터랙션 CSS
export const RT_CSS = `
html{scroll-behavior:smooth}
.ap{display:grid;grid-template-rows:0fr;transition:grid-template-rows .32s ease}.ap>div{overflow:hidden}.on>.ap{grid-template-rows:1fr}
.ah{cursor:pointer;width:100%;background:none;border:0;font:inherit;color:inherit;text-align:left}
.ah svg{transition:transform .25s ease}.on>.ah svg.rot{transform:rotate(180deg)}.on>.ah svg.rot45{transform:rotate(45deg)}
.gnb{position:sticky;top:0;z-index:50;transition:box-shadow .2s,background .2s}.gnb.scrolled{box-shadow:0 1px 0 rgba(16,24,40,.06),0 8px 24px -12px rgba(16,24,40,.18)}
.btn{cursor:pointer;transition:transform .15s ease,box-shadow .2s,background .2s,filter .2s}.btn:hover{transform:translateY(-1px);filter:brightness(1.06)}.btn:active{transform:none}
.drawer{position:fixed;inset:0;z-index:80;visibility:hidden}.drawer .dim{position:absolute;inset:0;background:rgba(6,12,30,.45);opacity:0;transition:opacity .25s}
.drawer .panel{position:absolute;top:0;right:0;bottom:0;width:min(86vw,360px);background:#fff;padding:20px 24px;transform:translateX(100%);transition:transform .3s ease;display:flex;flex-direction:column;gap:4px;box-shadow:-20px 0 40px -20px rgba(0,0,0,.3)}
.menu-open .drawer{visibility:visible}.menu-open .drawer .dim{opacity:1}.menu-open .drawer .panel{transform:none}
.drawer .panel a{display:block;padding:14px 4px;border-bottom:1px solid #eef0f4;font-size:16px;font-weight:600;color:#171717;text-decoration:none}
.drawer .x{align-self:flex-end;background:none;border:0;font-size:26px;line-height:1;cursor:pointer;color:#404040;padding:4px}
.drawer .panel .btn{margin-top:16px}
html.js [data-rv]{opacity:0;transform:translateY(18px);transition:opacity .6s ease,transform .6s ease}html.js [data-rv].in{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){html.js [data-rv]{opacity:1;transform:none;transition:none}*{animation:none!important;transition:none!important}}
`

// 공통 인터랙션 JS
export const RT_JS = `
document.documentElement.classList.add('js');
addEventListener('keydown',function(e){if(['ArrowLeft','ArrowRight','Escape'].indexOf(e.key)>-1){try{parent.postMessage({bbKey:e.key},'*')}catch(_){}}});
document.addEventListener('DOMContentLoaded',function(){
  document.querySelectorAll('[data-acc]').forEach(function(g){g.querySelectorAll(':scope>.ai').forEach(function(it){var h=it.querySelector('.ah');if(!h)return;h.addEventListener('click',function(){var was=it.classList.contains('on');g.querySelectorAll(':scope>.ai').forEach(function(x){x.classList.remove('on');var b=x.querySelector('.ah');b&&b.setAttribute('aria-expanded','false')});if(!was){it.classList.add('on');h.setAttribute('aria-expanded','true')}})})});
  document.querySelectorAll('[data-tabs]').forEach(function(t){var bs=t.querySelectorAll('[data-tab]');bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.classList.toggle('on',x===b)});var root=t.closest('[data-tabroot]')||document;root.querySelectorAll('[data-panel]').forEach(function(p){p.hidden=p.getAttribute('data-panel')!==b.getAttribute('data-tab')})})})});
  var g=document.querySelector('.gnb');var onS=function(){g&&g.classList.toggle('scrolled',scrollY>8)};addEventListener('scroll',onS,{passive:true});onS();
  document.querySelectorAll('.hb').forEach(function(b){b.addEventListener('click',function(){document.body.classList.add('menu-open')})});
  document.querySelectorAll('.drawer .dim,.drawer .x,.drawer a').forEach(function(b){b.addEventListener('click',function(){document.body.classList.remove('menu-open')})});
  document.querySelectorAll('[data-copy]').forEach(function(b){b.addEventListener('click',function(){var o=b.innerHTML;b.textContent='복사됨';setTimeout(function(){b.innerHTML=o},1400)})});
  document.querySelectorAll('a[href="#"]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault()})});
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});document.querySelectorAll('[data-rv]').forEach(function(el){io.observe(el)})}else{document.querySelectorAll('[data-rv]').forEach(function(el){el.classList.add('in')})}
});
`

export const drawer = (logoSvg, cta) => `<div class="drawer" aria-hidden="true"><div class="dim"></div><div class="panel"><button class="x" aria-label="메뉴 닫기">×</button>${logoSvg}${NAV.map(n => `<a href="#">${n}</a>`).join('')}<a href="#">로그인</a>${cta}</div></div>`
