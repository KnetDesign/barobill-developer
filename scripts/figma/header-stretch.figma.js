// 헤더가 시안 프레임 폭에 맞춰 늘어나게 (use_figma, 페이지마다 1회). PAGE_ID만 바꿔 실행.
// 오토레이아웃 부모 → FILL, 일반 프레임 부모 → 제약 STRETCH. 헤더 안 첫 줄(로고·메뉴·버튼)도 FILL, 메뉴 영역은 남는 폭을 채움
const PAGE_ID = __PAGE__
await figma.setCurrentPageAsync(await figma.getNodeByIdAsync(PAGE_ID))
const out = []
for (const root of figma.currentPage.children.filter(n => n.type === 'FRAME')) {
  for (const h of root.findAll(n => n.type === 'FRAME' && /^(Header|Banner)$/i.test(n.name) && n.height <= 80 && Math.abs(n.absoluteBoundingBox.y - root.absoluteBoundingBox.y) < 2)) { // 사이트 헤더만(맨 위·높이 80 이하). 섹션 제목 묶음 'Header'는 제외
    const p = h.parent, al = p.layoutMode && p.layoutMode !== 'NONE'
    try {
      if (al) { if (h.layoutPositioning === 'ABSOLUTE') h.constraints = { horizontal: 'STRETCH', vertical: h.constraints.vertical }; else h.layoutSizingHorizontal = 'FILL' }
      else { h.constraints = { horizontal: 'STRETCH', vertical: h.constraints.vertical }; if (Math.abs(h.width - p.width) > 0.5) { h.x = 0; h.resize(p.width, h.height) } }
      if (h.layoutMode && h.layoutMode !== 'NONE') for (const c of h.children) if (Math.abs(c.width - h.width) < 1 && c.layoutPositioning !== 'ABSOLUTE') c.layoutSizingHorizontal = 'FILL'
      out.push({ root: root.id, id: h.id, mode: al ? 'FILL' : 'STRETCH', w: Math.round(h.width), pw: Math.round(p.width) })
    } catch (e) { out.push({ id: h.id, err: String(e).slice(0, 80) }) }
  }
}
return { page: PAGE_ID, count: out.length, out }
