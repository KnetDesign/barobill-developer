const fs=require('fs');
const page=(w,h,body,css='')=>`<!DOCTYPE html><html><head><meta charset="utf-8"><style>html,body{margin:0;background:#000}#c{width:${w}px;height:${h}px;position:relative;overflow:hidden}${css}</style></head><body><div id="c">${body}</div></body></html>`;
// ---------- p11 v1: 말로만 ("딥 일렉트릭 블루 그레인 그라디언트, 부드러운 빛 소용돌이")
fs.writeFileSync('p11_v1.html',page(368,654,'',`#c{background:radial-gradient(60% 40% at 50% 30%,rgba(96,165,250,.8),transparent 70%),linear-gradient(160deg,#1e3a8a,#2563eb 55%,#1e40af)}`));
// ---------- p11 v2: 측정값 기반 (샘플 색 #040c56 / #076ef9 / #041c9a / #01093e, 명도 분포, grain≈1.4)
const grain=(id,op,f=.85)=>`<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${f}" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 ${op} 0"/></filter>`;
fs.writeFileSync('p11_v2.html',page(368,654,`<svg width="368" height="654" viewBox="0 0 368 654">
<defs><filter id="b40" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40"/></filter>
<filter id="b22" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22"/></filter>
<filter id="b12" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="12"/></filter>${grain('g',.09)}
<linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#040c56"/><stop offset=".45" stop-color="#03138a"/><stop offset=".75" stop-color="#030e84"/><stop offset="1" stop-color="#01093a"/></linearGradient></defs>
<rect width="368" height="654" fill="url(#lg)"/>
<path d="M-40 230 C 60 190 160 300 260 330 S 420 300 420 300 L 420 520 L -40 520 Z" fill="#041c9a" filter="url(#b40)" opacity=".9"/>
<path d="M-20 120 C 70 70 150 150 240 150 C 300 150 320 200 300 240 C 270 300 150 280 70 320 C 10 350 -30 330 -30 300 Z" fill="#0657e8" filter="url(#b22)"/>
<path d="M90 140 C 150 130 210 170 260 175 C 285 185 280 225 250 240 C 200 260 150 240 110 250 C 80 230 70 170 90 140 Z" fill="#0a75ff" filter="url(#b12)" opacity=".85"/>
<path d="M-40 540 C 60 470 150 470 230 520 S 360 500 420 460 L 420 700 L -40 700 Z" fill="#01093e" filter="url(#b12)"/>
<path d="M-40 -20 L 420 -20 L 420 60 C 300 110 150 40 -40 90 Z" fill="#040c56" filter="url(#b22)"/>
<rect width="368" height="654" filter="url(#g)"/></svg>`));
// ---------- p22 v1: 말로만 ("검은 배경 위 3단 유리판 아이소메트릭, 블루 글로우")
const plateV1=(y,c)=>`<div style="position:absolute;left:84px;top:${y}px;width:200px;height:200px;border-radius:32px;background:${c};border:1px solid rgba(255,255,255,.35);backdrop-filter:blur(10px);box-shadow:0 0 40px rgba(59,130,246,.6);transform:rotateX(60deg) rotateZ(45deg)"></div>`;
fs.writeFileSync('p22_v1.html',page(368,736,`<div style="position:absolute;inset:0;perspective:900px">${plateV1(150,'rgba(59,130,246,.35)')}${plateV1(270,'rgba(147,197,253,.35)')}${plateV1(390,'rgba(96,165,250,.45)')}</div>`,`#c{background:#0b0f1a}`));
// ---------- p22 v2: 측정값 기반 (판 위치·면 그라디언트·림 하이라이트·두께·판 사이 발광)
const iso=(cx,cy)=>`translate(${cx} ${cy}) scale(1 .5) rotate(45) translate(-100 -100)`;
const plate=(cy,id,top,front,rim,edge,glow,rimOp)=>`
<g><ellipse cx="184" cy="${cy+40}" rx="150" ry="46" fill="${glow}" filter="url(#bl)" opacity=".55"/>
<rect width="200" height="200" rx="30" transform="${iso(184,cy+7)}" fill="${edge}"/>
<rect width="200" height="200" rx="30" transform="${iso(184,cy)}" fill="url(#${id})"/>
<rect width="200" height="200" rx="30" transform="${iso(184,cy)}" fill="none" stroke="${rim}" stroke-width="2.4" opacity="${rimOp}"/>
<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="200" y2="200"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${front}"/></linearGradient></defs></g>`;
fs.writeFileSync('p22_v2.html',page(368,736,`<svg width="368" height="736" viewBox="0 0 368 736">
<defs><filter id="bl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22"/></filter>
<radialGradient id="bg" cx=".5" cy=".55" r=".7"><stop offset="0" stop-color="#07101f"/><stop offset="1" stop-color="#02040a"/></radialGradient>${grain('g',.05,.9)}</defs>
<rect width="368" height="736" fill="url(#bg)"/>
${plate(500,'pb','#50acf3','#4f89fc','#9fd3ff','#1f7cf5','#1d6ff0',.9)}
${plate(392,'pm','#4977b7','#67b6f6','#e6f1fb','#9cc7ef','#3b7bd0',1)}
${plate(268,'pt','#0a1e4a','#02398f','#2b61e6','#1240c0','#0b2a80',.85)}
<rect width="368" height="736" filter="url(#g)"/></svg>`));
