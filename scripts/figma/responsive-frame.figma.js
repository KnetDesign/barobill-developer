// 시안 프레임 반응형 전환 (재디자인 없음: 1440 기준 배치는 그대로, 폭이 바뀔 때만 따라 늘고 줄게)
// use_figma에서 ROOT_ID·PAGE_ID를 바꿔 실행. 규칙:
// 1) 세로 오토레이아웃 안에서 부모 안쪽 폭과 같은 자식 → FILL (텍스트 포함)
// 2) 바로빌 컨테이너(좌우 112 · max1440) → FILL + maxWidth 1600(=콘텐츠 1376, 코드 bb-container와 동일), 부모 섹션 가운데 정렬
// 3) FILL이 된 그리드 → 고정 트랙을 같은 비율의 FLEX(fr)로, 트랙 폭과 같은 셀 자식 → FILL
// 4) 가로 오토레이아웃에서 폭이 같은 고정 자식들로 꽉 찬 줄 → 자식 FILL(균등 분배)
// 5) 오토레이아웃이 아닌 전폭 래퍼(히어로 배경 등) → 자식 constraints 좌우 STRETCH
// 6) 헤더 컨테이너 → FILL, 최대폭 해제
const PAGE_ID = '__PAGE__', ROOT_ID = '__ROOT__'
const page = await figma.getNodeByIdAsync(PAGE_ID); await figma.setCurrentPageAsync(page)
const root = await figma.getNodeByIdAsync(ROOT_ID)
const fonts = new Set()
root.findAll(n => n.type === 'TEXT').forEach(t => { if (t.fontName !== figma.mixed) fonts.add(JSON.stringify(t.fontName)); else t.getStyledTextSegments(['fontName']).forEach(s => fonts.add(JSON.stringify(s.fontName))) })
for (const f of fonts) { try { await figma.loadFontAsync(JSON.parse(f)) } catch (e) {} }
const st = { fill: 0, text: 0, container: 0, grid: 0, gridCell: 0, row: 0, stretch: 0, errors: [] }
const AL = n => n.layoutMode && n.layoutMode !== 'NONE'
const fill = (c, key) => { try { c.layoutSizingHorizontal = 'FILL'; st[key]++ } catch (e) { st.errors.push(c.id + ' ' + e.message.slice(0, 60)) } }
const walk = n => {
  if (!('children' in n) || n.type === 'INSTANCE') return
  // (5) 전폭 비-오토레이아웃 래퍼
  if (!AL(n) && n !== root && n.layoutSizingHorizontal === 'FILL') {
    for (const c of n.children) if (Math.abs(c.width - n.width) <= 40) { c.constraints = { horizontal: 'STRETCH', vertical: c.constraints.vertical }; st.stretch++ }
  }
  if (n.layoutMode === 'VERTICAL') {
    const inner = n.width - n.paddingLeft - n.paddingRight
    for (const c of n.children) {
      if (c.layoutPositioning === 'ABSOLUTE' || c.layoutSizingHorizontal === 'FILL') continue
      if (Math.abs(c.width - inner) < 1) fill(c, c.type === 'TEXT' ? 'text' : 'fill')
    }
  }
  if (n.layoutMode === 'HORIZONTAL') {
    const inner = n.width - n.paddingLeft - n.paddingRight
    const flow = n.children.filter(c => c.layoutPositioning !== 'ABSOLUTE')
    const used = flow.reduce((a, c) => a + c.width, 0) + n.itemSpacing * (flow.length - 1)
    if (n.layoutSizingHorizontal === 'FILL' && flow.length >= 2 && Math.abs(used - inner) < 2 && flow.every(c => c.type !== 'TEXT' && c.layoutSizingHorizontal === 'FIXED' && Math.abs(c.width - flow[0].width) <= 1)) flow.forEach(c => fill(c, 'row'))
  }
  if (n.layoutMode === 'GRID' && n.layoutSizingHorizontal === 'FILL') {
    const sizes = n.gridColumnSizes
    if (sizes && sizes.length && sizes.every(s => s.type === 'FIXED')) {
      const tracks = sizes.map(s => s.value)
      n.gridColumnSizes = tracks.map(v => ({ type: 'FLEX', value: Math.round(v * 1000) / 1000 }))
      st.grid++
      for (const c of n.children) {
        if (c.layoutPositioning === 'ABSOLUTE' || c.layoutSizingHorizontal === 'FILL') continue
        const a = c.gridColumnAnchorIndex ?? 0, span = c.gridColumnSpan ?? 1
        const w = tracks.slice(a, a + span).reduce((x, y) => x + y, 0) + n.gridColumnGap * (span - 1)
        if (Math.abs(c.width - w) < 1.5) fill(c, 'gridCell')
      }
    }
  }
  // (2) 바로빌 컨테이너
  if (n.type === 'FRAME' && !(n.fills.length && n.fills.some(f => f.visible !== false && (f.opacity ?? 1) > 0)) && (n.maxWidth === 1440 || n.maxWidth == null) && n.paddingLeft === 112 && n.paddingRight === 112 && n.layoutSizingHorizontal === 'FILL') {
    n.maxWidth = 1600; st.container++
    const p = n.parent; if (p && p.layoutMode === 'VERTICAL') p.counterAxisAlignItems = 'CENTER'
  } else if (n.maxWidth === 1440 && n.layoutSizingHorizontal === 'FILL') { n.maxWidth = null; st.container++ }
  n.children.forEach(walk)
}
walk(root)
// (2-2) 면 색이 뒤 배경과 같은 112 패딩 섹션(흰 면 위 흰 섹션 등)도 최대폭 적용 — 다른 색 면(전폭 배경)은 그대로
const resolvedFill = async n => { if (!('fills' in n) || n.fills === figma.mixed) return null; const f = [...n.fills].reverse().find(f => f.type === 'SOLID' && f.visible !== false && (f.opacity ?? 1) > 0.95); if (!f) return null; if (f.boundVariables?.color) { const v = await figma.variables.getVariableByIdAsync(f.boundVariables.color.id); return v ? v.resolveForConsumer(n).value : f.color } return f.color }
const sameColor = (a, b) => a && b && Math.abs(a.r - b.r) < 0.01 && Math.abs(a.g - b.g) < 0.01 && Math.abs(a.b - b.b) < 0.01
for (const n of root.findAll(n => n.type === 'FRAME' && (n.maxWidth == null || n.maxWidth === 1440) && n.paddingLeft === 112 && n.paddingRight === 112 && n.layoutSizingHorizontal === 'FILL')) {
  const own = await resolvedFill(n); let bg = null, a = n.parent
  while (a && a.type !== 'PAGE' && !bg) { bg = await resolvedFill(a); a = a.parent }
  if (!own || sameColor(own, bg)) { n.maxWidth = 1600; st.container++; if (n.parent.layoutMode === 'VERTICAL') n.parent.counterAxisAlignItems = 'CENTER' }
}
return st
