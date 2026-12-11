// 시안(BwnalgNTmqhpjy9uGIZGt8 · 시안 · 전체 106:2) — 키트 밖 요소를 Nuxt UI 컴포넌트로 교체 (v0.5.1)
// use_figma로 실행. 화면 프레임 안, 인스턴스/컴포넌트 밖의 프레임만 대상. 반응(prototype)은 새 인스턴스로 옮긴다.
//
// 1) 칩: 높이 22~27 · 라운드 7~10 · 글자 1개 프레임 → Nuxt UI Badge md
//    배경 bg-muted/투명 → Neutral Subtle(라이트) / Neutral Outline(브랜드 다크 섹션, 투명 배경이던 것)
//    primary 10% → Primary Soft, warning 10% → Warning Soft
// 2) 링크: 가로 오토레이아웃 [글자, ≤24 화살표] · 배경 없음 · 글자색 primary/accent
//    → ButtonPrimary Variant=Link (text-sm → md, text-base → xl), IconLeading off, IconTrailing arrow-right,
//      좌우 패딩 0(코드: <UButton variant="link" class="px-0" trailing-icon>)
const KEYS = {
  badge: {
    neutralSubtle: '25b24824373e8e5d182000dbf6347608ea904ea2',
    neutralOutline: 'fec9dc7f7b0d1b276903b9d74c78cac913a5f2f7',
    primarySoft: '846299b4ed02d889a197ebcaaa8b26f6dd76e128',
    warningSoft: 'f25ccba78d5af70e536b2c1f2628f2d865110be9',
  },
  linkMd: '65f81a88e6ffdc54d9e0e4b189173d25054bd790',
  linkXl: '35aea5fa7f23a13d1724937a60669f592ca9f408',
  arrowRight: '09d11080b85678c9954cc9e5bc0e2a97ba4c2249',
}

const page = await figma.getNodeByIdAsync('106:2')
await figma.setCurrentPageAsync(page)
const inInst = (n) => { let p = n.parent; while (p && p.type !== 'PAGE') { if (['INSTANCE', 'COMPONENT', 'COMPONENT_SET'].includes(p.type)) return true; p = p.parent } return false }
const loaded = new Set()
async function loadFonts(node) {
  for (const t of node.findAll((n) => n.type === 'TEXT'))
    for (const s of t.getStyledTextSegments(['fontName'])) { const k = JSON.stringify(s.fontName); if (!loaded.has(k)) { await figma.loadFontAsync(s.fontName); loaded.add(k) } }
}
async function replace(frame, inst) {
  const par = frame.parent
  par.insertChild(par.children.indexOf(frame), inst)
  if (par.layoutMode === 'NONE' || frame.layoutPositioning === 'ABSOLUTE') { inst.x = frame.x; inst.y = frame.y; if (frame.layoutPositioning === 'ABSOLUTE') inst.layoutPositioning = 'ABSOLUTE' }
  if (frame.reactions?.length) await inst.setReactionsAsync(frame.reactions)
  frame.remove()
}

// 1) 칩
const badge = {}
for (const [k, key] of Object.entries(KEYS.badge)) badge[k] = await figma.importComponentByKeyAsync(key)
const role = (f) => {
  const p = f.fills[0]; if (!p || p.type !== 'SOLID') return null
  const id = p.boundVariables?.color?.id || ''
  if (id.startsWith('VariableID:e46d3334')) return 'neutralSubtle'
  const c = [p.color.r, p.color.g, p.color.b].map((x) => Math.round(x * 255)).join(','), o = p.opacity ?? 1
  if (o < 0.01) return 'neutralOutline'
  if (c === '41,98,255' && o < 0.2) return 'primarySoft'
  if (c === '240,177,0') return 'warningSoft'
  if (c === '243,244,246') return 'neutralSubtle'
  return null
}
const chips = page.findAll((f) => f.type === 'FRAME' && f.height >= 22 && f.height <= 27 && f.width <= 220 && typeof f.cornerRadius === 'number' && f.cornerRadius >= 7 && f.cornerRadius <= 10
  && f.findAll((n) => n.type === 'TEXT').length === 1 && !f.findAll((n) => n.type !== 'TEXT' && n.type !== 'FRAME').length).filter((f) => !inInst(f) && role(f))
for (const f of chips) {
  const i = badge[role(f)].createInstance(); await loadFonts(i)
  i.setProperties({ [Object.keys(i.componentProperties).find((k) => k.includes('Label'))]: f.findOne((n) => n.type === 'TEXT').characters })
  i.name = 'Badge'; await replace(f, i)
}

// 2) 링크
const linkMd = await figma.importComponentByKeyAsync(KEYS.linkMd)
const linkXl = await figma.importComponentByKeyAsync(KEYS.linkXl)
const arrow = await figma.importComponentByKeyAsync(KEYS.arrowRight)
let links = 0
for (const f of page.findAll((n) => n.type === 'FRAME' && n.layoutMode === 'HORIZONTAL' && n.children.length === 2 && n.height <= 40).filter((f) => !inInst(f))) {
  const [a, b] = f.children
  const t = a.type === 'TEXT' ? a : (a.type === 'FRAME' && a.children.length === 1 && a.children[0].type === 'TEXT' ? a.children[0] : null)
  if (!t || b.width > 24 || b.height > 24 || f.fills.some((x) => x.visible !== false)) continue
  const vid = t.fills[0]?.boundVariables?.color?.id
  const vn = vid ? (await figma.variables.getVariableByIdAsync(vid))?.name : ''
  if (!/primary|accent/.test(vn || '')) continue
  const st = t.textStyleId ? (await figma.getStyleByIdAsync(t.textStyleId)).name : ''
  const i = (/text-base/.test(st) ? linkXl : linkMd).createInstance(); await loadFonts(i)
  const P = i.componentProperties, k = (s) => Object.keys(P).find((x) => x.includes(s))
  i.setProperties({ [k('LabelSlot')]: t.characters, [k('IconLeading#')]: false, [k('IconTrailing#')]: true, [k('IconTrailingName')]: arrow.id })
  i.paddingLeft = 0; i.paddingRight = 0; i.name = 'Link'
  await replace(f, i); links++
}
return { chips: chips.length, links }
