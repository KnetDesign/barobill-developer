// GNB 호버 메뉴 (use_figma). '시안 · 전체' 페이지에 Bb/GNB/Mega·Bb/GNB/Support 컴포넌트(투명 호버 영역 + 열림 패널)를 만들고,
// 각 PC 헤더의 'API 소개'·'고객지원·리소스' 버튼 위에 투명 인스턴스를 얹는다. 기존 시안 모양은 건드리지 않음.
// 패널 내용 = 코드 app/components/site/AppHeader.vue · app/utils/site.ts (메가메뉴 A안). 패널 안 링크는 해당 화면으로 이동
const PAGE = '시안 · 전체'
const page = figma.root.children.find(p => p.name === PAGE); await figma.setCurrentPageAsync(page)
for (const s of ['Regular', 'SemiBold', 'Bold']) await figma.loadFontAsync({ family: 'Pretendard', style: s })
const cols = (await figma.teamLibrary.getAvailableLibraryVariableCollectionsAsync()).filter(c => c.libraryName.includes('Barobill'))
const tl = await figma.teamLibrary.getVariablesInLibraryCollectionAsync(cols.find(c => c.name === '3 - Tokens').key)
const vc = {}; const T = async n => vc[n] || (vc[n] = await figma.variables.importVariableByKeyAsync(tl.find(v => v.name === n).key))
const SK = { 'xs/bold': '0aba664352d9e26bd5738e231e1f9069c9eb1d87', 'sm/bold': '636420b04728907e00809049fc3ce7b26f3ce49c', 'base/regular': '28a4c23fa3e2def7233d8c187660791120a86e93', 'base/semibold': 'b6fc505e67e93537f727ca555f73dc0afb5d08e0', 'sm/regular': '7c822e4bf092fa00c84a5df4c16f6418bd89acf4' }
const S = {}; const style = async k => S[k] || (S[k] = await figma.importStyleByKeyAsync(SK[k]))
const paint = v => figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', v)
const rgb = h => ({ r: parseInt(h.slice(1, 3), 16) / 255, g: parseInt(h.slice(3, 5), 16) / 255, b: parseInt(h.slice(5, 7), 16) / 255 })
async function txt(s, k, c) { const t = figma.createText(); await t.setTextStyleIdAsync((await style(k)).id); t.characters = s; t.fills = [paint(await T(c))]; return t }
function al(name, dir, gap) { const f = figma.createFrame(); f.name = name; f.layoutMode = dir; f.itemSpacing = gap || 0; f.fills = []; f.primaryAxisSizingMode = 'AUTO'; f.counterAxisSizingMode = 'AUTO'; f.clipsContent = false; return f }
const DEST = { '전자세금계산서 발행': '28:2', '전자세금계산서 구축형': '37:11528', '현금영수증 발행': '37:2', '전자문서': '37:10444', '계좌 통합 조회': '37:3179', '카드 통합 조회': '37:2124', '홈택스 매입매출조회': '37:1058', '사업자등록상태조회': '37:4279', '예금주 성명·실명 조회': '37:8514', '제3자세금계산서발급사실조회': '37:9506', '카카오 메시지 전송': '37:6370', '문자 전송': '37:5292', '팩스 전송': '37:7447', '회계·경비 데이터 수집': '38:2', 'SaaS·플랫폼에 탑재': '38:764', '재판매로 수익화': '38:1420', 'API 개발 문서': '39:2', 'FAQ': '40:674', '고객사례': '40:1181', '이용문의': '40:1589', '제안서 다운로드': '40:2049', '공지사항': '40:2434', 'AI 에이전트 연결': '39:391' }
const go = id => [{ trigger: { type: 'ON_CLICK' }, actions: [{ type: 'NODE', destinationId: id, navigation: 'NAVIGATE', transition: { type: 'DISSOLVE', easing: { type: 'EASE_OUT' }, duration: 0.2 }, preserveScrollPosition: false }] }]
async function link(label, k = 'base/regular') { const f = al('Link · ' + label, 'HORIZONTAL'); f.counterAxisSizingMode = 'FIXED'; f.resize(10, 36); f.counterAxisAlignItems = 'CENTER'; f.primaryAxisSizingMode = 'AUTO'; f.appendChild(await txt(label, k, '--ui-text')); if (DEST[label]) await f.setReactionsAsync(go(DEST[label])); return f }
async function group(label, items, w) { const g = al(label, 'VERTICAL'); if (w) { g.counterAxisSizingMode = 'FIXED'; g.resize(w, 10) } const h = al('title', 'HORIZONTAL'); h.counterAxisSizingMode = 'FIXED'; h.resize(10, 32); h.primaryAxisSizingMode = 'AUTO'; h.appendChild(await txt(label, 'sm/bold', '--ui-text-highlighted')); g.appendChild(h); for (const i of items) g.appendChild(await link(i)); return g }
async function caption(s) { const t = await txt(s, 'xs/bold', '--ui-text-muted'); t.letterSpacing = { unit: 'PERCENT', value: 4 }; return t }

// 메가메뉴 패널 (1440, 안쪽 x 186부터)
const panel = al('Mega panel', 'VERTICAL', 24); panel.counterAxisSizingMode = 'FIXED'; panel.resize(1440, 10); panel.primaryAxisSizingMode = 'AUTO'
panel.paddingTop = 40; panel.paddingBottom = 32; panel.paddingLeft = 32 + 154; panel.paddingRight = 32
panel.fills = [paint(await T('--ui-bg'))]; panel.strokes = [paint(await T('--ui-border'))]; panel.strokeTopWeight = 0; panel.strokeLeftWeight = 0; panel.strokeRightWeight = 0; panel.strokeBottomWeight = 1
panel.effects = [{ type: 'DROP_SHADOW', color: { r: 0, g: 0, b: 0, a: 0.08 }, offset: { x: 0, y: 12 }, radius: 24, spread: 0, visible: true, blendMode: 'NORMAL' }]
const row = al('row', 'HORIZONTAL', 48); panel.appendChild(row)
const prod = al('products', 'VERTICAL', 8); row.appendChild(prod); prod.appendChild(await caption('API 상품 소개 · 13개'))
const pcols = al('cols', 'HORIZONTAL', 24); prod.appendChild(pcols)
pcols.appendChild(await group('문서 발행', ['전자세금계산서 발행', '전자세금계산서 구축형', '현금영수증 발행', '전자문서'], 176))
pcols.appendChild(await group('데이터 조회·수집', ['계좌 통합 조회', '카드 통합 조회', '홈택스 매입매출조회', '사업자등록상태조회', '예금주 성명·실명 조회', '제3자세금계산서발급사실조회'], 232))
pcols.appendChild(await group('메시지·팩스 전송', ['카카오 메시지 전송', '문자 전송', '팩스 전송'], 152))
const div = figma.createRectangle(); div.name = 'divider'; div.resize(1, 300); div.fills = [paint(await T('--ui-bg-accented'))]; row.appendChild(div)
const sol = al('solutions', 'VERTICAL', 8); sol.counterAxisSizingMode = 'FIXED'; sol.resize(192, 10); sol.primaryAxisSizingMode = 'AUTO'; row.appendChild(sol)
sol.appendChild(await caption('상황별 솔루션'))
const g1 = await group('업무 자동화', ['회계·경비 데이터 수집', '매출증빙 발행', '입금 확인·정산']); sol.appendChild(g1)
const g2 = await group('고객·거래처 서비스 제공', ['SaaS·플랫폼에 탑재', '재판매로 수익화', 'SI·외주 구축']); g2.paddingTop = 16; sol.appendChild(g2)
const card = al('Docs card', 'HORIZONTAL', 16); card.counterAxisAlignItems = 'CENTER'; card.counterAxisSizingMode = 'AUTO'; card.primaryAxisSizingMode = 'FIXED'; card.resize(344, 10); card.counterAxisSizingMode = 'AUTO'
card.paddingLeft = card.paddingRight = 24; card.paddingTop = card.paddingBottom = 20; card.cornerRadius = 12; card.strokes = [paint(await T('--ui-border'))]; card.strokeWeight = 1; card.fills = [paint(await T('--ui-bg'))]
const tile = al('icon', 'HORIZONTAL'); tile.primaryAxisSizingMode = 'FIXED'; tile.counterAxisSizingMode = 'FIXED'; tile.resize(40, 40); tile.cornerRadius = 9; tile.primaryAxisAlignItems = 'CENTER'; tile.counterAxisAlignItems = 'CENTER'; tile.fills = [{ type: 'SOLID', color: rgb('#f2f6ff') }]
const ic = (await figma.importComponentByKeyAsync('0fe03aeddeeec94572c2c163296b9d5d9645ec03')).createInstance(); ic.resize(24, 24); tile.appendChild(ic)
for (const v of ic.findAll(n => n.type === 'VECTOR')) { if (v.strokes.length) v.strokes = [{ type: 'SOLID', color: rgb('#2354db') }] }
card.appendChild(tile)
const ct = al('text', 'VERTICAL', 2); card.appendChild(ct); ct.appendChild(await txt('API 개발 문서', 'xs/bold', '--ui-text-muted'))
const cl = al('line', 'HORIZONTAL', 4); cl.counterAxisAlignItems = 'CENTER'; ct.appendChild(cl); cl.appendChild(await txt('연동에 필요한 문서를 한곳에서', 'base/semibold', '--ui-text-highlighted'))
const ar = (await figma.importComponentByKeyAsync('09d11080b85678c9954cc9e5bc0e2a97ba4c2249')).createInstance(); ar.resize(16, 16); cl.appendChild(ar)
for (const v of ar.findAll(n => n.type === 'VECTOR')) if (v.strokes.length) v.strokes = [paint(await T('--ui-text-highlighted'))]
await card.setReactionsAsync(go('39:2'))
panel.appendChild(card)

// 고객지원 드롭다운 패널 (min-w 208)
const drop = al('Support dropdown', 'VERTICAL', 0); drop.counterAxisSizingMode = 'FIXED'; drop.resize(208, 10); drop.primaryAxisSizingMode = 'AUTO'
drop.paddingTop = drop.paddingBottom = drop.paddingLeft = drop.paddingRight = 4; drop.cornerRadius = 9
drop.fills = [paint(await T('--ui-bg'))]; drop.strokes = [paint(await T('--ui-border'))]; drop.strokeWeight = 1
drop.effects = [{ type: 'DROP_SHADOW', color: { r: 0, g: 0, b: 0, a: 0.1 }, offset: { x: 0, y: 8 }, radius: 16, spread: 0, visible: true, blendMode: 'NORMAL' }]
for (const l of ['FAQ', '고객사례', '이용문의', '제안서 다운로드', '공지사항', 'AI 에이전트 연결']) { const it = al('Item · ' + l, 'HORIZONTAL'); it.counterAxisSizingMode = 'FIXED'; it.resize(10, 32); it.counterAxisAlignItems = 'CENTER'; it.paddingLeft = it.paddingRight = 8; it.cornerRadius = 6; it.appendChild(await txt(l, 'sm/regular', '--ui-text')); drop.appendChild(it); it.layoutSizingHorizontal = 'FILL'; if (DEST[l]) await it.setReactionsAsync(go(DEST[l])) }

// 컴포넌트: Closed = 투명 호버 영역, Open = 같은 영역 + 패널(아래로 넘침)
async function makeSet(name, w, pnl, px, py) {
  const closed = figma.createComponent(); closed.name = 'State=Closed'; closed.resize(w, 64); closed.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 }, opacity: 0 }]; closed.clipsContent = false
  const open = figma.createComponent(); open.name = 'State=Open'; open.resize(w, 64); open.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 }, opacity: 0 }]; open.clipsContent = false
  const bar = figma.createRectangle(); bar.name = 'active bar'; bar.resize(w, 2); bar.y = 62; bar.fills = [paint(await T('--ui-primary'))]; open.appendChild(bar)
  open.appendChild(pnl); pnl.x = px; pnl.y = py
  const set = figma.combineAsVariants([closed, open], page); set.name = name; set.fills = []; set.clipsContent = false
  closed.x = 300; closed.y = 20; open.x = 300 + w + 40; open.y = 20; set.resizeWithoutConstraints(300 + w * 2 + 80, 104)
  set.description = '프로토타입 전용 GNB 호버 영역. 헤더 버튼 위에 투명하게 얹어 쓰고, 마우스를 올리면 패널이 열림(코드 AppHeader). 시안 버튼 모양은 그대로 둠.'
  await closed.setReactionsAsync([{ trigger: { type: 'ON_HOVER' }, actions: [{ type: 'NODE', destinationId: open.id, navigation: 'CHANGE_TO', transition: { type: 'DISSOLVE', easing: { type: 'EASE_OUT' }, duration: 0.15 } }] }])
  return { set, closed, open }
}
const mega = await makeSet('Bb/GNB/Mega', 77, panel, -270, 64)
const sup = await makeSet('Bb/GNB/Support', 122, drop, 0, 58)
// 공통 섹션에 배치
let sec = page.children.find(n => n.type === 'SECTION' && n.name === '공통 · 프로토타입 컴포넌트')
if (!sec) { sec = figma.createSection(); sec.name = '공통 · 프로토타입 컴포넌트'; page.appendChild(sec); const others = page.children.filter(n => n.type === 'SECTION' && n !== sec); sec.x = Math.max(...others.map(s => s.x + s.width)) + 600; sec.y = 0; sec.resizeWithoutConstraints(2400, 1400) }
sec.appendChild(mega.set); mega.set.x = 400; mega.set.y = 200
sec.appendChild(sup.set); sup.set.x = 400; sup.set.y = 900
return { mega: mega.set.id, megaClosed: mega.closed.id, sup: sup.set.id, supClosed: sup.closed.id, section: sec.id }
