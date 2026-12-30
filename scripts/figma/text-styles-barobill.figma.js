// 자간 있는 글자 → 라이브러리 Barobill/* 텍스트 스타일 (use_figma). 값이 같은 것만(굵기·크기·행간 px·자간 ±0.05px) 연결.
// text-styles.figma.js(Nuxt UI, 자간 0) 다음 단계. 이미 스타일이 있거나 혼합 글자는 건너뜀.
const ROOTS = __ROOTS__
const S = [["Display/Mobile","f6ebcb22dfd68571850aaabf6965a2da19da564f","Bold",28,36,-2],["Display/Tablet","e4a784141da0d35f6c4ceabd852edd5536b60c80","Bold",32,40,-2],["Display/Desktop","b0ec4d463b69b5de36daf8abc08d723d7cb81c3e","Bold",48,60,-2],["H1/Mobile","772a145b00ad4e7e5cbda3443236876f64dbf22b","Bold",28,36,-1.5],["H1/Tablet","3545bfdb1314b60cec7b9dd7d89976defa968e80","Bold",30,40,-1.5],["H1/Desktop","ccf12a09cf0ca30b01a27309595ace7773bf604b","Bold",40,52,-1.5],["H2/Mobile","c79c848884955edc8b6135861ad3a3493bab3b06","Bold",28,36,-1.5],["H2/Desktop","be9ccd7e23bfb0d81dac26215b654dfa2e227a15","Bold",32,40,-1.5],["H3/Mobile","bbbf47266c9006245b7a5d42d6969bd4f3016679","Bold",18,26,-1],["H3/Desktop","62ca16c748c8227a1d756cc191da672a73619f6d","Bold",22,32,-1],["Title","a3837e5ce8ab569560d83555b8bdae246716cdb2","Bold",18,28,-1],["Lead/Mobile","8e0e9a84a1866bcf4e8b35694b729aaa4419467c","Medium",16,24,0],["Lead/Desktop","ea16f9a78cf401813febe0408b0842c353ac2f80","Medium",18,28,0],["Eyebrow","5703c42276edfa84e28bfa4f93e779958ec630b5","SemiBold",14,24,0]]
const page = figma.root.children.find(p => p.name === '시안 · 전체'); await figma.setCurrentPageAsync(page)
const lsPx = t => t.letterSpacing.unit === 'PERCENT' ? t.letterSpacing.value * t.fontSize / 100 : t.letterSpacing.value
const cache = {}; let linked = 0; const miss = {}
for (const rid of ROOTS) {
  const r = await figma.getNodeByIdAsync(rid)
  for (const t of r.findAll(n => n.type === 'TEXT')) {
    let ii = false; for (let a = t.parent; a; a = a.parent) if (a.type === 'INSTANCE') { ii = true; break } if (ii) continue
    if (t.textStyleId || t.fontSize === figma.mixed || t.fontName === figma.mixed || t.lineHeight === figma.mixed || t.letterSpacing === figma.mixed) continue
    if (!/Pretendard/.test(t.fontName.family)) continue
    const lh = t.lineHeight.unit === 'PIXELS' ? t.lineHeight.value : null, ls = lsPx(t)
    const s = S.find(([n, k, w, fs, l, pct]) => w === t.fontName.style && fs === t.fontSize && lh !== null && Math.abs(l - lh) < 0.01 && Math.abs(pct * fs / 100 - ls) < 0.05)
    if (!s) { const k = `${t.fontName.style} ${t.fontSize}/${lh ?? t.lineHeight.unit} ls${ls.toFixed(2)}`; miss[k] = (miss[k] || 0) + 1; continue }
    const st = cache[s[1]] || (cache[s[1]] = await figma.importStyleByKeyAsync(s[1]))
    await figma.loadFontAsync(t.fontName); await t.setTextStyleIdAsync(st.id); linked++
  }
}
return { linked, miss: Object.entries(miss).sort((a, b) => b[1] - a[1]).slice(0, 25) }
