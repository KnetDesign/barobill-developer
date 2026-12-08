// 레퍼런스 재현 그래픽(p17 리본·p02 구체)을 패널 크기로 렌더 → ../out/*.png
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
process.chdir(__dirname);require('./panels.cjs');
const map={pn_air1:'air1',pn_air2:'air2',pn_air3:'air3',pn_case:'case',pn_cta:'cta'};
(async()=>{const b=await chromium.launch();const p=await b.newPage({deviceScaleFactor:1});fs.mkdirSync('../out',{recursive:true});
for(const [n,o] of Object.entries(map)){await p.goto('file://'+path.join(__dirname,n+'.html'));await p.waitForTimeout(300);
await (await p.$('#c')).screenshot({path:path.join(__dirname,'../out',o+'.png')});fs.unlinkSync(path.join(__dirname,n+'.html'))}
await b.close();console.log('rendered',Object.values(map).join(' '))})();
