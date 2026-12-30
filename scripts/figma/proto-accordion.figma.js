// 아코디언 프로토타입 (use_figma). ROOTS 화면에서 '질문 줄(트리거) + 답 영역' 목록을 찾아, 목록마다 열린 항목 1개를 바탕으로
// Bb/Accordion/<화면> 컴포넌트(State=Closed/Open, 클릭하면 서로 전환)를 만들고 각 항목을 인스턴스로 바꾼다. 글자는 항목별로 덮어씀.
// 열린 항목이 하나도 없는 목록은 답 영역 디자인이 없어 건너뜀. 답이 없던 닫힌 항목의 답 = '답변 문구 확정 전'(코드 faq.vue와 같음)
const ROOTS = __ROOTS__, PAGE = '시안 · 전체', PLACEHOLDER = '답변 문구 확정 전'
const page = figma.root.children.find(p => p.name === PAGE); await figma.setCurrentPageAsync(page)
const sec = page.children.find(n => n.type === 'SECTION' && n.name === '공통 · 프로토타입 컴포넌트')
const isChevron = n => n.type === 'FRAME' && /^Image/.test(n.name) && n.width >= 12 && n.width <= 24 && n.height <= 24
function trigOf(item) { const t = item.children[0]; if (!t || t.type !== 'FRAME' || t.layoutMode !== 'HORIZONTAL' || t.width < 300 || t.width > 1300 || t.height < 40 || t.height > 90) return null; const last = t.children[t.children.length - 1]; if (!last || !(isChevron(last) || (last.type === 'FRAME' && last.findOne(isChevron)))) return null; if (!t.findOne(n => n.type === 'TEXT')) return null; return t }
const texts = n => n.findAll(x => x.type === 'TEXT' && x.visible)
const qOf = t => texts(t).sort((a, b) => b.characters.length - a.characters.length)[0]
async function loadAll(n) { const fs = new Set(); n.findAll(x => x.type === 'TEXT').forEach(t => t.getStyledTextSegments(['fontName']).forEach(s => fs.add(JSON.stringify(s.fontName)))); for (const f of fs) await figma.loadFontAsync(JSON.parse(f)) }
const st = { lists: 0, items: 0, skippedNoOpen: 0 }, made = []
let slot = sec.children.length
for (const rid of ROOTS) {
  const root = await figma.getNodeByIdAsync(rid); await loadAll(root)
  const lists = new Map()
  for (const it of root.findAll(n => n.type === 'FRAME' && n.layoutMode === 'VERTICAL' && n.children.length >= 1 && n.children.length <= 2)) { if (!trigOf(it) || it.parent.type === 'INSTANCE' || it.findOne(n => n.type === 'INSTANCE' && n.name.startsWith('Bb/Accordion'))) continue; const p = it.parent; if (!lists.has(p)) lists.set(p, []); lists.get(p).push(it) }
  for (const [list, items] of lists) {
    if (items.length < 2) continue
    const base = items.find(i => i.children.length === 2 && i.children[1].visible); if (!base) { st.skippedNoOpen++; continue }
    if (!items.some(i => !(i.children.length === 2 && i.children[1].visible)) && !items.every(i => /\?/.test(qOf(i.children[0]).characters))) { st.skippedAllOpen = (st.skippedAllOpen || 0) + 1; continue } // 모두 펼친 목록: 질문(?) 목록이면 FAQ로 보고 열린 상태 그대로 변환, 아니면(링크 목록 등) 건너뜀
    const openC = base.clone(); sec.appendChild(openC); const open = figma.createComponentFromNode(openC); open.name = 'State=Open'
    const closedC = base.clone(); sec.appendChild(closedC); const closed = figma.createComponentFromNode(closedC); closed.name = 'State=Closed'
    closed.children[1].visible = false
    // 셰브런: 닫힘 = 아래(회전 0), 열림 = 위(180°). 회전은 중심 기준으로(relativeTransform) — 위치가 밀리지 않게
    const chev = v => v.findAll(n => isChevron(n) && !n.findOne(isChevron))
    for (const c of chev(closed)) if (Math.abs(c.rotation) > 90) c.relativeTransform = [[1, 0, c.relativeTransform[0][2] - c.width], [0, 1, c.relativeTransform[1][2] - c.height]]
    for (const c of chev(open)) if (Math.abs(c.rotation) < 90) c.relativeTransform = [[-1, 0, c.relativeTransform[0][2] + c.width], [0, -1, c.relativeTransform[1][2] + c.height]]
    // 질문 외 글자(분류 배지 등)는 글자 길이에 맞게 HUG
    for (const v of [closed, open]) { const tr0 = v.children[0], q0 = qOf(tr0); for (const t of texts(tr0).filter(t => t !== q0)) { t.textAutoResize = 'WIDTH_AND_HEIGHT'; for (let a = t.parent; a && a !== tr0; a = a.parent) if (a.layoutMode && a.layoutMode !== 'NONE') a.layoutSizingHorizontal = 'HUG' } }
    const set = figma.combineAsVariants([closed, open], sec); set.name = 'Bb/Accordion/' + root.name.split(' · ')[0]
    set.layoutMode = 'VERTICAL'; set.itemSpacing = 16; set.paddingTop = set.paddingBottom = set.paddingLeft = set.paddingRight = 16; set.primaryAxisSizingMode = 'AUTO'; set.counterAxisSizingMode = 'AUTO'
    set.x = 100 + (slot % 4) * 1500; set.y = 1500 + Math.floor(slot / 4) * 700; slot++
    set.description = '프로토타입 전용 아코디언(코드 UAccordion). 질문 줄을 누르면 열림/닫힘. 화면 ' + root.name
    const tr = { type: 'SMART_ANIMATE', easing: { type: 'EASE_OUT' }, duration: 0.2 }
    await closed.children[0].setReactionsAsync([{ trigger: { type: 'ON_CLICK' }, actions: [{ type: 'NODE', destinationId: open.id, navigation: 'CHANGE_TO', transition: tr }] }])
    await open.children[0].setReactionsAsync([{ trigger: { type: 'ON_CLICK' }, actions: [{ type: 'NODE', destinationId: closed.id, navigation: 'CHANGE_TO', transition: tr }] }])
    const baseQ = qOf(base.children[0]).name, baseOthers = texts(base.children[0]).filter(t => t !== qOf(base.children[0])).map(t => t.name)
    const baseA = texts(base.children[1]).map(t => t.name)
    for (const it of items) {
      const isOpen = it.children.length === 2 && it.children[1].visible
      const inst = (isOpen ? open : closed).createInstance()
      const idx = list.children.indexOf(it); list.insertChild(idx, inst)
      try { inst.layoutSizingHorizontal = it.layoutSizingHorizontal } catch (e) {}
      const q = qOf(it.children[0]), others = texts(it.children[0]).filter(t => t !== q), ans = it.children[1] ? texts(it.children[1]) : []
      const set1 = (name, chars) => { const n = inst.findOne(x => x.type === 'TEXT' && x.name === name); if (n && n.characters !== chars) n.characters = chars }
      set1(baseQ, q.characters)
      baseOthers.forEach((nm, i) => { if (others[i]) set1(nm, others[i].characters) })
      baseA.forEach((nm, i) => set1(nm, ans[i] ? ans[i].characters : (i === 0 ? PLACEHOLDER : '')))
      const reac = it.children[0].reactions; it.remove(); st.items++
    }
    st.lists++; made.push(set.id)
  }
}
return { ...st, made }
