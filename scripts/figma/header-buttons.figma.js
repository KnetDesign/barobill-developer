// 헤더 버튼 → 라이브러리 Button 인스턴스 (use_figma). 크기·글자·색이 라이브러리와 정확히 같은 것만 바꾼다.
//  - '테스트 시작하기' (36h · 14 Medium · 좌우 12 · --ui-primary 면)  → ButtonPrimary · Solid · lg
//  - '로그인' (36h · 14 Medium · 좌우 12 · 면 없음 · --ui-text 글자) → ButtonNeutral · Ghost · lg
//  - 브랜드 다크 헤더의 흰 글자 '로그인'(--ui-text-inverted)은 라이브러리 Ghost와 색이 달라 화면 예외로 둔다(EXCEPTIONS.md).
// 라운드: 라이브러리 기본 모드(4px → 버튼 6)가 코드(--ui-radius 6px → 버튼 9)와 달라, 화면 루트에 '6 - Radius' = 0.375rem 모드를 지정.
// 기존 클릭 링크는 그대로 옮기고, 마우스를 올리면 State=Hover 변형으로 바뀌는 반응을 더한다(인스턴스에서만, 라이브러리 수정 없음).
const ROOTS = __ROOTS__, PAGE = '시안 · 전체'
const KEYS = { primary: 'a4b641a8f7a253e86b7fdd0e1ebf860eb779242d', neutral: '6a6b3ea15ffbaf1af3809d1106e08152d033e3f5' }
const page = figma.root.children.find(p => p.name === PAGE); await figma.setCurrentPageAsync(page)
const sets = { primary: await figma.importComponentSetByKeyAsync(KEYS.primary), neutral: await figma.importComponentSetByKeyAsync(KEYS.neutral) }
const pick = (set, variant, state) => set.children.find(c => c.name.includes('Variant=' + variant + ',') && c.name.includes('Size=lg') && c.name.includes('State=' + state) && c.name.includes('Slot=Icon') && c.name.includes('Square=False'))
const V = { primary: [pick(sets.primary, 'Solid', 'Default'), pick(sets.primary, 'Solid', 'Hover')], neutral: [pick(sets.neutral, 'Ghost', 'Default'), pick(sets.neutral, 'Ghost', 'Hover')] }
const radiusVar = await figma.variables.getVariableByIdAsync(V.primary[0].boundVariables.topLeftRadius.id)
const radiusCol = await figma.variables.getVariableCollectionByIdAsync(radiusVar.variableCollectionId)
const mode6 = radiusCol.modes.find(m => m.name.includes('6px'))
const varName = async p => p && p.boundVariables && p.boundVariables.color ? (await figma.variables.getVariableByIdAsync(p.boundVariables.color.id)).name : null
const labelKey = s => Object.keys(s.componentPropertyDefinitions).find(k => k.startsWith('𝐓 LabelSlot'))
const st = { swapped: 0, kept: 0, roots: 0 }, made = []
for (const rid of ROOTS) {
  const root = await figma.getNodeByIdAsync(rid); if (!root) continue
  root.setExplicitVariableModeForCollection(radiusCol, mode6.modeId); st.roots++
  const btns = root.findAll(n => n.type === 'FRAME' && Math.round(n.height) === 36 && n.cornerRadius === 9 && n.paddingLeft === 12 && n.layoutMode === 'HORIZONTAL' && n.children.length === 1 && n.children[0].type === 'TEXT')
  for (const b of btns) {
    const t = b.children[0]; if (t.fontSize !== 14 || t.fontName.style !== 'Medium') continue
    const fill = b.fills.length && b.fills[0].visible !== false ? await varName(b.fills[0]) : 'none', txt = await varName(t.fills[0])
    const kind = fill === '--ui-primary' && txt === '--ui-text-inverted' ? 'primary' : fill === 'none' && txt === '--ui-text' ? 'neutral' : null
    if (!kind) { st.kept++; continue }
    const [def, hov] = V[kind], inst = def.createInstance()
    const fs = new Set(); inst.findAll(n => n.type === 'TEXT').forEach(x => x.getStyledTextSegments(['fontName']).forEach(s => fs.add(JSON.stringify(s.fontName)))); for (const f of fs) await figma.loadFontAsync(JSON.parse(f))
    const defs = sets[kind].componentPropertyDefinitions, props = { [labelKey(sets[kind])]: t.characters }
    for (const k of Object.keys(defs)) if (/^👁️ (Icon|Avatar)(Leading|Trailing)#/.test(k)) props[k] = false // 아이콘·아바타 끔(원본은 글자만)
    inst.setProperties(props)
    const parent = b.parent, idx = parent.children.indexOf(b); parent.insertChild(idx, inst)
    inst.name = b.name === 'Link' ? 'Button · ' + t.characters : b.name
    const click = (b.reactions || []).filter(r => r.trigger && r.trigger.type === 'ON_CLICK')
    await inst.setReactionsAsync([...click, { trigger: { type: 'ON_HOVER' }, actions: [{ type: 'NODE', destinationId: hov.id, navigation: 'CHANGE_TO', transition: null }] }])
    b.remove(); st.swapped++; made.push(inst.id)
  }
}
return { ...st, made: made.slice(0, 10), mode: mode6.name }
