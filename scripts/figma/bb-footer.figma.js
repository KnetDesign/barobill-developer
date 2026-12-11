// 라이브러리 🔵 Barobill: Bb/Footer (Device=Desktop·Mobile) — 코드 app/components/site/AppFooter.vue
const page = figma.root.children.find(p => p.id === '7505:1536'); await figma.setCurrentPageAsync(page);
if (page.children.find(c => c.name === 'Bb/Footer')) return 'exists';
for (const s of ['Regular','Medium','SemiBold','Bold']) await figma.loadFontAsync({family:'Pretendard',style:s});
const V = {}; for (const [k,id] of Object.entries({hi:'VariableID:1858:68615',toned:'VariableID:1858:68613',def:'VariableID:1858:68614',muted:'VariableID:1858:68612',bg:'VariableID:1858:68616',bgMuted:'VariableID:1858:68641',border:'VariableID:1858:68644',accented:'VariableID:1858:68645'})) V[k]=await figma.variables.getVariableByIdAsync(id);
const P = (v) => figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:0,g:0,b:0}},'color',V[v]);
const TS = {}; for (const s of await figma.getLocalTextStylesAsync()) TS[s.name]=s.id;
const T = async (chars, style, color, extra={}) => { const t=figma.createText(); t.fontName={family:'Pretendard',style:'Regular'}; t.characters=chars; await t.setTextStyleIdAsync(TS[style]); t.fills=[P(color)]; Object.assign(t,extra); return t; };
const AL = (name, dir, gap, o={}) => { const f=figma.createFrame(); f.name=name; f.layoutMode=dir; f.itemSpacing=gap; f.fills=[]; f.primaryAxisSizingMode='AUTO'; f.counterAxisSizingMode='AUTO'; Object.assign(f,o); return f; };
const add = (par, ch, fillH) => { par.appendChild(ch); if (fillH) ch.layoutSizingHorizontal='FILL'; return ch; };
const chev = (await figma.getNodeByIdAsync('1983:13393'));
const products = [['문서 발행',['전자세금계산서 발행','전자세금계산서 구축형','현금영수증 발행','전자문서']],['데이터 조회·수집',['계좌 통합 조회','카드 통합 조회','홈택스 매입매출조회','사업자등록상태조회','예금주 성명·실명 조회','제3자세금계산서발급사실조회']],['메시지·팩스 전송',['카카오 메시지 전송','문자 전송','팩스 전송']]];
const sitemap = [['상황별 솔루션',['회계·경비 데이터 수집','매출증빙 발행','입금 확인·정산','SaaS·플랫폼에 탑재','재판매로 수익화','SI·외주 구축']],['개발자 문서',['REST API 가이드','REST API 레퍼런스','SOAP API 가이드','SOAP API 레퍼런스','오류코드 조회','샘플 다운로드']],['요금·고객지원',['요금 안내','이용문의','FAQ','고객사례','공지사항','소개자료 요청']],['약관·정책',['이용약관','파트너 이용약관','개인정보처리방침']]];
const logoComp = (await figma.getNodeByIdAsync('7619:1648')).children.find(c => /Default/.test(c.name));
const sectionBox = (name, mobile, first, last) => { const s=AL(name,'VERTICAL',0); const pad = mobile?32:48; s.paddingTop = first?0:pad; s.paddingBottom = last?0:pad; if (!last) { s.strokes=[P('border')]; s.strokeTopWeight=0; s.strokeLeftWeight=0; s.strokeRightWeight=0; s.strokeBottomWeight=1; s.strokeAlign='INSIDE'; } return s; };
async function linkGroups(sec, title, groups, mobile) {
  add(sec, await T(title,'Barobill/Title','hi'));
  const grid = AL('Columns', mobile?'VERTICAL':'HORIZONTAL', mobile?0:32); grid.paddingTop = mobile?16:24; add(sec, grid, true);
  for (const [label, items] of groups) {
    if (mobile) {
      const row = AL('Group / '+label,'HORIZONTAL',8,{counterAxisAlignItems:'CENTER',primaryAxisAlignItems:'SPACE_BETWEEN'}); row.paddingTop=12; row.paddingBottom=12; row.strokes=[P('border')]; row.strokeTopWeight=0;row.strokeLeftWeight=0;row.strokeRightWeight=0;row.strokeBottomWeight=1; row.strokeAlign='INSIDE';
      add(grid,row,true); row.primaryAxisSizingMode='FIXED'; add(row, await T(label,'text-base/semibold','hi'));
      const ic = chev.createInstance? chev.createInstance() : chev.clone(); ic.resize(16,16); add(row, ic);
      for (const v of ic.findAll(n=>n.type==='VECTOR')) { if (v.strokes.length) v.strokes=[P('muted')]; else v.fills=[P('muted')]; }
    } else {
      const col = AL('Group / '+label,'VERTICAL',8); add(grid,col); col.layoutSizingHorizontal='FIXED'; col.resize(280,col.height); col.counterAxisSizingMode='FIXED';
      add(col, await T(label,'text-sm/bold','hi'));
      const ul = AL('Links','VERTICAL',0); add(col, ul);
      for (const it of items) { const li = AL('Link','HORIZONTAL',0,{counterAxisAlignItems:'CENTER'}); li.counterAxisSizingMode='FIXED'; li.resize(10,32); li.primaryAxisSizingMode='AUTO'; add(ul, li); const strong = it==='개인정보처리방침'; add(li, await T(it, strong?'text-sm/bold':'Barobill/Small', strong?'hi':'toned')); }
    }
  }
}
async function build(mobile) {
  const W = mobile?390:1440, PX = mobile?16:112;
  const c = figma.createComponent(); c.name = 'Device='+(mobile?'Mobile':'Desktop');
  c.layoutMode='VERTICAL'; c.primaryAxisSizingMode='AUTO'; c.counterAxisSizingMode='FIXED'; c.resize(W,100);
  c.fills=[P('bgMuted')]; c.strokes=[P('border')]; c.strokeTopWeight=1;c.strokeLeftWeight=0;c.strokeRightWeight=0;c.strokeBottomWeight=0; c.strokeAlign='INSIDE';
  c.paddingLeft=c.paddingRight=PX; c.paddingTop=c.paddingBottom= mobile?48:64;
  const s1=sectionBox('Lineup',mobile,true,false); add(c,s1,true); await linkGroups(s1,'바로빌 API 라인업',products,mobile);
  const s2=sectionBox('Sitemap',mobile,false,false); add(c,s2,true); await linkGroups(s2,'사이트맵',sitemap,mobile);
  const s3=sectionBox('Company',mobile,false,false); add(c,s3,true); s3.layoutMode = mobile?'VERTICAL':'HORIZONTAL'; s3.itemSpacing=32;
  const left=AL('About','VERTICAL',0); add(s3,left); if (mobile) left.layoutSizingHorizontal='FILL'; else { left.layoutSizingHorizontal='FIXED'; left.resize(696,left.height); }
  const lg=logoComp.createInstance(); lg.name='Bb/Logo'; add(left,lg);
  const d=await T('바로빌은 ERP·솔루션·쇼핑몰 등 사내 시스템에 전자세금계산서·현금영수증·홈택스 수집·계좌·카드 조회를 연결하는 비즈니스 데이터 API 서비스입니다.','Barobill/Body','def'); add(left,d); d.layoutSizingHorizontal='FILL'; d.textAutoResize='HEIGHT'; if(!mobile){ d.layoutSizingHorizontal='FIXED'; d.resize(600,d.height); }
  const sp1=AL('gap','VERTICAL',0); sp1.resize(1,16); sp1.primaryAxisSizingMode='FIXED'; left.insertChild(1,sp1);
  const meta=await T('국세청 지정 시스템사업자(41000022) · 전자세금계산서 표준인증(v3.0) · 2009년부터 API 제공','Barobill/Small','muted'); add(left,meta); meta.layoutSizingHorizontal='FILL'; meta.textAutoResize='HEIGHT';
  const sp2=AL('gap','VERTICAL',0); sp2.resize(1,12); sp2.primaryAxisSizingMode='FIXED'; left.insertChild(3,sp2);
  const chips=AL('Channels','HORIZONTAL',8); chips.paddingTop=20; add(left,chips);
  for (const l of ['바로빌 블로그','유튜브']) { const ch=AL('Chip','HORIZONTAL',0); ch.paddingLeft=ch.paddingRight=12; ch.paddingTop=ch.paddingBottom=4; ch.cornerRadius=999; ch.strokes=[P('accented')]; ch.strokeWeight=1; add(chips,ch); add(ch, await T(l,'text-sm/semibold','def')); }
  const card=AL('Contact','VERTICAL',0); card.fills=[P('bg')]; card.strokes=[P('border')]; card.strokeWeight=1; card.cornerRadius=12; card.paddingLeft=card.paddingRight=card.paddingTop=card.paddingBottom= mobile?24:32; add(s3,card); card.layoutSizingHorizontal='FILL';
  add(card, await T('고객센터','text-sm/bold','muted'));
  const ph=await T('1544-9256',mobile?'Barobill/H2/Mobile':'Barobill/H2/Desktop','hi'); add(card,ph);
  const dl=AL('Info','VERTICAL',4); dl.paddingTop=16; add(card,dl,true);
  for (const [k,v] of [['이메일','barobill@knetbiz.com'],['운영시간','평일 09:00~18:00(점심 12:00~13:00) / 주말·공휴일 제외']]) { const r=AL('Row','HORIZONTAL',0); add(dl,r,true); const kt=await T(k,'Barobill/Small','muted'); add(r,kt); kt.textAutoResize='NONE'; kt.resize(64,20); const vt=await T(v,'Barobill/Small','def'); add(r,vt); vt.layoutSizingHorizontal='FILL'; vt.textAutoResize='HEIGHT'; }
  const s4=sectionBox('Legal',mobile,false,true); add(c,s4,true);
  for (const l of ['(주)케이넷 · 대표 이천호 · 사업자등록번호 416-81-38772 · 통신판매업신고 제2010-75호','광주광역시 북구 첨단과기로208번길 43-22, B1901~1903 (오룡동, 와이어스파크(지식산업센터))']) { const t=await T(l,'Barobill/Small','muted'); add(s4,t,true); t.textAutoResize='HEIGHT'; }
  const cp=await T('© 2026 BAROBILL (KNET Co., Ltd.) All rights reserved.','Barobill/Caption','muted'); add(s4,cp); s4.itemSpacing=2;
  const sp3=AL('gap','VERTICAL',0); sp3.resize(1,10); sp3.primaryAxisSizingMode='FIXED'; s4.insertChild(2,sp3);
  return c;
}
const dsk=await build(false), mob=await build(true);
const set=figma.combineAsVariants([dsk,mob],page); set.name='Bb/Footer';
set.description='바로빌 사이트 푸터. 코드: app/components/site/AppFooter.vue. 라인업·사이트맵(데스크톱 4열 / 모바일 접힘 목록) · 회사 소개(Bb/Logo) + 고객센터 카드 · 사업자 정보. 링크는 Barobill/Small(32 행), 그룹명 text-sm/bold.';
dsk.x=0; dsk.y=0; mob.x=1440+40; mob.y=0; set.resizeWithoutConstraints(1440+40+390, Math.max(dsk.height,mob.height));
set.x=2700; set.y=1100;
return {set:set.id, d:[dsk.id,dsk.width,dsk.height], m:[mob.id,mob.width,mob.height]};
