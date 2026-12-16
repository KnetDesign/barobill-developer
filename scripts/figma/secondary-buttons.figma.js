// 시안의 '파란 버튼 옆 보조버튼'을 secondary(흰색) 규칙으로 맞춘다 (use_figma, 페이지마다 1회). PAGE_ID만 바꿔 실행.
// 대상: #2962ff 버튼과 같은 줄에 있는 버튼 중 회색 soft(#f3f4f6) 또는 투명 배경 + 흰 글자(다크 CTA 아웃라인)
// 적용: 배경 0 - Nuxt UI Colors/White, 글자·아이콘 2 - Neutral/neutral-900, 밝은 면이면 1px inside neutral-300 테두리(코드 ring-secondary-line)
const PAGE_ID = __PAGE__ // 예: '25:570'
await figma.setCurrentPageAsync(await figma.getNodeByIdAsync(PAGE_ID))
const cols = (await figma.teamLibrary.getAvailableLibraryVariableCollectionsAsync()).filter(c => c.libraryName.includes('Barobill'))
async function lib(colName, name) { const c = cols.find(c => c.name === colName); const v = c && (await figma.teamLibrary.getVariablesInLibraryCollectionAsync(c.key)).find(x => x.name === name); return v ? figma.variables.importVariableByKeyAsync(v.key) : null }
const WHITE = await lib('0 - Nuxt UI Colors', 'White'), N900 = await lib('2 - Neutral', 'neutral-900'), N300 = await lib('2 - Neutral', 'neutral-300')
if (!WHITE || !N900 || !N300) return { error: 'library variable missing', WHITE: !!WHITE, N900: !!N900, N300: !!N300 }
const hex = c => '#' + [c.r, c.g, c.b].map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join('')
async function solid(n) { if (!('fills' in n) || n.fills === figma.mixed) return null; const f = [...n.fills].reverse().find(f => f.type === 'SOLID' && f.visible !== false); if (!f) return null; let c = f.color; if (f.boundVariables?.color) { const v = await figma.variables.getVariableByIdAsync(f.boundVariables.color.id); const r = v && v.resolveForConsumer(n).value; if (r && typeof r === 'object') c = r } return { hex: hex(c), o: f.opacity ?? 1 } }
const paint = v => figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', v)
const done = []
for (const root of figma.currentPage.children.filter(n => n.type === 'FRAME')) {
  const blues = root.findAll(n => (n.type === 'FRAME' || n.type === 'INSTANCE') && n.height < 80 && 'children' in n && !!n.findOne(c => c.type === 'TEXT'))
  for (const b of blues) {
    const bs = await solid(b); if (!bs || bs.hex !== '#2962ff' || bs.o < 0.99) continue
    let bg = null, a = b.parent; while (a && a.type !== 'PAGE' && !bg) { const s = await solid(a); if (s && s.o > 0.99) bg = s.hex; a = a.parent }
    const darkBg = bg && parseInt(bg.slice(1, 3), 16) < 64
    for (const s of b.parent.children) {
      if (s === b || s.type !== 'FRAME' || s.height < 32 || s.height > 60 || !s.cornerRadius) continue // 모서리 0 = 도식 막대 등 버튼 아님
      const t = s.findOne(c => c.type === 'TEXT'); if (!t) continue
      const f = await solid(s), tc = await solid(t)
      const softGray = f && f.hex === '#f3f4f6' && f.o > 0.99
      const darkOutline = (!f || f.o < 0.05) && tc && tc.hex === '#ffffff' && darkBg
      if (!softGray && !darkOutline) continue
      for (const seg of t.getStyledTextSegments(['fontName'])) await figma.loadFontAsync(seg.fontName)
      s.fills = [paint(WHITE)]
      if (darkBg) s.strokes = []
      else { s.strokes = [paint(N300)]; s.strokeWeight = 1; s.strokeAlign = 'INSIDE' }
      for (const g of s.findAll(c => c.type === 'TEXT' || c.type === 'VECTOR' || c.type === 'BOOLEAN_OPERATION')) {
        if (g.type === 'TEXT') g.fills = [paint(N900)]
        else if (g.strokes?.length) g.strokes = [paint(N900)]
        else if (g.fills !== figma.mixed && g.fills.length) g.fills = [paint(N900)]
      }
      done.push({ id: s.id, text: t.characters.slice(0, 16), darkBg })
    }
  }
}
return { page: PAGE_ID, count: done.length, done }
