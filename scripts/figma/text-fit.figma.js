// 시안 텍스트 재배치 보정 (재디자인 없음)
// 1) 설치되지 않은 스타일 이름 교정: Pretendard "Semi Bold"→"SemiBold", "Extra Bold"→"ExtraBold" (같은 글꼴, 이름만 다름)
// 2) 한 줄 의도 텍스트(한 줄 폭이 상자보다 3px 이내로 넘침): 부모가 HUG거나 왼쪽 정렬이면 텍스트를 HUG로, 고정 폭이면 그만큼만 넓힘
// 3) 여러 줄 텍스트: 한글 단어 단위 줄바꿈(keep-all) — 단어 경계에 줄 구분자(U+2028)를 넣어 음절 중간 끊김 방지
const PAGE_ID = '__PAGE__', ROOT_ID = '__ROOT__', TOL = 3
const page = await figma.getNodeByIdAsync(PAGE_ID); await figma.setCurrentPageAsync(page)
const root = await figma.getNodeByIdAsync(ROOT_ID)
const LS = String.fromCharCode(0x2028), reLS = new RegExp(LS, 'g')
const FIX = { 'Semi Bold': 'SemiBold', 'Extra Bold': 'ExtraBold' }
const texts = root.findAll(n => n.type === 'TEXT' && n.visible)
const st = { renamed: 0, rewrapped: 0, widened: 0, hugged: 0, errors: [] }
for (const s of ['Regular', 'Medium', 'SemiBold', 'Bold', 'ExtraBold']) await figma.loadFontAsync({ family: 'Pretendard', style: s })
for (const t of texts) {
  try {
    const segs = t.getStyledTextSegments(['fontName'])
    for (const s of segs) {
      if (s.fontName.family === 'Pretendard' && FIX[s.fontName.style]) { t.setRangeFontName(s.start, s.end, { family: 'Pretendard', style: FIX[s.fontName.style] }); st.renamed++ }
      else await figma.loadFontAsync(s.fontName)
    }
  } catch (e) { st.errors.push(t.id + ' font ' + e.message.slice(0, 50)) }
}
for (const t of texts) {
  try {
    if (t.textAutoResize === 'WIDTH_AND_HEIGHT' || t.getStyledTextSegments(['fontName', 'fontSize', 'letterSpacing']).length !== 1) continue
    const orig = t.characters, base = orig.replace(reLS, ' ')
    const probe = t.clone(); probe.textAutoResize = 'WIDTH_AND_HEIGHT'
    const measure = s => { probe.characters = s || ' '; return probe.width }
    const full = base.includes('\n') ? Infinity : measure(base)
    if (full <= t.width + TOL) {
      probe.remove()
      if (orig !== base) t.characters = base
      if (full > t.width - 0.5) {
        // 같은 폭으로 감싸고 있는 오토레이아웃 부모들까지 함께 HUG(0~3px만 늘어남)
        const w0 = t.width; const chain = []; let n = t.parent
        while (n && n !== root && n.type === 'FRAME' && n.layoutMode && n.layoutMode !== 'NONE' && Math.abs(n.width - w0) < 0.6) { chain.push(n); n = n.parent }
        const p = t.parent
        if (chain.length || (p && (p.layoutSizingHorizontal === 'HUG' || (t.textAlignHorizontal === 'LEFT' && p.counterAxisAlignItems === 'MIN')))) { t.textAutoResize = 'WIDTH_AND_HEIGHT'; for (const c of chain) c.layoutSizingHorizontal = 'HUG'; st.hugged++ }
        else if (t.layoutSizingHorizontal !== 'FILL') { t.resize(Math.ceil(full) + 1, t.height); t.textAutoResize = 'HEIGHT'; st.widened++ }
      }
      continue
    }
    const W = t.width - 0.5
    const paras = base.split('\n').map(p => {
      const words = p.split(' '); const lines = []; let cur = ''
      for (const w of words) { const nx = cur ? cur + ' ' + w : w; if (!cur || measure(nx) <= W) cur = nx; else { lines.push(cur); cur = w } }
      lines.push(cur); return lines.join(LS)
    })
    probe.remove()
    const res = paras.join('\n')
    if (res !== orig) { t.characters = res; st.rewrapped++ }
  } catch (e) { st.errors.push(t.id + ' ' + e.message.slice(0, 60)) }
}
return { ...st, errors: st.errors.slice(0, 8), errCount: st.errors.length }
