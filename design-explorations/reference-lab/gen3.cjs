const fs=require('fs');
const page=(w,h,body)=>`<!DOCTYPE html><html><head><meta charset="utf-8"><style>html,body{margin:0;background:#000}#c{width:${w}px;height:${h}px;overflow:hidden}</style></head><body><div id="c">${body}</div></body></html>`;
const grain=(id,op,f=.85)=>`<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${f}" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 ${op} 0"/></filter>`;
const blur=(id,s)=>`<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${s}"/></filter>`;
// p11 v3: 진단 = "빛 경계는 어두운 면이 빛을 가리는 '차폐 경계'라서 위쪽만 날카롭고 아래는 부드럽다"
fs.writeFileSync('p11_v3.html',page(368,654,`<svg width="368" height="654"><defs>${blur('b30',30)}${blur('b18',18)}${blur('b2',1.6)}${grain('g',.09)}
<linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#03117a"/><stop offset=".5" stop-color="#03138c"/><stop offset=".78" stop-color="#030e84"/><stop offset="1" stop-color="#01093a"/></linearGradient>
<linearGradient id="occ" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#040c56"/><stop offset="1" stop-color="#03106e"/></linearGradient></defs>
<rect width="368" height="654" fill="url(#lg)"/>
<path d="M-40 150 C 60 120 200 150 300 190 C 360 215 340 300 260 320 C 170 345 60 330 -40 380 Z" fill="#0560f0" filter="url(#b30)"/>
<path d="M40 130 C 120 120 230 160 300 200 C 320 240 280 290 200 300 C 130 305 60 290 30 260 Z" fill="#0a74ff" filter="url(#b18)" opacity=".9"/>
<path d="M-10 -10 L 380 -10 L 380 270 C 350 250 330 225 310 205 C 250 160 170 130 110 100 C 80 80 70 40 60 -10 Z" fill="url(#occ)" filter="url(#b2)"/>
<path d="M-40 -10 L 50 -10 C 60 60 70 100 20 120 L -40 140 Z" fill="#040c5e" filter="url(#b18)" opacity=".7"/>
<path d="M-40 300 C 0 340 30 360 -40 420 Z" fill="#041c9a" filter="url(#b18)"/>
<path d="M-40 560 C 40 500 120 470 200 500 C 270 525 320 470 420 440 L 420 700 L -40 700 Z" fill="#01093e" filter="url(#b18)"/>
<rect width="368" height="654" filter="url(#g)"/></svg>`));
// p22 v3: 진단 = "두께 면의 좌우 스펙큘러, 앞 모서리 채도 높은 블루, 윗판 빛이 아랫판 안쪽에 고임"
const iso=(cx,cy)=>`translate(${cx} ${cy}) scale(1 .5) rotate(45) translate(-100 -100)`;
const plate=(cy,id,c)=>`<g>
<ellipse cx="184" cy="${cy+44}" rx="140" ry="40" fill="${c.glow}" filter="url(#bl)" opacity=".5"/>
<rect width="200" height="200" rx="30" transform="${iso(184,cy+6)}" fill="url(#${id}e)"/>
<rect width="200" height="200" rx="30" transform="${iso(184,cy)}" fill="url(#${id}f)"/>
<ellipse cx="184" cy="${cy-6}" rx="70" ry="26" fill="${c.pool}" filter="url(#b14)" opacity="${c.poolOp}"/>
<rect width="200" height="200" rx="30" transform="${iso(184,cy)}" fill="none" stroke="url(#${id}r)" stroke-width="1.6"/>
<ellipse cx="45" cy="${cy+4}" rx="10" ry="4" fill="#fff" filter="url(#b3)" opacity="${c.spec}"/>
<ellipse cx="323" cy="${cy+4}" rx="8" ry="3" fill="#fff" filter="url(#b3)" opacity="${c.spec*.8}"/>
<defs>
<linearGradient id="${id}f" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="200" y2="200"><stop offset="0" stop-color="${c.back}"/><stop offset=".6" stop-color="${c.mid}"/><stop offset="1" stop-color="${c.front}"/></linearGradient>
<linearGradient id="${id}e" gradientUnits="userSpaceOnUse" x1="0" y1="200" x2="200" y2="0"><stop offset="0" stop-color="${c.edgeL}"/><stop offset=".5" stop-color="${c.edge}"/><stop offset="1" stop-color="${c.edgeR}"/></linearGradient>
<linearGradient id="${id}r" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="200" y2="200"><stop offset="0" stop-color="#fff" stop-opacity=".15"/><stop offset=".55" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="${c.rimF}" stop-opacity=".95"/></linearGradient></defs></g>`;
fs.writeFileSync('p22_v3.html',page(368,736,`<svg width="368" height="736"><defs>${blur('bl',24)}${blur('b14',14)}${blur('b3',3)}${grain('g',.05,.9)}
<radialGradient id="bg" cx=".5" cy=".55" r=".7"><stop offset="0" stop-color="#060d1b"/><stop offset="1" stop-color="#02040a"/></radialGradient></defs>
<rect width="368" height="736" fill="url(#bg)"/>
${plate(492,'pb',{glow:'#1a66f0',back:'#5fb4f6',mid:'#54a6fb',front:'#4c86fb',pool:'#9fd8ff',poolOp:.45,edgeL:'#36d0ff',edge:'#1f6ff5',edgeR:'#cfe6ff',rimF:'#6fc0ff',spec:.8})}
${plate(380,'pm',{glow:'#2c6fd0',back:'#3f6cad',mid:'#5d9fe0',front:'#78bdf5',pool:'#bfe2ff',poolOp:.35,edgeL:'#ffffff',edge:'#b7d3f2',edgeR:'#ffffff',rimF:'#f0f6ff',spec:1})}
${plate(262,'pt',{glow:'#0b2a80',back:'#0b1f4c',mid:'#0a2c6c',front:'#023a95',pool:'#1d5ae0',poolOp:.35,edgeL:'#1b3fd9',edge:'#0d2aa8',edgeR:'#3a6cff',rimF:'#3d73ff',spec:.25})}
<rect width="368" height="736" filter="url(#g)"/></svg>`));
