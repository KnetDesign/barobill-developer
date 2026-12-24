// 시안 헤더 프레임 → 라이브러리 Bb/Header 인스턴스 (v0.5.0)
// - 화면별 현재 메뉴(NavItem State=Active), 메뉴·로고·CTA 클릭 이동 유지
// - GNB 호버(Bb/GNB/Mega · Support)는 화면 루트에 절대 위치로 옮겨 헤더 위에 그대로 겹침
const JOBS = __JOBS__; // [rootId, oldHeaderId, 'Desktop'|'Mobile', 'Default'|'Inverse', activeLabel|null]
const HK = { 'Desktop,Default':'371f73d2866e4163b6fd09d28ff4682ee3820d51','Desktop,Inverse':'b4592568002b02f5a81a858e56cf7cc9648bccc0','Mobile,Default':'265219326778a90509f8c9c950fa046f67c555de','Mobile,Inverse':'70a44c191659d89a0010f48b68fa781477a5e545' };
const ACTIVE = { Default:'d79ba225e1654ecf23308e4e3017372945c38c3e', Inverse:'76fa3b6c0f1045023618935e3d1d1c19b5e3d916' };
const NAV = { 'API 개발 문서':'39:2', '요금 안내':'40:2', '고객지원·리소스':'40:674' };
const page = figma.root.children.find(p => p.id === '106:2'); await figma.setCurrentPageAsync(page);
const comps = {}; const getC = async k => comps[k] || (comps[k] = await figma.importComponentByKeyAsync(k));
const nav = (dest) => [{ trigger:{type:'ON_CLICK'}, actions:[{ type:'NODE', destinationId:dest, navigation:'NAVIGATE', transition:null, preserveScrollPosition:false }] }];
const log = [];
for (const [rootId, oldId, device, surface, active] of JOBS) {
  const root = await figma.getNodeByIdAsync(rootId); const old = await figma.getNodeByIdAsync(oldId);
  if (!root || !old) { log.push([rootId,'missing']); continue; }
  const par = old.parent, idx = par.children.indexOf(old);
  const overlays = old.findAll(n => n.type==='INSTANCE' && /^Bb\/GNB\//.test(n.name));
  const menuOld = old.findOne(n => /메뉴|menu/i.test(n.name) && (n.reactions||[]).length);
  const inst = (await getC(HK[device+','+surface])).createInstance();
  par.insertChild(idx, inst);
  if (par.layoutMode !== 'NONE') { inst.layoutSizingHorizontal = 'FILL'; } else { inst.x = old.x; inst.y = old.y; inst.resize(old.width, 64); }
  inst.name = 'Bb/Header';
  // 클릭 이동
  const logo = inst.findOne(n => n.name === 'Logo'); if (logo) logo.reactions = nav('26:2');
  for (const [label, dest] of Object.entries(NAV)) { const ni = inst.findOne(n => n.name === 'NavItem / '+label); if (ni) ni.reactions = nav(dest); }
  const cta = inst.findOne(n => n.name === '테스트 시작하기'); if (cta) cta.reactions = [...cta.reactions.filter(r => r.trigger.type !== 'ON_CLICK'), ...nav('41:2')];
  if (menuOld && device==='Mobile') { const m = inst.findOne(n => n.name === '메뉴'); if (m) m.reactions = menuOld.reactions; }
  // 현재 메뉴
  if (active) { const ni = inst.findOne(n => n.name === 'NavItem / '+active); if (ni) { const props = {...ni.componentProperties}; ni.swapComponent(await getC(ACTIVE[surface])); const p={}; for (const [k,v] of Object.entries(props)) if (v.type!=='VARIANT') p[k]=v.value; ni.setProperties(p); } }
  // GNB 호버 겹침: 루트로 옮기고 같은 위치의 NavItem 위에 놓음
  const moved = [];
  for (const ov of overlays) {
    const label = /Mega/.test(ov.name) ? 'API 소개' : '고객지원·리소스';
    const target = inst.findOne(n => n.name === 'NavItem / '+label);
    root.appendChild(ov); ov.layoutPositioning = root.layoutMode !== 'NONE' ? 'ABSOLUTE' : ov.layoutPositioning;
    const tx = target.absoluteTransform[0][2] - root.absoluteTransform[0][2], ty = target.absoluteTransform[1][2] - root.absoluteTransform[1][2];
    ov.x = tx; ov.y = ty; moved.push(ov.id);
  }
  old.remove();
  log.push([rootId, inst.id, moved.length, active]);
}
return log;
