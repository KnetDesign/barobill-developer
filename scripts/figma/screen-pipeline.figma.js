// 시안 화면 프레임 일괄 처리 (use_figma, 2프레임씩 실행하면 60초 안에 끝남). ROOTS·PAGE_ID만 바꿔 실행.
// 1) 색 연결: 값이 '정확히 같은' 색만 라이브러리 변수에 연결(bind-library.figma.js와 같은 규칙). 브랜드 다크 면은 3 - Tokens Dark 모드
// 2) 반응형(responsive-frame.figma.js와 같은 규칙): 부모 폭과 같은 자식 FILL, 그리드 고정 트랙 → 같은 비율 FLEX,
//    112 패딩 섹션 최대폭 1600(콘텐츠 1376) 가운데, 프레임 높이 HUG
// 3) 텍스트(text-fit.figma.js와 같은 규칙): 미설치 스타일 이름 교정, 한 줄 라벨 HUG, 여러 줄은 단어 단위 줄바꿈(U+2028)
// 4) 내용이 넘치는 오토레이아웃 컨테이너는 높이 HUG
const ROOTS = __ROOTS__, PAGE_ID = '__PAGE__', TOL = 3
let bindStats
{
const LIB = 'Barobill'
const hex = c => '#' + [c.r, c.g, c.b].map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join('')
const M = figma.mixed
const libCols = (await figma.teamLibrary.getAvailableLibraryVariableCollectionsAsync()).filter(c => c.libraryName.includes(LIB))
const imported = {}, listCache = {}
async function lib(colName, varName) {
  const key = colName + '/' + varName
  if (key in imported) return imported[key]
  const col = libCols.find(c => c.name === colName)
  if (!col) return (imported[key] = null)
  const list = listCache[col.key] || (listCache[col.key] = await figma.teamLibrary.getVariablesInLibraryCollectionAsync(col.key))
  const v = list.find(x => x.name === varName)
  return (imported[key] = v ? await figma.variables.importVariableByKeyAsync(v.key) : null)
}
const T = n => lib('3 - Tokens', n), B = n => lib('7 - Barobill', n), P = n => lib('1 - Primary', n)
const MAP = {
  light: {
    text: { '#101828': T('--ui-text-highlighted'), '#364153': T('--ui-text'), '#4a5565': T('--ui-text-toned'), '#6a7282': T('--ui-text-muted'), '#99a1af': T('--ui-text-dimmed'), '#2962ff': T('--ui-primary'), '#2354db': B('color/accent'), '#ffffff': T('--ui-text-inverted') },
    fill: { '#ffffff': T('--ui-bg'), '#f9fafb': T('--ui-bg-muted'), '#f3f4f6': T('--ui-bg-elevated'), '#e5e7eb': T('--ui-bg-accented'), '#2962ff': T('--ui-primary'), '#f2f6ff': B('color/accent-soft'), '#101828': B('color/surface-brand') },
    stroke: { '#e5e7eb': T('--ui-border'), '#d1d5dc': T('--ui-border-accented'), '#2962ff': T('--ui-primary'), '#2354db': B('color/accent'), '#a5bdff': B('color/accent-line'), '#101828': T('--ui-text-highlighted'), '#6a7282': T('--ui-text-muted'), '#99a1af': T('--ui-text-dimmed'), '#364153': T('--ui-text') }
  },
  dark: {
    text: { '#ffffff': T('--ui-text-highlighted'), '#e5e7eb': T('--ui-text'), '#d1d5dc': T('--ui-text-toned'), '#99a1af': T('--ui-text-muted'), '#6a7282': T('--ui-text-dimmed'), '#2962ff': P('primary-500'), '#6d94ff': P('primary-400'), '#a5bdff': B('color/accent') },
    fill: { '#1e2939': T('--ui-bg-muted'), '#364153': T('--ui-bg-accented'), '#2962ff': P('primary-500'), '#101828': B('color/surface-brand') },
    stroke: { '#1e2939': T('--ui-border'), '#364153': T('--ui-border-accented'), '#2962ff': P('primary-500'), '#99a1af': T('--ui-text-muted'), '#6a7282': T('--ui-text-dimmed'), '#d1d5dc': T('--ui-text-toned') }
  }
}
for (const ctx of Object.values(MAP)) for (const kind of Object.values(ctx)) for (const k of Object.keys(kind)) kind[k] = await kind[k]
async function colOf(colName, anyVar) { const v = await lib(colName, anyVar); return v ? figma.variables.getVariableCollectionByIdAsync(v.variableCollectionId) : null }
const tokensCol = await colOf('3 - Tokens', '--ui-bg'), neutralCol = await colOf('2 - Neutral', 'neutral-900'), radiusCol = await colOf('6 - Radius', 'radius')
const modeId = (col, name) => col && col.modes.find(m => m.name === name)?.modeId
await figma.setCurrentPageAsync(await figma.getNodeByIdAsync(PAGE_ID))
const lum = c => 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b
function ownSolid(n) { if (!('fills' in n) || n.fills === M) return null; const f = [...n.fills].reverse().find(f => f.type === 'SOLID' && f.visible !== false && (f.opacity ?? 1) > 0.95); return f ? f.color : null }
function ctxOf(n) { let a = n.parent; while (a && a.type !== 'PAGE') { const c = ownSolid(a); if (c) return lum(c) < 0.25 ? 'dark' : 'light'; a = a.parent } return 'light' }
async function rawHex(paint, node) {
  if (paint.type !== 'SOLID' || paint.visible === false) return null
  if ((paint.opacity ?? 1) < 0.999) return null
  const b = paint.boundVariables?.color
  if (b) { const v = await figma.variables.getVariableByIdAsync(b.id); if (!v || v.remote) return null; const r = v.resolveForConsumer(node); return r && typeof r.value === 'object' && (r.value.a ?? 1) > 0.999 ? hex(r.value) : null }
  return hex(paint.color)
}
const stats = { bound: 0, darkRoots: 0 }
const roots = await Promise.all(ROOTS.map(id => figma.getNodeByIdAsync(id)))
for (const f of roots) {
  if (neutralCol) f.setExplicitVariableModeForCollection(neutralCol, modeId(neutralCol, 'Gray'))
  if (radiusCol) f.setExplicitVariableModeForCollection(radiusCol, modeId(radiusCol, '0.375rem (6px)'))
  if (tokensCol) f.setExplicitVariableModeForCollection(tokensCol, modeId(tokensCol, 'Light'))
}
const ICON = ['VECTOR', 'BOOLEAN_OPERATION', 'STAR', 'LINE', 'POLYGON']
for (const n of roots.flatMap(r => [r, ...r.findAll(n => 'fills' in n || 'strokes' in n)])) {
  const ctx = ctxOf(n), own = ownSolid(n)
  const isDarkRoot = n.type === 'FRAME' && n.children.length > 0 && own && lum(own) < 0.25 && ctx === 'light'
  if (isDarkRoot && tokensCol) { stats.darkRoots++; n.setExplicitVariableModeForCollection(tokensCol, modeId(tokensCol, 'Dark')) }
  const isLightRoot = n.type === 'FRAME' && n.children.length > 0 && own && lum(own) >= 0.25 && ctx === 'dark'
  if (isLightRoot && tokensCol) n.setExplicitVariableModeForCollection(tokensCol, modeId(tokensCol, 'Light'))
  const selfCtx = isDarkRoot ? 'dark' : isLightRoot ? 'light' : ctx
  const kindFill = n.type === 'TEXT' || ICON.includes(n.type) ? 'text' : 'fill'
  for (const prop of ['fills', 'strokes']) {
    if (!(prop in n) || n[prop] === M || !n[prop].length) continue
    const arr = [...n[prop]]; let changed = false
    for (let i = 0; i < arr.length; i++) {
      const h = await rawHex(arr[i], n); if (!h) continue
      const v = MAP[selfCtx][prop === 'fills' ? kindFill : 'stroke'][h]
      if (!v || arr[i].boundVariables?.color?.id === v.id) continue
      arr[i] = figma.variables.setBoundVariableForPaint({ ...arr[i], boundVariables: {} }, 'color', v); changed = true; stats.bound++
    }
    if (changed) { try { n[prop] = arr } catch (e) {} }
  }
}
bindStats = stats
}
async function run(root) {
const fonts = new Set()
root.findAll(n => n.type === 'TEXT').forEach(t => { t.getStyledTextSegments(['fontName']).forEach(s => fonts.add(JSON.stringify(s.fontName))) })
for (const f of fonts) { try { await figma.loadFontAsync(JSON.parse(f)) } catch (e) {} }
const st = { fill: 0, grid: 0, container: 0, errors: 0 }
const AL = n => n.layoutMode && n.layoutMode !== 'NONE'
const fill = c => { try { c.layoutSizingHorizontal = 'FILL'; st.fill++ } catch (e) { st.errors++ } }
const walk = n => {
  if (!('children' in n) || n.type === 'INSTANCE') return
  if (!AL(n) && n !== root && n.layoutSizingHorizontal === 'FILL') for (const c of n.children) if (Math.abs(c.width - n.width) <= 40) c.constraints = { horizontal: 'STRETCH', vertical: c.constraints.vertical }
  if (n.layoutMode === 'VERTICAL') { const inner = n.width - n.paddingLeft - n.paddingRight; for (const c of n.children) { if (c.layoutPositioning === 'ABSOLUTE' || c.layoutSizingHorizontal === 'FILL') continue; if (Math.abs(c.width - inner) < 1) fill(c) } }
  if (n.layoutMode === 'HORIZONTAL') {
    const inner = n.width - n.paddingLeft - n.paddingRight, flow = n.children.filter(c => c.layoutPositioning !== 'ABSOLUTE')
    const used = flow.reduce((a, c) => a + c.width, 0) + n.itemSpacing * (flow.length - 1)
    if (n.layoutSizingHorizontal === 'FILL' && flow.length >= 2 && Math.abs(used - inner) < 2 && flow.every(c => c.type !== 'TEXT' && c.layoutSizingHorizontal === 'FIXED' && Math.abs(c.width - flow[0].width) <= 1)) flow.forEach(fill)
  }
  if (n.layoutMode === 'GRID' && n.layoutSizingHorizontal === 'FILL') {
    const sizes = n.gridColumnSizes
    if (sizes && sizes.length && sizes.every(s => s.type === 'FIXED')) {
      const tracks = sizes.map(s => s.value); n.gridColumnSizes = tracks.map(v => ({ type: 'FLEX', value: Math.round(v * 1000) / 1000 })); st.grid++
      for (const c of n.children) { if (c.layoutPositioning === 'ABSOLUTE' || c.layoutSizingHorizontal === 'FILL') continue; const a = c.gridColumnAnchorIndex ?? 0, span = c.gridColumnSpan ?? 1; const w = tracks.slice(a, a + span).reduce((x, y) => x + y, 0) + n.gridColumnGap * (span - 1); if (Math.abs(c.width - w) < 1.5) fill(c) }
    }
  }
  if (n.maxWidth === 1440 && n.layoutSizingHorizontal === 'FILL' && n.paddingLeft !== 112) { n.maxWidth = null; st.container++ }
  n.children.forEach(walk)
}
walk(root)
const resolvedFill = async n => { if (!('fills' in n) || n.fills === figma.mixed) return null; const f = [...n.fills].reverse().find(f => f.type === 'SOLID' && f.visible !== false && (f.opacity ?? 1) > 0.95); if (!f) return null; if (f.boundVariables?.color) { const v = await figma.variables.getVariableByIdAsync(f.boundVariables.color.id); return v ? v.resolveForConsumer(n).value : f.color } return f.color }
const sameColor = (a, b) => a && b && Math.abs(a.r - b.r) < 0.01 && Math.abs(a.g - b.g) < 0.01 && Math.abs(a.b - b.b) < 0.01
for (const n of root.findAll(n => n.type === 'FRAME' && (n.maxWidth == null || n.maxWidth === 1440) && n.paddingLeft === 112 && n.paddingRight === 112 && n.layoutSizingHorizontal === 'FILL')) {
  const own = await resolvedFill(n); let bg = null, a = n.parent
  while (a && a.type !== 'PAGE' && !bg) { bg = await resolvedFill(a); a = a.parent }
  if (!own || sameColor(own, bg)) { n.maxWidth = 1600; st.container++; if (n.parent.layoutMode === 'VERTICAL') n.parent.counterAxisAlignItems = 'CENTER' }
}
root.primaryAxisSizingMode = 'AUTO'
const LS = String.fromCharCode(0x2028), reLS = new RegExp(LS, 'g'), FIX = { 'Semi Bold': 'SemiBold', 'Extra Bold': 'ExtraBold' }
const texts = root.findAll(n => n.type === 'TEXT' && n.visible)
const st2 = { renamed: 0, rewrapped: 0, hugged: 0, errors: 0 }
for (const s of ['Regular', 'Medium', 'SemiBold', 'Bold', 'ExtraBold']) await figma.loadFontAsync({ family: 'Pretendard', style: s })
for (const t of texts) { try { for (const s of t.getStyledTextSegments(['fontName'])) { if (s.fontName.family === 'Pretendard' && FIX[s.fontName.style]) { t.setRangeFontName(s.start, s.end, { family: 'Pretendard', style: FIX[s.fontName.style] }); st2.renamed++ } else await figma.loadFontAsync(s.fontName) } } catch (e) { st2.errors++ } }
for (const t of texts) {
  try {
    if (t.textAutoResize === 'WIDTH_AND_HEIGHT' || t.getStyledTextSegments(['fontName', 'fontSize', 'letterSpacing']).length !== 1) continue
    const orig = t.characters, base = orig.replace(reLS, ' ')
    const probe = t.clone(); probe.textAutoResize = 'WIDTH_AND_HEIGHT'
    const measure = s => { probe.characters = s || ' '; return probe.width }
    const full = base.includes('\n') ? Infinity : measure(base)
    if (full <= t.width + TOL) {
      probe.remove(); if (orig !== base) t.characters = base
      if (full > t.width - 0.5) {
        const w0 = t.width; const chain = []; let n = t.parent
        while (n && n !== root && n.type === 'FRAME' && n.layoutMode && n.layoutMode !== 'NONE' && Math.abs(n.width - w0) < 0.6) { chain.push(n); n = n.parent }
        const p = t.parent
        if (chain.length || (p && (p.layoutSizingHorizontal === 'HUG' || (t.textAlignHorizontal === 'LEFT' && p.counterAxisAlignItems === 'MIN')))) { t.textAutoResize = 'WIDTH_AND_HEIGHT'; for (const c of chain) c.layoutSizingHorizontal = 'HUG'; st2.hugged++ }
        else if (t.layoutSizingHorizontal !== 'FILL') { t.resize(Math.ceil(full) + 1, t.height); t.textAutoResize = 'HEIGHT' }
      }
      continue
    }
    const W = t.width - 0.5
    const res = base.split('\n').map(p => { const lines = []; let cur = ''; for (const w of p.split(' ')) { const nx = cur ? cur + ' ' + w : w; if (!cur || measure(nx) <= W) cur = nx; else { lines.push(cur); cur = w } } lines.push(cur); return lines.join(LS) }).join('\n')
    probe.remove()
    if (res !== orig) { t.characters = res; st2.rewrapped++ }
  } catch (e) { st2.errors++ }
}
const over = root.findAll(n => n.type === 'FRAME' && n.layoutMode && n.layoutMode !== 'NONE' && !n.clipsContent && n.children.length && n.layoutSizingVertical !== 'HUG' && n.parent.layoutMode && n.parent.layoutMode !== 'NONE')
  .filter(n => Math.max(...n.children.filter(c => c.visible && c.layoutPositioning !== 'ABSOLUTE').map(c => c.y + c.height), 0) + n.paddingBottom > n.height + 2)
let hugV = 0
for (const n of over) { try { n.layoutSizingVertical = 'HUG'; hugV++ } catch (e) {} }
return { id: root.id, ...st, text: st2, hugV }
}
const out = []
for (const id of ROOTS) out.push(await run(await figma.getNodeByIdAsync(id)))
return { bind: bindStats, out }
