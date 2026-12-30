// 브랜드 다크 섹션의 primary = #2962FF 고정 + 값이 정확히 같은 raw 색을 라이브러리 팔레트에 연결 (use_figma)
// 코드: 사이트 다크모드(.dark)는 --ui-primary = brand-400, 브랜드 다크 섹션(bb-surface-dark)은 primary를 바꾸지 않음 = brand-500(#2962FF).
// Figma에선 브랜드 다크 섹션을 3 - Tokens = Dark로 표현해 --ui-primary가 400(연한 파랑)이 되므로,
// 그 안의 --ui-primary 연결 색을 1 - Primary/primary-500(모드 무관 #2962FF)으로 다시 연결한다(라이브러리 기존 변수, 새 변수 없음).
// 버튼 인스턴스는 buttons-library 스크립트에서 3 - Tokens = Light를 지정해 같은 결과(파란 면 + 흰 글자).
const ROOTS = __ROOTS__
const TOK = 'VariableCollectionId:36cc47bad01164fb7c3a283957d6986f60ecc5c0/1865:2256', LIGHT = '1858:0'
const P500 = 'd9ecd989a7e7e5f9749f6049aa4e21f92b9b68de'
const HEX = { '#2354db': '7ba832083603561cb5fdfd3aa6dbf07fda442f2d' /* primary-600 */, '#a5bdff': '8a4904610a0cd8498e779b294a827b92b2f1292f' /* primary-300 */, '#f2f6ff': '775ee6de9a2bb4b52f02bf2980755e8e27356de3' /* primary-50 */, '#d1d5dc': 'ea39172230cb7ece2ec127a7f52d1f2fd64c7dbe' /* Gray/300 */, '#101828': 'f24a35bb89cc9d2eed4d3d6648a3cc928942f32d' /* Gray/900 */, '#fb2c36': '85b75e195550c02784ef5afbf48d2a9be5832421' /* Red/500 */ }
const page = figma.root.children.find(p => p.name === '시안 · 전체'); await figma.setCurrentPageAsync(page)
const p500 = await figma.variables.importVariableByKeyAsync(P500)
const hv = {}; for (const [h, k] of Object.entries(HEX)) hv[h] = await figma.variables.importVariableByKeyAsync(k)
const hex = c => '#' + [c.r, c.g, c.b].map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join('')
const nameCache = {}; const vname = async id => nameCache[id] ?? (nameCache[id] = (await figma.variables.getVariableByIdAsync(id)).name)
const darkOf = n => { for (let a = n; a && a.type !== 'PAGE'; a = a.parent) { const m = a.explicitVariableModes && a.explicitVariableModes[TOK]; if (m) return m !== LIGHT } return false }
const st = { darkPrimary: 0, hexBound: 0 }
for (const rid of ROOTS) {
  const r = await figma.getNodeByIdAsync(rid)
  for (const n of r.findAll(n => 'fills' in n)) {
    let inInst = false; for (let a = n.parent; a; a = a.parent) if (a.type === 'INSTANCE') { inInst = true; break } if (inInst || n.type === 'INSTANCE') continue
    for (const prop of ['fills', 'strokes']) {
      const ps = n[prop]; if (!Array.isArray(ps) || !ps.length) continue
      let changed = false; const next = []
      for (const p of ps) {
        if (p.type === 'SOLID' && p.boundVariables && p.boundVariables.color && (await vname(p.boundVariables.color.id)) === '--ui-primary' && darkOf(n)) { next.push(figma.variables.setBoundVariableForPaint(p, 'color', p500)); changed = true; st.darkPrimary++; continue }
        if (p.type === 'SOLID' && !(p.boundVariables && p.boundVariables.color) && hv[hex(p.color)]) { next.push(figma.variables.setBoundVariableForPaint(p, 'color', hv[hex(p.color)])); changed = true; st.hexBound++; continue }
        next.push(p)
      }
      if (changed) { if (n.type === 'TEXT') for (const s of n.getStyledTextSegments(['fontName'])) await figma.loadFontAsync(s.fontName); n[prop] = next }
    }
  }
}
return st
