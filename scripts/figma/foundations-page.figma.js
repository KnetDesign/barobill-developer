// 시안 파일 「🎨 Foundations · 토큰」 페이지를 라이브러리 변수·스타일로 그린다 (use_figma 1회). 다시 실행하면 기존 'Foundations · 토큰' 프레임을 지우고 새로 그림.
// 원본: design-tokens/tokens.json · 라이브러리 Nuxt UI x Barobill. 7 - Barobill 변수·Barobill/* 스타일은 게시 전이라 값으로 표시(게시 후 연결)
const PAGE_ID = '25:566'
const page = await figma.getNodeByIdAsync(PAGE_ID); await figma.setCurrentPageAsync(page)
for (const n of page.children.filter(n => n.name === 'Foundations · 토큰')) n.remove()
for (const s of ['Regular', 'Medium', 'SemiBold', 'Bold']) await figma.loadFontAsync({ family: 'Pretendard', style: s })
const cols = (await figma.teamLibrary.getAvailableLibraryVariableCollectionsAsync()).filter(c => c.libraryName.includes('Barobill'))
const listCache = {}
async function list(colName) { const c = cols.find(c => c.name === colName); if (!c) return []; return listCache[colName] || (listCache[colName] = await figma.teamLibrary.getVariablesInLibraryCollectionAsync(c.key)) }
const vcache = {}
async function V(colName, name) { const k = colName + '/' + name; if (k in vcache) return vcache[k]; const v = (await list(colName)).find(x => x.name === name); return (vcache[k] = v ? await figma.variables.importVariableByKeyAsync(v.key) : null) }
const T = n => V('3 - Tokens', n)
const S = {}
const SK = { 'xs/regular': '308422623802b489756cdc27d11d156af8e4269f', 'sm/regular': '7c822e4bf092fa00c84a5df4c16f6418bd89acf4', 'sm/medium': '5436b20ac098fba20782b875aa6bb4773a0b5746', 'sm/semibold': '4ff23be6076bbce60e3212f4640e644e52a315ce', 'base/regular': '28a4c23fa3e2def7233d8c187660791120a86e93', 'base/semibold': 'b6fc505e67e93537f727ca555f73dc0afb5d08e0', 'lg/bold': '66adf62637f857d8ef31a2cf7fa5805e750866b4', '2xl/bold': '99b3a2470ae698cca80b4e6385da3223983ed5e1', '4xl/bold': '30e481e6d2ae42dbafbaad5cd85c7fc3b88187be' }
async function style(k) { return S[k] || (S[k] = await figma.importStyleByKeyAsync(SK[k])) }
const bindFill = (n, v) => { n.fills = [figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', v)] }
const hexToRgb = h => ({ r: parseInt(h.slice(1, 3), 16) / 255, g: parseInt(h.slice(3, 5), 16) / 255, b: parseInt(h.slice(5, 7), 16) / 255 })
async function txt(chars, sk, colorVarName = '--ui-text-highlighted') { const t = figma.createText(); await t.setTextStyleIdAsync((await style(sk)).id); t.characters = chars; bindFill(t, await T(colorVarName)); return t }
function al(name, dir, gap, pad = 0) { const f = figma.createFrame(); f.name = name; f.layoutMode = dir; f.itemSpacing = gap; f.paddingTop = f.paddingBottom = f.paddingLeft = f.paddingRight = pad; f.fills = []; f.primaryAxisSizingMode = 'AUTO'; f.counterAxisSizingMode = 'AUTO'; return f }
function add(parent, child, fill = false) { parent.appendChild(child); if (fill) child.layoutSizingHorizontal = 'FILL'; return child }

const root = al('Foundations · 토큰', 'VERTICAL', 72, 80)
root.resize(1440, 100); root.counterAxisSizingMode = 'FIXED'; root.primaryAxisSizingMode = 'AUTO'; root.x = 0; root.y = 0
bindFill(root, await T('--ui-bg'))
const tokensCol = await figma.variables.getVariableCollectionByIdAsync((await T('--ui-bg')).variableCollectionId)
const mode = n => tokensCol.modes.find(m => m.name === n).modeId
root.setExplicitVariableModeForCollection(tokensCol, mode('Light'))
const neutral = await V('2 - Neutral', 'neutral-900')
if (neutral) { const nc = await figma.variables.getVariableCollectionByIdAsync(neutral.variableCollectionId); root.setExplicitVariableModeForCollection(nc, nc.modes.find(m => m.name === 'Gray').modeId) }

// 머리말
const head = add(root, al('Header', 'VERTICAL', 12), true)
add(head, await txt('Foundations · 토큰', '4xl/bold'))
const lead = add(head, await txt('공통 라이브러리 「Nuxt UI x Barobill」의 변수·텍스트 스타일과 코드 design-tokens/tokens.json을 한 화면에 정리했습니다. 색 칸은 라이브러리 변수에 연결되어 있어 라이브러리가 바뀌면 함께 바뀝니다. 「게시 대기」 표시는 7 - Barobill 변수·Barobill/* 스타일로, 라이브러리 게시 후 연결합니다.', 'base/regular', '--ui-text-muted'), true)
lead.textAutoResize = 'HEIGHT'

async function section(title, desc) { const s = add(root, al(title, 'VERTICAL', 24), true); add(s, await txt(title, '2xl/bold')); if (desc) { const d = add(s, await txt(desc, 'sm/regular', '--ui-text-muted'), true); d.textAutoResize = 'HEIGHT' } return s }
function divider(parent) { const r = figma.createRectangle(); r.resize(10, 1); parent.appendChild(r); r.layoutSizingHorizontal = 'FILL'; return r }

// 1. 시맨틱 색 Light / Dark
const SEM = [
  ['글자', [['highlighted', '--ui-text-highlighted', 'text-highlighted'], ['default', '--ui-text', 'text-default'], ['toned', '--ui-text-toned', 'text-toned'], ['muted', '--ui-text-muted', 'text-muted'], ['dimmed', '--ui-text-dimmed', 'text-dimmed'], ['inverted', '--ui-text-inverted', 'text-inverted']]],
  ['배경', [['default', '--ui-bg', 'bg-default'], ['muted', '--ui-bg-muted', 'bg-muted'], ['elevated', '--ui-bg-elevated', 'bg-elevated'], ['accented', '--ui-bg-accented', 'bg-accented'], ['inverted', '--ui-bg-inverted', 'bg-inverted']]],
  ['테두리', [['default', '--ui-border', 'border-default'], ['muted', '--ui-border-muted', 'border-muted'], ['accented', '--ui-border-accented', 'border-accented'], ['inverted', '--ui-border-inverted', 'border-inverted']]],
  ['브랜드 · 버튼', [['primary', '--ui-primary', 'bg-primary · UButton 주버튼'], ['secondary', '--ui-secondary', 'UButton color="secondary" · 흰색 보조버튼']]]
]
const s1 = await section('색 · 시맨틱 토큰', '페이지 코드에서는 팔레트(ink-500 등) 대신 이 이름을 씁니다. 왼쪽 Light, 오른쪽 Dark — 같은 변수가 모드에 따라 바뀝니다. (3 - Tokens)')
const pair = add(s1, al('Light · Dark', 'HORIZONTAL', 24), true)
for (const m of ['Light', 'Dark']) {
  const panel = add(pair, al(m, 'VERTICAL', 20, 32))
  panel.layoutSizingHorizontal = 'FILL'; panel.cornerRadius = 16
  panel.setExplicitVariableModeForCollection(tokensCol, mode(m))
  bindFill(panel, await T('--ui-bg'))
  panel.strokes = [figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', await T('--ui-border'))]; panel.strokeWeight = 1
  add(panel, await txt(m, 'lg/bold'))
  for (const [group, items] of SEM) {
    add(panel, await txt(group, 'sm/semibold', '--ui-text-muted'))
    for (const [name, cssVar, code] of items) {
      const row = add(panel, al(name, 'HORIZONTAL', 16), true); row.counterAxisAlignItems = 'CENTER'
      const sw = figma.createRectangle(); sw.name = 'swatch'; sw.resize(40, 40); sw.cornerRadius = 8; bindFill(sw, await T(cssVar))
      sw.strokes = [figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', await T('--ui-border'))]; sw.strokeWeight = 1; sw.strokeAlign = 'INSIDE'
      row.appendChild(sw)
      const col = add(row, al('label', 'VERTICAL', 2)); col.layoutGrow = 1
      add(col, await txt(code, 'sm/semibold'))
      add(col, await txt(cssVar + '  ·  3 - Tokens/' + cssVar, 'xs/regular', '--ui-text-muted'))
    }
  }
}

// 2. 바로빌 전용 색 (7 - Barobill, 게시 대기 → 값으로)
const BB = [['accent', '--bb-accent', '#2354db', '본문 강조 글자 · text-accent'], ['accent-soft', '--bb-accent-soft', '#f2f6ff', '강조 칩·면 · bg-accent-soft'], ['accent-line', '--bb-accent-line', '#a5bdff', '강조 테두리 · border-accent-line'], ['surface-brand', '--bb-surface-brand', '#101828', '브랜드 다크 섹션 · bg-brand-surface'], ['surface-brand-raised', '--bb-surface-brand-raised', '#1e2939', '다크 섹션 안 카드'], ['secondary-foreground', '--bb-secondary-foreground', '#101828', '보조버튼 글자'], ['secondary-hover', '--bb-secondary-hover', '#f3f4f6', '보조버튼 hover'], ['secondary-line', '--bb-secondary-line', '#d1d5dc', '보조버튼 테두리(밝은 면)']]
const s2 = await section('색 · 바로빌 전용', '7 - Barobill 컬렉션(Light 값). 라이브러리 게시 대기 — 지금은 값으로 표시하고, 게시하면 변수로 연결합니다.')
const bbGrid = add(s2, al('grid', 'HORIZONTAL', 16), true); bbGrid.layoutWrap = 'WRAP'; bbGrid.counterAxisSpacing = 16
for (const [name, cssVar, hex, use] of BB) {
  const card = add(bbGrid, al(name, 'VERTICAL', 8, 16)); card.resize(306, 10); card.counterAxisSizingMode = 'FIXED'; card.primaryAxisSizingMode = 'AUTO'; card.cornerRadius = 16
  card.strokes = [figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', await T('--ui-border'))]; card.strokeWeight = 1
  const sw = figma.createRectangle(); sw.resize(274, 56); sw.cornerRadius = 8; sw.fills = [{ type: 'SOLID', color: hexToRgb(hex) }]; sw.strokes = [{ type: 'SOLID', color: hexToRgb('#e5e7eb') }]; sw.strokeAlign = 'INSIDE'
  card.appendChild(sw); sw.layoutSizingHorizontal = 'FILL'
  add(card, await txt(name + '  ' + hex, 'sm/semibold'))
  add(card, await txt(cssVar, 'xs/regular', '--ui-text-muted'))
  const u = add(card, await txt(use + '  · 게시 대기', 'xs/regular', '--ui-text-muted'), true); u.textAutoResize = 'HEIGHT'
}

// 3. 팔레트 (1 - Primary · 2 - Neutral)
const s3 = await section('색 · 팔레트', '시맨틱 토큰의 원본 단계. 페이지 코드에서 직접 쓰지 않고, 그래픽 목업 안에서만 예외로 씁니다. (1 - Primary · 2 - Neutral Gray 모드)')
for (const [colName, prefix] of [['1 - Primary', 'primary-'], ['2 - Neutral', 'neutral-']]) {
  const vars = (await list(colName)).filter(v => new RegExp('^' + prefix + '\\d+$').test(v.name)).sort((a, b) => parseInt(a.name.slice(prefix.length)) - parseInt(b.name.slice(prefix.length)))
  const line = add(s3, al(colName, 'HORIZONTAL', 8), true)
  for (const lv of vars) {
    const v = await figma.variables.importVariableByKeyAsync(lv.key)
    const c = add(line, al(lv.name, 'VERTICAL', 6)); c.layoutGrow = 1
    const sw = figma.createRectangle(); sw.resize(100, 56); sw.cornerRadius = 8; bindFill(sw, v); c.appendChild(sw); sw.layoutSizingHorizontal = 'FILL'
    add(c, await txt(lv.name.slice(prefix.length), 'xs/regular', '--ui-text-muted'))
  }
}

// 4. 타이포그래피
const TYPO = [['Display', 'text-display', '28 / 32 / 48', '36 / 40 / 60', 'Bold', '-2%', 'Barobill/Display/*', 48, 60, 'Bold', -2], ['H1', 'text-h1', '28 / 30 / 40', '36 / 40 / 52', 'Bold', '-1.5%', 'Barobill/H1/*', 40, 52, 'Bold', -1.5], ['H2', 'text-h2', '28 / 32', '36 / 40', 'Bold', '-1.5%', 'Barobill/H2/*', 32, 40, 'Bold', -1.5], ['H3', 'text-h3', '18 / 22', '26 / 32', 'Bold', '-1%', 'Barobill/H3/*', 22, 32, 'Bold', -1], ['Title', 'text-title', '18', '28', 'Bold', '-1%', 'Barobill/Title', 18, 28, 'Bold', -1], ['Lead', 'text-lead', '16 / 18', '24 / 28', 'Medium', '0', 'Barobill/Lead/*', 18, 28, 'Medium', 0], ['Body', 'text-body', '16', '24', 'Regular', '0', 'Barobill/Body · text-base/regular', 16, 24, 'Regular', 0], ['Small', 'text-small', '14', '20', 'Regular', '0', 'Barobill/Small · text-sm/regular', 14, 20, 'Regular', 0], ['Caption', 'text-caption', '12', '16', 'Regular', '0', 'Barobill/Caption · text-xs/regular', 12, 16, 'Regular', 0], ['Eyebrow', 'text-eyebrow', '14', '24', 'SemiBold', '0', 'Barobill/Eyebrow', 14, 24, 'SemiBold', 0]]
const s4 = await section('타이포그래피', 'Pretendard. 크기·줄높이는 모바일 / 태블릿 / 데스크톱 순. 예시는 데스크톱 값. 자간이 있는 제목 스타일(Barobill/*)은 게시 대기, 자간 0인 글자는 시안에서 Nuxt UI text-* 스타일에 연결되어 있습니다.')
const th = add(s4, al('head', 'HORIZONTAL', 24), true)
for (const [h, w] of [['예시', 520], ['코드', 140], ['크기', 140], ['줄높이', 140], ['굵기·자간', 120], ['Figma 스타일', 0]]) { const t = add(th, await txt(h, 'xs/regular', '--ui-text-muted')); if (w) { t.resize(w, t.height); t.textAutoResize = 'HEIGHT' } else t.layoutGrow = 1 }
divider(s4).fills = [figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', await T('--ui-border'))]
for (const [name, code, size, lh, weight, ls, fig, px, lpx, fw, lsp] of TYPO) {
  const row = add(s4, al(name, 'HORIZONTAL', 24), true); row.counterAxisAlignItems = 'CENTER'
  const ex = figma.createText(); ex.fontName = { family: 'Pretendard', style: fw }; ex.fontSize = px; ex.lineHeight = { unit: 'PIXELS', value: lpx }; ex.letterSpacing = { unit: 'PERCENT', value: lsp }; ex.characters = name === 'Eyebrow' ? 'WHY BAROBILL' : name + ' 기업의 연결'
  bindFill(ex, await T(name === 'Eyebrow' ? '--ui-primary' : '--ui-text-highlighted')); row.appendChild(ex); ex.resize(520, ex.height); ex.textAutoResize = 'HEIGHT'
  for (const [v, w] of [[code, 140], [size, 140], [lh, 140], [weight + ' · ' + ls, 120]]) { const t = add(row, await txt(v, 'sm/regular', '--ui-text')); t.resize(w, t.height); t.textAutoResize = 'HEIGHT' }
  const f = add(row, await txt(fig, 'sm/regular', '--ui-text-muted')); f.layoutGrow = 1; f.textAutoResize = 'HEIGHT'
}

// 5. 레이아웃 · 간격
const LAY = [['콘텐츠 폭', '1216', 'bb-container · --bb-content (1440 기준 좌우 112)'], ['넓은 화면 최대 폭', '1376', '--bb-content-wide · 1440 초과 시'], ['좌우 여백', '20 / 32 / 112', '--bb-gutter · 모바일 / 태블릿 / 1440 이상'], ['그리드', '12열 · 간격 32', '--bb-grid-columns · --bb-grid-gap'], ['섹션 상하 여백', '64 / 96 / 120', 'bb-section · 모바일 / 태블릿 / 데스크톱'], ['보조 섹션 상하', '64 / 96', 'bb-section-compact'], ['GNB 좌우', '32', '헤더는 풀폭']]
const s5 = await section('레이아웃 · 간격', '시안 프레임도 같은 규칙: 섹션 배경은 프레임 폭 전체, 콘텐츠는 1440에서 1216 · 넓으면 최대 1376 가운데.')
for (const [k, v, d] of LAY) {
  const row = add(s5, al(k, 'HORIZONTAL', 24), true)
  const a = add(row, await txt(k, 'sm/semibold')); a.resize(200, a.height); a.textAutoResize = 'HEIGHT'
  const b = add(row, await txt(v, 'sm/regular', '--ui-text')); b.resize(200, b.height); b.textAutoResize = 'HEIGHT'
  const c = add(row, await txt(d, 'sm/regular', '--ui-text-muted')); c.layoutGrow = 1
}

// 6. 라운드
const RAD = [['기본 --ui-radius', 6, '6 - Radius 0.375rem 모드'], ['버튼 · 입력', 9, 'rounded-md (×1.5)'], ['카드', 16, '확정 16px'], ['큰 패널', 24, 'rounded-2xl (×4)'], ['칩 · 아바타', 999, 'rounded-full']]
const s6 = await section('라운드', null)
const rl = add(s6, al('radius', 'HORIZONTAL', 24), true)
for (const [k, r, d] of RAD) {
  const c = add(rl, al(k, 'VERTICAL', 8)); c.layoutGrow = 1
  const box = figma.createRectangle(); box.resize(120, 80); box.cornerRadius = Math.min(r, 40); bindFill(box, await T('--ui-bg-elevated'))
  box.strokes = [figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', await T('--ui-border-accented'))]; box.strokeWeight = 1; c.appendChild(box); box.layoutSizingHorizontal = 'FILL'
  add(c, await txt(k + '  ' + (r === 999 ? 'full' : r + 'px'), 'sm/semibold'))
  add(c, await txt(d, 'xs/regular', '--ui-text-muted'))
}
return { id: root.id, h: Math.round(root.height), styles: Object.keys(S).length }
