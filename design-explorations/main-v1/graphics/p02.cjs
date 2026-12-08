const fs=require('fs');
// p02 재현: 왼쪽 피치 빛·오른쪽 블루 면 위의 매트 구체 + 구체 아래로 떨어지는 블루 블레이드
module.exports=(W=736,H=1309,o={})=>{const s=W/736,t=H/1309;const X=x=>(x*s).toFixed(1),Y=y=>(y*t).toFixed(1);const P=(x,y)=>X(x)+' '+Y(y);
const cx=o.cx??389, cy=o.cy??533, r=o.r??219; const k=r/219; const sx=cx+196*k, sy=cy+119*k, ex=sx-366*k*(o.len??1), ey=sy+657*k*(o.len??1);
return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${o.peach??'#FBBF92'}"/><stop offset=".3" stop-color="${o.peach2??'#FCDCC6'}"/><stop offset=".55" stop-color="#E4EAF6"/><stop offset=".8" stop-color="#B3CDF6"/><stop offset="1" stop-color="#A3C4F6"/></linearGradient>
<radialGradient id="top" cx=".85" cy="0" r=".8"><stop offset="0" stop-color="#A9C6F5" stop-opacity=".9"/><stop offset="1" stop-color="#C9DAF5" stop-opacity="0"/></radialGradient>
<radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".95"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>
<linearGradient id="sph" x1="0" y1=".15" x2="1" y2=".85"><stop offset="0" stop-color="#F28A3E"/><stop offset=".22" stop-color="#F7BE95"/><stop offset=".48" stop-color="#F1EEF1"/><stop offset=".75" stop-color="#C5D6F6"/><stop offset="1" stop-color="#93B4F2"/></linearGradient><radialGradient id="sphB" cx=".78" cy=".62" r=".42"><stop offset="0" stop-color="#6F9AF0" stop-opacity=".85"/><stop offset="1" stop-color="#6F9AF0" stop-opacity="0"/></radialGradient>
<radialGradient id="sphHi" cx=".38" cy=".5" r=".45"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".45"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>
<linearGradient id="blade" gradientUnits="userSpaceOnUse" x1="${X(sx-65*k)}" y1="${Y(sy+128*k)}" x2="${X(sx-291*k)}" y2="${Y(sy+1*k)}"><stop offset="0" stop-color="#0A50E4"/><stop offset=".3" stop-color="#2E6EEA"/><stop offset=".65" stop-color="#9DBBF2" stop-opacity=".85"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient>
<linearGradient id="mkg" gradientUnits="userSpaceOnUse" x1="0" y1="${Y(sy)}" x2="0" y2="${Y(ey)}"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity=".1"/></linearGradient><mask id="mk"><rect width="${W}" height="${H}" fill="url(#mkg)"/></mask>
<filter id="b40" filterUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><feGaussianBlur stdDeviation="${40*s}"/></filter>
<filter id="b6" filterUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><feGaussianBlur stdDeviation="${5*s}"/></filter>
<filter id="g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 ${o.grain??.1} 0"/></filter>
</defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/><rect width="${W}" height="${H*.5}" fill="url(#top)"/><ellipse cx="${X(300)}" cy="${Y(230)}" rx="${X(230)}" ry="${Y(260)}" fill="url(#glow)" filter="url(#b40)" opacity=".8"/>
<ellipse cx="${X(330)}" cy="${Y(1000)}" rx="${X(170)}" ry="${Y(360)}" fill="url(#glow)" filter="url(#b40)"/>
<path d="M${P(cx+170*k,0)} C${P(cx+170*k,cy-130*k)} ${P(sx-80*k,sy+250*k)} ${P(ex+110*k,ey)}" stroke="#FFFFFF" stroke-width="${120*s}" fill="none" opacity=".7" filter="url(#b40)"/>
<path d="M${P(sx,sy)} L${P(ex,ey)} L${P(ex+200*k,ey)} L${P(sx+55*k,sy-12*k)} Z" fill="#FFFFFF" opacity=".55" filter="url(#b6)"/>
<g mask="url(#mk)"><path d="M${P(sx,sy)} L${P(ex,ey)} L${P(ex-500*k,ey)} L${P(cx-r*1.4,cy+r*.75)} L${P(cx,cy+r*.75)} Z" fill="url(#blade)"/></g>
<path d="M${P(sx,sy)} L${P(ex,ey)}" stroke="#0A4FE0" stroke-width="${1.5*s}" opacity=".35"/>
<circle cx="${X(cx)}" cy="${Y(cy)}" r="${X(r)}" fill="url(#sph)"/><circle cx="${X(cx)}" cy="${Y(cy)}" r="${X(r)}" fill="url(#sphB)"/>

<rect width="${W}" height="${H}" filter="url(#g)"/>
</svg>`};
if(require.main===module)fs.writeFileSync('p02_v5.html',`<!DOCTYPE html><html><body style="margin:0"><div id="c" style="width:736px;height:1309px">${module.exports()}</div></body></html>`);
