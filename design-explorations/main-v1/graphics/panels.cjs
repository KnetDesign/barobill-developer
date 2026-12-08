const fs=require('fs');const p17=require('./p17.cjs'),p02=require('./p02.cjs');
const page=(w,h,inner)=>`<!DOCTYPE html><html><body style="margin:0"><div id="c" style="width:${w}px;height:${h}px;overflow:hidden;position:relative">${inner}</div></body></html>`;
const at=(svg,x,y,extra='')=>`<div style="position:absolute;left:${x}px;top:${y}px;${extra}">${svg}</div>`;
// 02-2: p17 그대로(패널 비율 근접) — 696x761 로 그려 위쪽 712 사용
fs.writeFileSync('pn_air1.html',page(696,712,at(p17(696,761),0,-20)));
// 02-3: p02 구체를 오른쪽 위로, 블레이드가 설문 카드 뒤로 — 원본 비율 유지 (736x1309 → 0.62배)
fs.writeFileSync('pn_air2.html',page(696,712,at(p02(696,1238,{grain:.08,cx:548,cy:300,r:118,len:1.6,peach:'#FAD3B6',peach2:'#FBE6D8'}),0,0)));
// 04 피처: p17 아치 윗부분
fs.writeFileSync('pn_case.html',page(696,448,at(p17(820,895),-80,-40)));
// CTA: p17 좌우 반전 크게, 아치가 화면을 가로지름
fs.writeFileSync('pn_cta.html',page(1440,400,'<div style="position:absolute;inset:0;background:linear-gradient(90deg,#EEF3F8,#E3ECF5)"></div>'+at(p17(760,829,{nobg:1}),-260,-60,'-webkit-mask-image:linear-gradient(90deg,#000 55%,transparent 92%),linear-gradient(0deg,transparent 0,#000 0);mask-image:linear-gradient(90deg,#000 55%,transparent 92%)')+at(p17(600,655,{nobg:1}),1000,-150,'transform:scaleX(-1);-webkit-mask-image:linear-gradient(90deg,#000 55%,transparent 92%),linear-gradient(0deg,transparent 0,#000 0);mask-image:linear-gradient(90deg,#000 55%,transparent 92%)')+'<svg style="position:absolute;inset:0" width="1440" height="400"><filter id="gg" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .05 0"/></filter><rect width="1440" height="400" filter="url(#gg)"/></svg>'));
// 02-1: p17 반전, 낮은 대비(카드 가독)
fs.writeFileSync('pn_air3.html',page(696,712,at(p17(900,982),-120,-60,'transform:scaleX(-1);opacity:.55')+'<div style="position:absolute;inset:0;background:rgba(244,249,254,.35)"></div>'));
