// use_figma 스크립트 — 시안 화면의 하드코딩 색·글자를 공통 라이브러리(Nuxt UI x Barobill) 변수·스타일에 연결한다.
// 원칙: 값이 '정확히 같은' 것만 연결(화면이 바뀌지 않음). 다른 값은 그대로 두고 목록으로 돌려준다.
// 사용: 아래 PAGE_ID를 바꿔 페이지마다 한 번씩 실행. DRY=true면 바꾸지 않고 집계만.
const PAGE_ID = '__PAGE_ID__'
const ROOTS = __ROOTS__ // null이면 페이지 전체, 배열이면 해당 화면 프레임만(시간 초과 방지)
const DRY = __DRY__
const LIB = 'Barobill'
const hex = c => '#' + [c.r, c.g, c.b].map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join('')
const M = figma.mixed

// ---------- 라이브러리 변수 가져오기 ----------
const libCols = (await figma.teamLibrary.getAvailableLibraryVariableCollectionsAsync()).filter(c => c.libraryName.includes(LIB))
const imported = {}
const listCache = {}
async function lib(colName, varName) {
  const key = colName + '/' + varName
  if (key in imported) return imported[key]
  const col = libCols.find(c => c.name === colName)
  if (!col) return (imported[key] = null)
  const list = listCache[col.key] || (listCache[col.key] = await figma.teamLibrary.getVariablesInLibraryCollectionAsync(col.key))
  const v = list.find(x => x.name === varName)
  return (imported[key] = v ? await figma.variables.importVariableByKeyAsync(v.key) : null)
}
const T = n => lib('3 - Tokens', n)
const B = n => lib('7 - Barobill', n) // 게시 전이면 null → 건너뜀
const P = n => lib('1 - Primary', n)

// 문맥(라이트 면 / 브랜드 다크 면)별 값 → 변수. 다크 면은 3 - Tokens를 Dark 모드로 지정하므로 Dark 값 기준.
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

// ---------- 모드 지정용 컬렉션 ----------
async function colOf(colName, anyVar) { const v = await lib(colName, anyVar); return v ? figma.variables.getVariableCollectionByIdAsync(v.variableCollectionId) : null }
const tokensCol = await colOf('3 - Tokens', '--ui-bg')
const neutralCol = await colOf('2 - Neutral', 'neutral-900')
const radiusCol = await colOf('6 - Radius', 'radius')
const modeId = (col, name) => col && col.modes.find(m => m.name === name)?.modeId

const page = await figma.getNodeByIdAsync(PAGE_ID)
await figma.setCurrentPageAsync(page)

// 문맥 판단: 가장 가까운 불투명 단색 면의 밝기
const lum = c => 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b
function ownSolid(n) { if (!('fills' in n) || n.fills === M) return null; const f = [...n.fills].reverse().find(f => f.type === 'SOLID' && f.visible !== false && (f.opacity ?? 1) > 0.95); return f ? f.color : null }
function ctxOf(n) { let a = n.parent; while (a && a.type !== 'PAGE') { const c = ownSolid(a); if (c) return lum(c) < 0.25 ? 'dark' : 'light'; a = a.parent } return 'light' }
async function rawHex(paint, node) {
  if (paint.type !== 'SOLID' || paint.visible === false) return null
  if ((paint.opacity ?? 1) < 0.999) return null // 투명도 있는 색은 그대로
  const b = paint.boundVariables?.color
  if (b) { const v = await figma.variables.getVariableByIdAsync(b.id); if (!v || v.remote) return null; const r = v.resolveForConsumer(node); return r && typeof r.value === 'object' && (r.value.a ?? 1) > 0.999 ? hex(r.value) : null } // 로컬(토스 참고) 변수 → 값 기준 재연결
  return hex(paint.color)
}

const stats = { bound: 0, skipped: {}, darkRoots: 0, frames: 0 }
const miss = (k) => { stats.skipped[k] = (stats.skipped[k] || 0) + 1 }

// 최상위 화면 프레임: 모드 지정
const roots = ROOTS ? await Promise.all(ROOTS.map(id => figma.getNodeByIdAsync(id))) : page.children.filter(n => n.type === 'FRAME')
for (const f of roots) {
  stats.frames++
  if (DRY) continue
  if (neutralCol) f.setExplicitVariableModeForCollection(neutralCol, modeId(neutralCol, 'Gray'))
  if (radiusCol) f.setExplicitVariableModeForCollection(radiusCol, modeId(radiusCol, '0.375rem (6px)'))
  if (tokensCol) f.setExplicitVariableModeForCollection(tokensCol, modeId(tokensCol, 'Light'))
}

const nodes = ROOTS ? roots.flatMap(r => [r, ...r.findAll(n => 'fills' in n || 'strokes' in n)]) : page.findAll(n => 'fills' in n || 'strokes' in n)
for (const n of nodes) {
  const ctx = ctxOf(n)
  // 다크 면의 시작 프레임(부모는 라이트, 자신은 다크): Tokens Dark 모드 지정
  const own = ownSolid(n)
  // 다크 면의 시작 프레임(자식이 있는 프레임, 부모 문맥은 라이트) → Tokens Dark 모드 = 코드 .bb-surface-dark
  const isDarkRoot = n.type === 'FRAME' && n.children.length > 0 && own && lum(own) < 0.25 && ctx === 'light'
  if (isDarkRoot && tokensCol) { stats.darkRoots++; if (!DRY) n.setExplicitVariableModeForCollection(tokensCol, modeId(tokensCol, 'Dark')) }
  // 다크 면 안의 밝은 카드 → 다시 Light 모드(안쪽 글자색이 뒤집히지 않게)
  const isLightRoot = n.type === 'FRAME' && n.children.length > 0 && own && lum(own) >= 0.25 && ctx === 'dark'
  if (isLightRoot && tokensCol) { stats.lightRoots = (stats.lightRoots || 0) + 1; if (!DRY) n.setExplicitVariableModeForCollection(tokensCol, modeId(tokensCol, 'Light')) }
  // 노드 자신의 면·선은 자신에게 지정된 모드로 해석된다
  const selfCtx = isDarkRoot ? 'dark' : isLightRoot ? 'light' : ctx
  // 아이콘(벡터)은 글자색과 같은 규칙
  const ICON = ['VECTOR', 'BOOLEAN_OPERATION', 'STAR', 'LINE', 'POLYGON']
  const kindFill = n.type === 'TEXT' || ICON.includes(n.type) ? 'text' : 'fill'
  if ('fills' in n && n.fills !== M && n.fills.length) {
    const fills = [...n.fills]; let changed = false
    for (let i = 0; i < fills.length; i++) {
      const h = await rawHex(fills[i], n); if (!h) continue
      const c = selfCtx
      const v = MAP[c][kindFill][h]
      if (!v) { miss(`${c}/${kindFill} ${h}`); continue }
      if (fills[i].boundVariables?.color?.id === v.id) continue
      fills[i] = figma.variables.setBoundVariableForPaint({ ...fills[i], boundVariables: {} }, 'color', v); changed = true; stats.bound++
    }
    if (changed && !DRY) { try { n.fills = fills } catch (e) { miss("err " + e.message.slice(0, 40)) } }
  }
  if ('strokes' in n && n.strokes !== M && n.strokes.length) {
    const strokes = [...n.strokes]; let changed = false
    for (let i = 0; i < strokes.length; i++) {
      const h = await rawHex(strokes[i], n); if (!h) continue
      const v = MAP[selfCtx].stroke[h]
      if (!v) { miss(`${selfCtx}/stroke ${h}`); continue }
      if (strokes[i].boundVariables?.color?.id === v.id) continue
      strokes[i] = figma.variables.setBoundVariableForPaint({ ...strokes[i], boundVariables: {} }, 'color', v); changed = true; stats.bound++
    }
    if (changed && !DRY) { try { n.strokes = strokes } catch (e) { miss("err " + e.message.slice(0, 40)) } }
  }
}
stats.skipped = Object.fromEntries(Object.entries(stats.skipped).sort((a, b) => b[1] - a[1]).slice(0, 25))
stats.barobillPublished = !!(await B('color/accent'))
return stats
