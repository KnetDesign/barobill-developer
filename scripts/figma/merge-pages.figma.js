// 00~05 페이지 화면을 '시안 · 전체' 한 페이지의 섹션으로 옮긴다 (Figma 프로토타입은 같은 페이지 안에서만 이동되므로).
// 페이지 하나씩 실행(SRC). 섹션 이름 = 원래 페이지 이름, 섹션 안 상대 위치 유지, 섹션은 위에서 아래로 쌓음. 빈 원래 페이지는 남겨 두고 마지막에 정리
const SRC = __SRC__, TARGET = '시안 · 전체', PAD = 200, GAP = 400
let target = figma.root.children.find(p => p.name === TARGET)
if (!target) { target = figma.createPage(); target.name = TARGET; const anchor = figma.root.children.findIndex(p => p.name.startsWith('————') && p.name.includes('PAGES')); figma.root.insertChild(anchor + 1, target) }
await target.loadAsync()
const src = await figma.getNodeByIdAsync(SRC); await src.loadAsync()
const nodes = [...src.children]
if (!nodes.length) return { skipped: src.name }
const x0 = Math.min(...nodes.map(n => n.x)), y0 = Math.min(...nodes.map(n => n.y))
const w = Math.max(...nodes.map(n => n.x + n.width)) - x0, h = Math.max(...nodes.map(n => n.y + n.height)) - y0
const prev = target.children.filter(n => n.type === 'SECTION')
const top = prev.length ? Math.max(...prev.map(s => s.y + s.height)) + GAP : 0
const sec = figma.createSection(); sec.name = src.name; target.appendChild(sec)
sec.x = 0; sec.y = top; sec.resizeWithoutConstraints(w + PAD * 2, h + PAD * 2)
for (const n of nodes) { const nx = n.x - x0 + PAD, ny = n.y - y0 + PAD; sec.appendChild(n); n.x = nx; n.y = ny }
return { page: target.id, section: sec.id, name: sec.name, moved: nodes.length, left: src.children.length }
