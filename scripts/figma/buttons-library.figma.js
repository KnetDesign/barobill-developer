// 시안 버튼 → 라이브러리 Button 인스턴스 (use_figma). 라이브러리 기존 설정(크기·간격·상태·색)을 우선한다.
// 대상: 이름이 Link/Button인 가로 오토레이아웃, 라운드 9(=코드 rounded-md), 글자 1개(+뒤쪽 아이콘 0~1개).
// 역할 → 라이브러리:
//   파란 면 + 흰 글자            → ButtonPrimary · Solid
//   흰 면(--ui-bg) + 기본 글자     → ButtonNeutral · Outline
//   면 없음 + 파란 글자            → ButtonPrimary · Link
//   면 없음 + muted/toned/강조 글자 → ButtonNeutral · Link   (코드 variant="link" color="neutral")
//   면 없음 + 기본 글자            → ButtonNeutral · Ghost
//   흰 면 + neutral-900 글자          → ButtonSecondary · Solid (SECONDARY=true, 라이브러리 게시 후)
//   브랜드 다크 위 흰 글자 · 앞쪽 아이콘 버튼은 건너뜀(아이콘 종류를 알 수 없음) → EXCEPTIONS.md
// 크기: 글자 16 → xl(40) · 14 → lg(36)/md(32) · 12 → sm(28)/xs(24). 높이 50 히어로 버튼도 xl(코드 size="xl"과 같음)
// 뒤쪽 아이콘 → IconTrailing 켜고 arrow-right(코드 trailing-icon="i-lucide-arrow-right"). 좌우 여백 0이던 링크는 padding 0(코드 px-0)
// 폭: 원래 FIXED/FILL이면 유지(FILL은 layoutGrow 비율도 복사, 글자 가운데 = 코드 justify-center), HUG면 라이브러리 크기 그대로. 클릭 링크는 옮기고, 호버 시 State=Hover 변형으로.
const ROOTS = __ROOTS__, PAGE = '시안 · 전체', SECONDARY = __SECONDARY__
const KEY = { primary: 'a4b641a8f7a253e86b7fdd0e1ebf860eb779242d', neutral: '6a6b3ea15ffbaf1af3809d1106e08152d033e3f5', secondary: '22a6466974893719b65e876b663b9edbd2f15698' }
const ARROW = '09d11080b85678c9954cc9e5bc0e2a97ba4c2249'
const page = figma.root.children.find(p => p.name === PAGE); await figma.setCurrentPageAsync(page)
const sets = {}; for (const k of Object.keys(KEY)) if (k !== 'secondary' || SECONDARY) sets[k] = await figma.importComponentSetByKeyAsync(KEY[k])
const arrow = await figma.importComponentByKeyAsync(ARROW)
const pick = (set, variant, size, state) => set.children.find(c => c.name.includes('Variant=' + variant + ',') && c.name.includes('Size=' + size + ',') && c.name.includes('State=' + state + ',') && c.name.includes('Slot=Icon') && c.name.includes('Square=False'))
const vn = async p => !p || p.visible === false ? null : p.boundVariables && p.boundVariables.color ? (await figma.variables.getVariableByIdAsync(p.boundVariables.color.id)).name : (p.type === 'SOLID' && p.color.r > 0.99 && p.color.g > 0.99 && p.color.b > 0.99 ? 'White' : 'raw')
const radiusVar = await figma.variables.getVariableByIdAsync(pick(sets.primary, 'Solid', 'lg', 'Default').boundVariables.topLeftRadius.id)
const tokCol = await figma.variables.getVariableCollectionByIdAsync((await figma.variables.getVariableByIdAsync(pick(sets.primary, 'Solid', 'lg', 'Default').fills[0].boundVariables.color.id)).variableCollectionId)
const radiusCol = await figma.variables.getVariableCollectionByIdAsync(radiusVar.variableCollectionId), mode6 = radiusCol.modes.find(m => m.name.includes('6px'))
function role(bg, bd, tx) {
  if (bg === '--ui-primary' && tx === '--ui-text-inverted') return ['primary', 'Solid']
  if ((bg === 'White' || bg === '--ui-secondary') && /neutral-900|--ui-text-highlighted/.test(tx || '')) return SECONDARY ? ['secondary', 'Solid'] : null
  if (bg === '--ui-bg' && tx === '--ui-text') return ['neutral', 'Outline']
  if (!bg && tx === '--ui-primary') return ['primary', 'Link']
  if (!bg && /--ui-text-(muted|toned|highlighted)$/.test(tx || '')) return ['neutral', 'Link']
  if (!bg && tx === '--ui-text') return ['neutral', 'Ghost']
  return null
}
const size = (fs, h) => fs >= 16 ? 'xl' : fs >= 14 ? (h >= 34 ? 'lg' : 'md') : (h >= 26 ? 'sm' : 'xs')
const inInst = n => { for (let a = n.parent; a; a = a.parent) if (a.type === 'INSTANCE' || a.type === 'COMPONENT' || a.type === 'COMPONENT_SET') return true; return false }
const st = { swapped: 0, skipped: 0 }, why = {}, made = []
const skip = (r, b) => { st.skipped++; (why[r] = why[r] || []).length < 4 && why[r].push(b.id) }
for (const rid of ROOTS) {
  const root = await figma.getNodeByIdAsync(rid); if (!root) continue
  root.setExplicitVariableModeForCollection(radiusCol, mode6.modeId)
  const cands = root.findAll(n => n.type === 'FRAME' && /^(Link|Button)$/.test(n.name) && n.layoutMode === 'HORIZONTAL' && n.cornerRadius === 9 && n.height >= 22 && n.height <= 52 && n.width <= 440)
  for (const b of cands) {
    if (inInst(b) || b.removed) continue
    const ts = b.findAll(x => x.type === 'TEXT' && x.visible); if (ts.length !== 1) { skip('text≠1', b); continue }
    const t = ts[0], tIdx = b.children.findIndex(c => c === t || (c.type === 'FRAME' && c.findOne(x => x === t)))
    const icons = b.children.filter((c, i) => i !== tIdx && c.visible)
    if (icons.length > 1) { skip('icons>1', b); continue }
    if (icons.length && b.children.indexOf(icons[0]) < tIdx) { skip('leading icon', b); continue }
    if (typeof t.fontSize !== 'number') { skip('mixed font', b); continue }
    const r = role(await vn(b.fills[0]), await vn(b.strokes[0]), await vn(t.fills[0])); if (!r) { skip('role', b); continue }
    const [kind, variant] = r, sz = size(t.fontSize, b.height)
    const def = pick(sets[kind], variant, sz, 'Default'), hov = pick(sets[kind], variant, sz, 'Hover'); if (!def) { skip('no variant ' + kind + variant + sz, b); continue }
    const inst = def.createInstance()
    const fs = new Set(); inst.findAll(n => n.type === 'TEXT').forEach(x => x.getStyledTextSegments(['fontName']).forEach(s => fs.add(JSON.stringify(s.fontName)))); for (const f of fs) await figma.loadFontAsync(JSON.parse(f))
    const defs = sets[kind].componentPropertyDefinitions, props = {}
    for (const k of Object.keys(defs)) { if (k.startsWith('𝐓 LabelSlot')) props[k] = t.characters; else if (/^👁️ (Icon|Avatar)Leading#|^👁️ AvatarTrailing#/.test(k)) props[k] = false; else if (k.startsWith('👁️ IconTrailing#')) props[k] = icons.length === 1; else if (k.startsWith('↳ IconTrailingName#') && icons.length) props[k] = arrow.id }
    inst.setProperties(props)
    const parent = b.parent, idx = parent.children.indexOf(b); parent.insertChild(idx, inst)
    if (b.paddingLeft === 0 && variant === 'Link') { inst.paddingLeft = 0; inst.paddingRight = 0 }
    if (parent.layoutMode && parent.layoutMode !== 'NONE' && b.layoutPositioning !== 'ABSOLUTE') { if (b.layoutSizingHorizontal === 'FILL') { inst.layoutSizingHorizontal = 'FILL'; inst.layoutGrow = b.layoutGrow; inst.primaryAxisAlignItems = 'CENTER' } else if (b.layoutSizingHorizontal === 'FIXED' && b.width > inst.width + 1) { inst.resize(b.width, inst.height); inst.layoutSizingHorizontal = 'FIXED'; inst.primaryAxisAlignItems = 'CENTER' } } else { inst.x = b.x; inst.y = b.y + (b.height - inst.height) / 2 }
    inst.name = 'Button · ' + t.characters
    // 브랜드 다크 섹션(3 - Tokens = Dark 지정) 안의 파란 Solid 버튼은 코드(bb-surface-dark)처럼 Light 값 유지: 파란 면 + 흰 글자
    if (variant === 'Solid' && kind === 'primary') { for (let a = parent; a && a.type !== 'PAGE'; a = a.parent) { const m = a.explicitVariableModes && a.explicitVariableModes[tokCol.id]; if (m) { if (m !== tokCol.defaultModeId) inst.setExplicitVariableModeForCollection(tokCol, tokCol.defaultModeId); break } } }
    const click = (b.reactions || []).filter(x => x.trigger && x.trigger.type === 'ON_CLICK')
    await inst.setReactionsAsync(hov ? [...click, { trigger: { type: 'ON_HOVER' }, actions: [{ type: 'NODE', destinationId: hov.id, navigation: 'CHANGE_TO', transition: null }] }] : click)
    b.remove(); st.swapped++; made.push(`${kind}/${variant}/${sz}`)
  }
}
const tally = {}; made.forEach(m => tally[m] = (tally[m] || 0) + 1)
return { ...st, tally, why }
