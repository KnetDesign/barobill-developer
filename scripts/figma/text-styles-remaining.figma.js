// 시안 · 전체: 스타일이 안 붙은 글자를 라이브러리 텍스트 스타일에 연결 (v0.4.9)
// Nuxt UI 스타일로 되는 것은 Nuxt UI(text-*), 메인 전용 역할은 Barobill/*.
// PHASE = 'A'(게시된 스타일) | 'B'(Hero·Statement·Logo Label·Compact·Micro — 게시 후)
// 제외: 그래픽 목업의 축소 글자(소수점 크기), 혼합 글자, JetBrains Mono 코드 목업, 로고 이미지 글자, 장식용 * 표시
const PHASE = '__PHASE__';
const K = {
  xsSemi:'f85777263487e7b7936db0687d850750003fae6c', xsBold:'0aba664352d9e26bd5738e231e1f9069c9eb1d87',
  smReg:'7c822e4bf092fa00c84a5df4c16f6418bd89acf4', smBold:'636420b04728907e00809049fc3ce7b26f3ce49c',
  baseReg:'28a4c23fa3e2def7233d8c187660791120a86e93', lgReg:'5fa89eb0279e0b4ae370e41098a3726d570bafef',
  title:'a3837e5ce8ab569560d83555b8bdae246716cdb2', eyebrow:'5703c42276edfa84e28bfa4f93e779958ec630b5',
  h1:'ccf12a09cf0ca30b01a27309595ace7773bf604b', h3:'62ca16c748c8227a1d756cc191da672a73619f6d',
  hero:'9ee7a0c14553ba178139d61147d2ba2b8b6c8488', statement:'a2929ab56095b3be0bfb921b6339f24acf4f39ab',
  logoLabel:'3fd7ac4909cebe053081157280e41edd314f6e1f', compact:'ef4329af7c979606c803f4be3d5ce83e0a7f5b68',
  compactLabel:'7f0c91d81277e9513ee563be87961b0b06fc99f2', micro:'9a8ef7a0e5adc0463a9debc67c2782841043e73f',
  microLabel:'ae57d3260f5faf11c5109e85524ad3fe0a9d754e',
};
// [phase, weight, size, lineHeight(px | 'auto' | '*'), letterSpacing px 조건(null=무시), style]
const RULES = [
  ['A','SemiBold',12,20,null,'xsSemi'],['A','SemiBold',12,18,null,'xsSemi'],['A','Bold',12,18,null,'xsBold'],
  ['A','Regular',14,'auto',null,'smReg'],['A','Regular',16,'auto',null,'baseReg'],['A','Bold',14,'auto',null,'smBold'],
  ['A','Bold',40,54,null,'h1'],['A','Bold',22.5,32,null,'h3'],['A','Regular',18.8,32,null,'lgReg'],
  ['A','Bold',18,28,-0.18,'title'],['A','SemiBold',14,24,null,'eyebrow'],
  ['B','Bold',58,75,null,'hero'],['B','Bold',45.2,62.4,null,'statement'],['B','Bold',15,22.5,null,'logoLabel'],
  ['B','Regular',13,20,null,'compact'],['B','SemiBold',13,20,null,'compactLabel'],['B','SemiBold',13,19.5,null,'compactLabel'],
  ['B','SemiBold',11,'*',null,'microLabel'],['B','Regular',11,16,null,'micro'],['B','Regular',11,16.5,null,'micro'],['B','Regular',11,'auto',null,'micro'],
];
const ROOTS = ['26:2','27:2','28:2','29:2','37:2','37:1058','37:2124','37:3179','37:4279','37:5292','37:6370','37:7447','37:8514','37:9506','37:10444','37:11528','38:2','38:764','38:1420','39:2','39:391','40:2','40:674','40:1181','40:1589','40:2049','40:2434','40:2826','41:2','41:347','121:8837','112:251'];
const page = figma.root.children.find(p => p.id === '106:2'); await figma.setCurrentPageAsync(page);
for (const s of ['Regular','Medium','SemiBold','Bold']) await figma.loadFontAsync({family:'Pretendard',style:s});
const styles = {};
const near = (a,b) => Math.abs(a-b) < 0.06;
const counts = {}; const left = {};
for (const id of ROOTS) { const r = await figma.getNodeByIdAsync(id); if (!r) continue;
  for (const t of r.findAllWithCriteria({types:['TEXT']})) {
    if (t.textStyleId) continue;
    let p=t.parent, inInst=false; while (p && p!==r) { if (p.type==='INSTANCE') { inInst=true; break; } p=p.parent; } if (inInst) continue;
    const fn=t.fontName, fs=t.fontSize, lh=t.lineHeight, ls=t.letterSpacing;
    if (fn===figma.mixed||fs===figma.mixed||lh===figma.mixed||ls===figma.mixed||fn.family!=='Pretendard') continue;
    const lhv = lh.unit==='AUTO' ? 'auto' : lh.unit==='PIXELS' ? lh.value : null;
    const lspx = ls.unit==='PIXELS' ? ls.value : ls.value*fs/100;
    const rule = RULES.find(([ph,w,sz,l,lsC]) => ph===PHASE && w===fn.style && near(sz,fs) && (l==='*' || (l==='auto' ? lhv==='auto' : typeof lhv==='number' && near(l,lhv))) && (lsC===null || near(lsC,lspx)));
    if (!rule) { const k=`${fn.style}|${+fs.toFixed(2)}|${lhv}`; left[k]=(left[k]||0)+1; continue; }
    const key = rule[5];
    if (!styles[key]) styles[key] = await figma.importStyleByKeyAsync(K[key]);
    await t.setTextStyleIdAsync(styles[key].id);
    counts[key]=(counts[key]||0)+1;
  } }
return { phase: PHASE, counts, left };
