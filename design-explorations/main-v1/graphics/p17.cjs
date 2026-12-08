const fs=require('fs');
// p17 재현: 반투명 매트 유리 리본이 아치를 그리며 왼쪽 아래→위→오른쪽 아래로 접혀 내려감
module.exports=(W=736,H=803,o={})=>{const s=W/736, t=H/803;
const P=(x,y)=>`${(x*s).toFixed(1)} ${(y*t).toFixed(1)}`;
return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EEF3F8"/><stop offset=".5" stop-color="#E3ECF5"/><stop offset="1" stop-color="#D9E7F3"/></linearGradient>
<radialGradient id="bgL" cx=".25" cy=".08" r=".6"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".9"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>
<linearGradient id="front" gradientUnits="userSpaceOnUse" x1="${P(0,520).split(' ')[0]}" y1="${P(0,520).split(' ')[1]}" x2="${P(620,200).split(' ')[0]}" y2="${P(620,200).split(' ')[1]}">
 <stop offset="0" stop-color="#3B83EA"/><stop offset=".28" stop-color="#6FA6EC"/><stop offset=".62" stop-color="#B9D3EE"/><stop offset="1" stop-color="#D6E6F3"/></linearGradient>
<linearGradient id="frontV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".35"/><stop offset=".5" stop-color="#FFFFFF" stop-opacity="0"/><stop offset="1" stop-color="#8FE7EA" stop-opacity=".35"/></linearGradient>
<linearGradient id="back" gradientUnits="userSpaceOnUse" x1="${P(680,150).split(' ')[0]}" y1="${P(680,150).split(' ')[1]}" x2="${P(560,803).split(' ')[0]}" y2="${P(470,803).split(' ')[1]}">
 <stop offset="0" stop-color="#5C9BE6"/><stop offset=".35" stop-color="#8DBCEA"/><stop offset=".75" stop-color="#B7E3F2"/><stop offset="1" stop-color="#BFF4F4"/></linearGradient>
<linearGradient id="inner" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EAF1F7"/><stop offset="1" stop-color="#DCEAF4"/></linearGradient>
<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${18*s}"/></filter>
<filter id="g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 ${o.grain??.05} 0"/></filter>
</defs>
${o.nobg?'':`<rect width="${W}" height="${H}" fill="url(#bg)"/><rect width="${W}" height="${H}" fill="url(#bgL)"/>`}
<!-- back face: right arm -->
<path d="M${P(627,122)} C${P(670,140)} ${P(710,180)} ${P(736,235)} L${P(736,803)} L${P(422,803)} C${P(540,560)} ${P(640,330)} ${P(627,122)} Z" fill="url(#back)" opacity=".9"/>
<!-- front band -->
<path id="fb" d="M${P(0,330)} C${P(150,190)} ${P(330,100)} ${P(480,96)} C${P(560,94)} ${P(605,105)} ${P(627,122)} C${P(634,180)} ${P(632,240)} ${P(624,300)} C${P(560,250)} ${P(440,240)} ${P(340,280)} C${P(210,340)} ${P(110,480)} ${P(40,803)} L${P(0,803)} Z" fill="url(#front)" opacity=".9"/>
<path d="M${P(0,330)} C${P(150,190)} ${P(330,100)} ${P(480,96)} C${P(560,94)} ${P(605,105)} ${P(627,122)} C${P(634,180)} ${P(632,240)} ${P(624,300)} C${P(560,250)} ${P(440,240)} ${P(340,280)} C${P(210,340)} ${P(110,480)} ${P(40,803)} L${P(0,803)} Z" fill="url(#frontV)"/>
<path d="M${P(0,330)} C${P(150,190)} ${P(330,100)} ${P(480,96)} C${P(560,94)} ${P(605,105)} ${P(627,122)} C${P(670,140)} ${P(710,180)} ${P(736,235)}" fill="none" stroke="#4E95E8" stroke-width="${1.4*s}" opacity=".75"/>
<path d="M${P(627,122)} C${P(640,330)} ${P(540,560)} ${P(422,803)}" fill="none" stroke="#4E95E8" stroke-width="${1.3*s}" opacity=".8"/>
<path d="M${P(624,300)} C${P(560,250)} ${P(440,240)} ${P(340,280)} C${P(210,340)} ${P(110,480)} ${P(40,803)}" fill="none" stroke="#FFFFFF" stroke-width="${2*s}" opacity=".6"/>
${o.nobg?'':`<rect width="${W}" height="${H}" filter="url(#g)"/>`}
</svg>`};
if(require.main===module){fs.writeFileSync('p17_v2.html',`<!DOCTYPE html><html><body style="margin:0"><div id="c" style="width:736px;height:803px">${module.exports()}</div></body></html>`)}
