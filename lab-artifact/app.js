/**
 * barobill design — claude.ai 링크판 (프레임워크 없음)
 * Nuxt판(/lab)과 같은 레지스트리·조각 CSS·저장 키(bbl-lab-v1)를 쓴다.
 * 화면: #explore(기본, 사이드바 + 캔버스 + 인스펙터) · #workspace · #board
 */
import { LAB_COMPONENTS, LAB_TONES, labComponent, labDefaults, labToneGrain } from '../app/utils/lab-registry'
import { esc, fitThumbs, renderLook, thumb } from './render'
import { createExplorer } from './explore'
import { createTracker } from './tracker'

/* ---------------- 상태 ---------------- */
const KEY = 'bbl-lab-v1'
const S = (() => {
  const empty = { version: 1, assignments: {}, presets: [], products: {} }
  try { return { ...empty, ...JSON.parse(localStorage.getItem(KEY) || '{}') } } catch { return empty }
})()
let saveT
function save() {
  clearTimeout(saveT)
  saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch { /* 저장 불가 환경 */ } }, 150)
}
const clone = o => JSON.parse(JSON.stringify(o))
function newLook(id, over = {}) {
  const d = labComponent(id)
  return { component: id, variant: d?.variants[0]?.id ?? '', tone: d?.defaultTone ?? 'blue', grain: null, radius: 8, values: { ...labDefaults(id) }, ...over }
}
const lookOf = a => ({ component: a.component, variant: a.variant, tone: a.tone, grain: a.grain, radius: a.radius, values: clone(a.values || {}) })
const $ = (s, r = document) => r.querySelector(s)

function toast(msg) {
  const t = $('#toast')
  t.textContent = msg
  t.hidden = false
  clearTimeout(t.__t)
  t.__t = setTimeout(() => (t.hidden = true), 2400)
}

/* ---------------- 편집기 ---------------- */
function editorHTML(look) {
  const d = labComponent(look.component)
  if (!d) return ''
  const grain = look.grain ?? labToneGrain(look.tone)
  const fields = d.fields.map((f) => {
    const val = look.values[f.key] ?? f.default
    if (f.type === 'toggle') return `<label class="ed-toggle"><input type="checkbox" data-f="${f.key}" data-t="toggle" ${val ? 'checked' : ''}> ${esc(f.label)}</label>`
    let input
    if (f.type === 'textarea') input = `<textarea class="vtextarea" data-f="${f.key}">${esc(val)}</textarea>`
    else if (f.type === 'select') input = `<select class="vselect" data-f="${f.key}">${f.options.map(o => `<option value="${esc(o.value)}" ${o.value === val ? 'selected' : ''}>${esc(o.label)}</option>`).join('')}</select>`
    else input = `<input class="vinput" ${f.type === 'number' ? `type="number" step="0.1" data-t="number"` : 'type="text"'} data-f="${f.key}" value="${esc(val)}">`
    return `<div><label class="vlabel">${esc(f.label)}</label>${input}${f.hint ? `<p class="vhint">${esc(f.hint)}</p>` : ''}</div>`
  }).join('')
  return `<div class="ed-fields">
    <div><span class="vlabel">Variant</span><div class="ed-flex">${d.variants.map(v => `<button type="button" class="vchip ${look.variant === v.id ? 'on' : ''}" data-variant="${v.id}">${esc(v.label)}</button>`).join('')}</div></div>
    <div><span class="vlabel">Tone</span><div class="ed-swatches">${LAB_TONES.map(t => `<button type="button" class="ed-sw ${look.tone === t.id ? 'on' : ''}" data-tone="${t.id}" style="background:${t.swatch}" title="${t.label}" aria-label="톤 ${t.label}"></button>`).join('')}</div>
      <div class="ed-flex" style="margin-top:10px;align-items:center;gap:16px"><label class="ed-toggle"><input type="checkbox" data-grain ${grain ? 'checked' : ''}> 그레인</label>
      <label class="ed-toggle" style="flex:1">라운드 <span data-rv>${look.radius}</span><input class="ed-range" type="range" min="0" max="24" step="2" value="${look.radius}" data-radius></label></div></div>
    <hr class="vrule" style="margin:4px 0">${fields}</div>`
}
/** 편집기를 붙인다. 글자 입력은 다시 그리지 않고(포커스 유지) 칩·톤 클릭만 다시 그린다. */
function mountEditor(box, getLook, onChange) {
  const draw = () => { box.innerHTML = editorHTML(getLook()) }
  draw()
  box.oninput = (e) => {
    const t = e.target, look = getLook()
    if (t.dataset.f) {
      const v = t.dataset.t === 'toggle' ? t.checked : t.dataset.t === 'number' ? Number(t.value) : t.value
      look.values = { ...look.values, [t.dataset.f]: v }
    } else if ('radius' in t.dataset) { look.radius = Number(t.value); box.querySelector('[data-rv]').textContent = t.value }
    else if ('grain' in t.dataset) look.grain = t.checked
    onChange()
  }
  box.onchange = box.oninput
  box.onclick = (e) => {
    const b = e.target.closest('button')
    if (!b) return
    const look = getLook()
    if (b.dataset.variant) look.variant = b.dataset.variant
    else if (b.dataset.tone) { look.tone = b.dataset.tone; look.grain = null }
    else return
    draw()
    onChange()
  }
  return draw
}

/* ---------------- 와이어프레임 연결 ---------------- */
const CANDIDATES = '.mc, .ph, .card, .rs-pr, .rs-bm, .step, .rimg, .slot, .band'
const IFRAME_CSS = `
html.bbl-pick .sec > .body, html.bbl-pick .sec > .body * { cursor: crosshair !important; }
.bbl-hover { outline: 2px dashed #3b72ff !important; outline-offset: -2px !important; }
.bbl-sel { outline: 3px solid #ff5a36 !important; outline-offset: 1px !important; }
.bbl-rel { position: relative !important; } .bbl-ib { display: inline-block !important; }
html:not(.bbl-wire) .bbl-host { color: transparent !important; background: none !important; border-color: transparent !important; box-shadow: none !important; }
html:not(.bbl-wire) .bbl-host > :not(.bbl-mount) { visibility: hidden !important; }
html:not(.bbl-wire) .bbl-host::before, html:not(.bbl-wire) .bbl-host::after { visibility: hidden !important; }
html.bbl-wire .bbl-mount { display: none !important; }
html.bbl-split .topbar { display: none !important; }
.bbl-mount { position: absolute; inset: 0; z-index: 3; display: block; }`

const CSS_URL = new URL('design-components.css', location.href).href
const W = { wfReady: false, wfInfo: null, doc: null, pick: false, view: 'design', selected: null, hover: null, mounts: new Map(), pages: [], current: '', natW: 1828, ann: true, annAuto: true, missing: new Set(), stale: new Set() }
function scrollWf(el, center) {
  const win = el?.ownerDocument?.defaultView
  if (!win) return
  const r = el.getBoundingClientRect()
  win.scrollTo({ top: r.top + win.scrollY - (center ? (win.innerHeight - r.height) / 2 : 24), behavior: center ? 'smooth' : 'auto' })
}
const kids = n => Array.from(n.children).filter(c => !c.classList.contains('bbl-mount'))
function pathOf(el) {
  const page = el.closest('.page')
  if (!page?.id) return null
  const idx = []
  let n = el
  while (n && n !== page) { const p = n.parentElement; if (!p) return null; idx.unshift(kids(p).indexOf(n)); n = p }
  return `${page.id}:${idx.join('.')}`
}
function resolve(key) {
  if (!W.doc) return null
  const [pid, path = ''] = key.split(':')
  let n = W.doc.getElementById(pid)
  for (const i of path.split('.').filter(Boolean).map(Number)) { if (!n) return null; n = kids(n)[i] }
  return n || null
}
function fingerprintOf(el) {
  const cls = Array.from(el.classList).filter(c => !c.startsWith('bbl-')).sort().join('.')
  const txt = Array.from(el.childNodes).filter(n => !(n.nodeType === 1 && n.classList.contains('bbl-mount'))).map(n => n.textContent || '').join(' ').replace(/\s+/g, ' ').trim().slice(0, 24)
  return `${el.tagName.toLowerCase()}.${cls}|${txt}`
}
const clean = s => (s || '').replace(/\s+/g, ' ').trim()
/* 작업 현황의 섹션 id와 같은 규칙: .sec에 id가 있으면 그것, 없으면 페이지 안 순번 */
function secKeyOf(sec, page) {
  if (!sec || !page) return null
  return sec.id || `${page.id}-s${Array.from(page.querySelectorAll(':scope .sec')).indexOf(sec) + 1}`
}
function secEl(key) {
  if (!W.doc || !key) return null
  const byId = W.doc.getElementById(key)
  if (byId?.classList.contains('sec')) return byId
  const m = key.match(/^(.*)-s(\d+)$/)
  return m ? W.doc.getElementById(m[1])?.querySelectorAll(':scope .sec')[+m[2] - 1] || null : null
}
function describe(el) {
  const key = pathOf(el)
  if (!key) return null
  const page = el.closest('.page'), r = el.getBoundingClientRect()
  const cls = Array.from(el.classList).filter(c => !c.startsWith('bbl-'))
  const dim = el.getAttribute('data-dim'), text = clean(el.textContent).slice(0, 28)
  return {
    key, pageId: page.id,
    pageTitle: clean(page.querySelector('.page-title h2')?.textContent) || page.id,
    section: clean(el.closest('.sec')?.querySelector('.sec-name')?.textContent),
    secKey: secKeyOf(el.closest('.sec'), page),
    label: `${cls.length ? '.' + cls.join('.') : el.tagName.toLowerCase()}${dim ? ` · ${dim}` : text ? ` · “${text}”` : ''}`,
    fingerprint: fingerprintOf(el), size: `${Math.round(r.width)}×${Math.round(r.height)}`
  }
}
function preferOuter(c) {
  let cur = c
  for (let i = 0; i < 3; i++) {
    const up = cur.parentElement?.closest(CANDIDATES)
    if (!up || !up.closest('.sec > .body') || up.matches('.rs-bm, .band')) break
    const a = cur.getBoundingClientRect(), b = up.getBoundingClientRect()
    if (b.width * b.height > a.width * a.height * 1.6) break
    cur = up
  }
  return cur
}
function findTarget(t, deepest) {
  if (!t || t.nodeType !== 1 || !t.closest('.sec > .body')) return null
  const m = t.closest('.bbl-mount')
  if (m?.parentElement) return m.parentElement
  const c = t.closest(CANDIDATES)
  if (c && c.closest('.sec > .body')) { const r = c.getBoundingClientRect(); if (r.width >= 48 && r.height >= 32) return deepest ? c : preferOuter(c) }
  let el = t
  while (el && !el.classList.contains('body')) { const r = el.getBoundingClientRect(); if (r.width >= 64 && r.height >= 40) return el; el = el.parentElement }
  return null
}
function setHover(el) { if (W.hover === el) return; W.hover?.classList.remove('bbl-hover'); W.hover = el; el?.classList.add('bbl-hover') }
function selectEl(el, scroll) {
  W.doc?.querySelectorAll('.bbl-sel').forEach(n => n.classList.remove('bbl-sel'))
  W.selected = el ? describe(el) : null
  if (el) { el.classList.add('bbl-sel'); if (scroll) scrollWf(el, true) }
  drawInspector()
}
function mountSlot(key) {
  const a = S.assignments[key]
  if (!W.doc || W.mounts.has(key) || !a) return
  const host = resolve(key)
  if (!host) { W.missing.add(key); return }
  if (fingerprintOf(host) !== a.fingerprint) W.stale.add(key)
  const cs = W.doc.defaultView.getComputedStyle(host)
  host.classList.add('bbl-host')
  if (cs.position === 'static') host.classList.add('bbl-rel')
  if (cs.display === 'inline') host.classList.add('bbl-ib')
  const el = W.doc.createElement('div')
  el.className = 'bbl-mount'
  host.appendChild(el)
  const root = el.attachShadow({ mode: 'open' })
  root.innerHTML = `<link rel="stylesheet" href="${CSS_URL}"><div class="box" style="position:absolute;inset:0"></div>`
  W.mounts.set(key, { host, el, box: root.querySelector('.box') })
  paintSlot(key)
}
function paintSlot(key) {
  const m = W.mounts.get(key), a = S.assignments[key]
  if (m && a) m.box.innerHTML = renderLook(a)
}
function unmountSlot(key) {
  const m = W.mounts.get(key)
  if (!m) return
  m.el.remove()
  m.host.classList.remove('bbl-host', 'bbl-rel', 'bbl-ib')
  W.mounts.delete(key)
}
function syncSlots() {
  if (!W.doc) return
  for (const k of [...W.mounts.keys()]) if (!S.assignments[k]) unmountSlot(k)
  for (const k of [...W.missing]) if (!S.assignments[k]) W.missing.delete(k)
  for (const k of [...W.stale]) if (!S.assignments[k]) W.stale.delete(k)
  for (const k of Object.keys(S.assignments)) mountSlot(k)
  drawBar()
  drawPages()
}
function setPick(v) {
  W.pick = v
  W.doc?.documentElement.classList.toggle('bbl-pick', v)
  if (!v) setHover(null)
  $('#pickhint').hidden = !v
  drawBar()
}
/* 원본 너비: .wrap은 고정 폭(화면 폭·주석 여부에 따라 바뀜)이라 iframe 폭과 무관하게 잴 수 있다 */
function natWidth(doc) {
  const w = doc.querySelector('.wrap')
  return w ? Math.ceil(w.getBoundingClientRect().width) : Math.max(doc.documentElement.scrollWidth, 1828)
}
/* 설계 주석(오른쪽 320px 칼럼): 원본의 #hideAnn 스위치를 그대로 쓴다 */
function applyAnn(doc) {
  const cb = doc?.getElementById('hideAnn')
  if (cb && cb.checked === W.ann) { cb.checked = !W.ann; cb.dispatchEvent(new Event('change', { bubbles: true })) }
}
function setAnn(v) {
  W.ann = v; W.annAuto = false
  applyAnn(W.doc); applyAnn($('#wf2').contentDocument)
  if (W.doc) W.natW = natWidth(W.doc)
  layoutFrame(); drawBar()
}
function setView(v) {
  if (v !== 'split' && W.view === 'split' && W.annAuto && !W.ann) { W.ann = true; applyAnn(W.doc); if (W.doc) W.natW = natWidth(W.doc) }
  if (v === 'split' && W.annAuto && W.ann) { W.ann = false; applyAnn(W.doc); applyAnn($('#wf2').contentDocument); if (W.doc) W.natW = natWidth(W.doc) }
  W.view = v
  W.doc?.documentElement.classList.toggle('bbl-wire', v === 'wire')
  W.doc?.documentElement.classList.toggle('bbl-split', v === 'split')
  $('#stage').classList.toggle('split', v === 'split')
  if (v === 'split') loadTwin()
  drawInspector()
  layoutFrame(); drawBar()
}
/* 나란히 보기: 왼쪽에 와이어 원본 사본, 오른쪽에 디자인 적용본. 스크롤은 서로 따라간다 */
let syncing = false
function loadTwin() {
  const f = $('#wf2')
  if (!W.html || f.dataset.src === W.htmlKey) return syncTwin(W.doc?.defaultView, f.contentWindow)
  f.dataset.src = W.htmlKey
  f.onload = () => {
    const d = f.contentDocument
    if (!d) return
    const st = d.createElement('style'); st.textContent = IFRAME_CSS; d.head.appendChild(st)
    d.documentElement.classList.add('bbl-wire', 'bbl-split')
    applyAnn(d)
    d.defaultView.addEventListener('scroll', () => syncTwin(d.defaultView, W.doc?.defaultView), { passive: true })
    syncTwin(W.doc?.defaultView, d.defaultView)
  }
  f.srcdoc = W.html
}
/* 원본에서 누른 전환(안 A/B, 탭, 아코디언, 컨셉…)을 비교용 사본에도 똑같이 누른다 */
function domPath(el) {
  const idx = []
  for (let n = el; n && n.parentElement; n = n.parentElement) idx.unshift(kids(n.parentElement).indexOf(n))
  return idx
}
function mirrorClick(e) {
  if (W.view !== 'split' || W.pick || e.altKey || !e.isTrusted) return
  const twin = $('#wf2').contentDocument
  const t = e.target.closest?.('button, summary, a, input[type=checkbox], input[type=radio], [role=tab], .js-acc .hd, [onclick]')
  if (!twin || !t || t.closest('.bbl-mount')) return
  let n = twin.documentElement
  for (const i of domPath(t)) { n = n && kids(n)[i]; if (!n) return }
  if (n && n.tagName === t.tagName) n.click()
}
function syncTwin(from, to) {
  if (W.view !== 'split' || !from || !to || syncing) return
  syncing = true
  to.scrollTo(from.scrollX, from.scrollY)
  requestAnimationFrame(() => { syncing = false })
}

let zoom = 'fit'
function layoutFrame() {
  const stage = $('#stage'), f = $('#wf'), f2 = $('#wf2')
  const split = W.view === 'split'
  const CAP = split ? 36 : 0
  const sw = split ? (stage.clientWidth - 8) / 2 : stage.clientWidth, sh = stage.clientHeight - CAP
  const s = (zoom === 'fit' || split) && sw ? Math.min(1, sw / W.natW) : 1
  for (const el of split ? [f, f2] : [f]) {
    el.style.width = `${W.natW}px`
    el.style.height = `${Math.max(400, sh / s)}px`
    el.style.transform = `scale(${s})`
    el.style.top = `${CAP}px`
  }
  $('.ws-cap--r').style.left = `${sw + 8 + 12}px`
  f.style.left = split ? `${sw + 8}px` : '0'
  stage.classList.toggle('zoom100', zoom === '100' && !split)
}

function onFrameLoad() {
  if (!W.wfReady) return
  const doc = $('#wf').contentDocument
  if (!doc) { $('#loading').textContent = '와이어프레임에 접근할 수 없습니다'; return }
  W.doc = doc
  const st = doc.createElement('style')
  st.textContent = IFRAME_CSS
  doc.head.appendChild(st)
  for (const href of ['https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css', CSS_URL]) {
    const l = doc.createElement('link'); l.rel = 'stylesheet'; l.href = href; doc.head.appendChild(l)
  }
  doc.addEventListener('mouseover', e => { if (W.pick) setHover(findTarget(e.target, e.shiftKey)) }, true)
  doc.addEventListener('click', (e) => {
    if (!W.pick && !e.altKey) return
    const t = findTarget(e.target, e.shiftKey)
    if (!t) return
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation()
    selectEl(t)
  }, true)
  doc.addEventListener('keydown', keys)
  doc.defaultView.addEventListener('scroll', () => { trackScroll(); syncTwin(doc.defaultView, $('#wf2').contentWindow) }, { passive: true })
  new doc.defaultView.ResizeObserver(() => { const n = natWidth(doc); if (n !== W.natW) { W.natW = n; layoutFrame() } }).observe(doc.querySelector('.wrap') || doc.documentElement)
  W.pages = Array.from(doc.querySelectorAll('.page')).filter(p => p.id).map(p => ({ id: p.id, title: clean(p.querySelector('.page-title h2')?.textContent) || p.id }))
  W.mounts.clear(); W.missing.clear(); W.stale.clear()
  doc.documentElement.classList.toggle('bbl-wire', W.view === 'wire')
  doc.documentElement.classList.toggle('bbl-split', W.view === 'split')
  doc.addEventListener('click', mirrorClick)
  applyAnn(doc)
  W.natW = natWidth(doc)
  layoutFrame()
  syncSlots()
  trackScroll()
  $('#loading').hidden = true
  if (W.view === 'split') loadTwin()
  goSec()
}
/* 작업 현황에서 넘어온 섹션: 나란히 보기로 열고 그 섹션으로 */
function goSec() {
  const el = secEl(W.goSec)
  if (!el) return
  W.goSec = null
  if (W.goPick) { if (W.view !== 'design') setView('design'); setPick(true) } else if (W.view !== 'split') setView('split')
  setTimeout(() => scrollWf(el), 60)
}
function trackScroll() {
  if (!W.doc) return
  let cur = W.pages[0]?.id ?? ''
  for (const p of W.pages) { const el = W.doc.getElementById(p.id); if (el && el.getBoundingClientRect().top < 160) cur = p.id }
  if (cur !== W.current) { W.current = cur; drawPages(); if (!W.selected) drawInspector() }
}
function keys(e) {
  if (e.target.closest?.('input, textarea, select')) return
  if (e.key === 'Escape') { setPick(false) }
  if (e.key === 's' || e.key === 'S') setPick(!W.pick)
}

/* ---------------- 워크스페이스 그리기 ---------------- */
function counts() {
  const m = {}
  for (const a of Object.values(S.assignments)) m[a.pageId] = (m[a.pageId] || 0) + 1
  return m
}
function drawBar() {
  $('#m-browse').classList.toggle('on', !W.pick); $('#m-pick').classList.toggle('on', W.pick)
  $('#v-design').classList.toggle('on', W.view === 'design'); $('#v-wire').classList.toggle('on', W.view === 'wire'); $('#v-split').classList.toggle('on', W.view === 'split')
  $('#z-fit').parentElement.hidden = W.view === 'split'
  $('#ann').classList.toggle('on', W.ann)
  $('#z-fit').classList.toggle('on', zoom === 'fit'); $('#z-100').classList.toggle('on', zoom === '100')
  const miss = W.missing.size, stale = W.stale.size
  $('#warn').innerHTML = `${miss ? `<span class="vtag vtag--hot" title="화면설계서가 바뀌어 위치를 찾지 못한 배치">위치 없음 ${miss}</span>` : ''}${stale ? `<span class="vtag vtag--hot" title="같은 위치지만 원본 내용이 달라진 배치">확인 필요 ${stale}</span>` : ''}`
  $('#stat').textContent = `배치 ${Object.keys(S.assignments).length} · 조합 ${S.presets.length} · 조각 ${LAB_COMPONENTS.length}`
}
function drawPages() {
  const c = counts()
  $('#pages').innerHTML = `<h4>Pages · ${W.pages.length}</h4>` + W.pages.map(p => `<button type="button" class="ws-page ${W.current === p.id ? 'on' : ''}" data-page="${p.id}"><span>${esc(p.title)}</span>${c[p.id] ? `<span class="n">${c[p.id]}</span>` : ''}</button>`).join('')
}
let pickerTab = 'components'
function drawInspector() {
  const box = $('#insp')
  $('.ws-body').classList.toggle('wide', W.view === 'split' && !W.selected); $('.ws-body').classList.toggle('split-edit', W.view === 'split' && !!W.selected)
  const s = W.selected
  if (!s) {
    const list = Object.values(S.assignments).filter(a => a.pageId === W.current)
    box.innerHTML = `<div class="insp-sec ws-empty"><span class="vlabel" style="margin:0">How to</span><h3>와이어프레임에 디자인 입히기</h3>
      <ol class="ws-steps"><li>왼쪽 페이지 목록이나 와이어프레임 상단 메뉴로 화면을 찾습니다. 탐색 모드에서는 원본의 컨셉 A/B · 화면 폭 · 안 전환 · 메가메뉴가 그대로 동작합니다.</li>
      <li><span><span class="kbd">S</span> 또는 ‘슬롯 선택’을 켜고 이미지·카드 자리를 누릅니다. 탐색 중에도 <span class="kbd">Alt</span>+클릭으로 바로 고를 수 있고, <span class="kbd">Shift</span>+클릭은 가장 안쪽 요소를, ‘상위 ↑’는 바깥 요소를 고릅니다.</span></li>
      <li>오른쪽에서 조각을 고르고 변형·톤·문구를 다듬습니다. 바뀐 내용은 와이어프레임에 바로 반영됩니다.</li>
      <li>‘와이어 원본’으로 원안과 비교하고, Board에서 전체 배치를 검토·공유합니다.</li></ol></div>
      <div class="insp-sec"><span class="vlabel">이 페이지의 배치</span>${list.length ? '' : '<p>아직 없습니다.</p><button type="button" class="vbtn vbtn--accent vbtn--sm" data-act="sample" style="margin-top:10px">기본 시안 넣기 (메인 02 카드 3개)</button>'}
      <div class="ws-list">${list.map(a => `<button type="button" class="ws-li" data-goslot="${esc(a.key)}"><span class="sw">${thumb(a)}</span><span>${esc(labComponent(a.component)?.nameKo)}<br><small style="color:var(--vdl-500)">${esc(a.section)}</small></span></button>`).join('')}</div></div>`
    fitThumbs(box)
    return
  }
  const a = S.assignments[s.key]
  const d = a && labComponent(a.component)
  const tiles = pickerTab === 'components'
    ? `<div class="insp-tiles">${LAB_COMPONENTS.map(c => `<button type="button" class="insp-tile ${a?.component === c.id ? 'on' : ''}" data-place="${c.id}"><div class="t">${thumb(newLook(c.id))}</div><span>${esc(c.nameKo)}</span></button>`).join('')}</div>`
    : `${S.presets.length ? '' : '<p>아직 저장한 조합이 없습니다. 조각을 다듬고 ‘조합 저장’을 누르세요.</p>'}<div class="insp-tiles">${S.presets.map(pr => `<button type="button" class="insp-tile" data-preset="${pr.id}"><div class="t">${thumb(pr)}</div><span>${esc(pr.name)}</span></button>`).join('')}</div>`
  box.innerHTML = `<div class="insp-sec"><div class="ed-flex" style="justify-content:space-between;align-items:center"><span class="vlabel" style="margin:0">Selected slot</span>
      <span class="ed-flex"><button type="button" class="vbtn vbtn--sm" data-act="parent" title="한 단계 바깥 요소 선택">상위 ↑</button><button type="button" class="vbtn vbtn--sm vbtn--ghost" data-act="deselect" aria-label="선택 해제">✕</button></span></div>
      <h3 style="margin-top:10px">${esc(s.pageTitle)}</h3><p>${esc(s.section || '섹션 이름 없음')}</p><p class="insp-crumb" style="margin-top:8px">${esc(s.label)}</p><p class="insp-crumb">${esc(s.size)} · ${esc(s.key)}</p></div>
    ${a ? `<div class="insp-sec"><div class="ed-flex" style="justify-content:space-between;align-items:center;margin-bottom:12px"><h3>${esc(d?.nameKo)} <small style="color:var(--vdl-400);font-weight:500">${esc(d?.name)}</small></h3><a href="#explore/components/${a.component}" class="vtag">사전 ↗</a></div>
      <div id="insp-ed"></div>
      <div class="ed-flex" style="margin-top:16px"><input class="vinput" id="pr-name" placeholder="조합 이름" style="flex:1;min-width:120px"><button type="button" class="vbtn vbtn--sm" data-act="save-preset">조합 저장</button><button type="button" class="vbtn vbtn--sm" data-act="unassign">배치 해제</button></div></div>` : ''}
    <div class="insp-sec"><div class="ed-flex" style="justify-content:space-between;align-items:center;margin-bottom:12px"><span class="vlabel" style="margin:0">${a ? '조각 바꾸기' : '이 자리에 넣을 조각'}</span>
      <div class="vseg"><button type="button" class="${pickerTab === 'components' ? 'on' : ''}" data-tab="components">조각</button><button type="button" class="${pickerTab === 'presets' ? 'on' : ''}" data-tab="presets">조합 ${S.presets.length}</button></div></div>${tiles}</div>`
  if (a) mountEditor($('#insp-ed'), () => S.assignments[s.key], () => { S.assignments[s.key].updatedAt = Date.now(); paintSlot(s.key); save() })
  fitThumbs(box)
}
function place(look) {
  const s = W.selected
  if (!s) return
  const { key, pageId, pageTitle, section, label, fingerprint, size } = s
  S.assignments[key] = { key, pageId, pageTitle, section, label, fingerprint, size, ...clone(look), updatedAt: Date.now() }
  W.stale.delete(key)
  unmountSlot(key)
  syncSlots()
  save()
  drawInspector()
}

/* ---------------- 기본 시안: 메인 02 카드 3개에 지표 링 · 연동 스택 · 비용 막대 ---------------- */
function placeSample() {
  if (!W.doc) { toast('와이어프레임을 불러온 뒤 다시 눌러 주세요'); return }
  const set = W.doc.querySelector('#m02-pillars')
  const v = set?.querySelector('.variant.on') || set?.querySelector('.variant')
  const cards = v ? [...v.querySelectorAll('.rs-bm')].slice(0, 3) : []
  const looks = ['stat-ring', 'integration-stack', 'cost-bars']
  let n = 0
  cards.forEach((bm, i) => {
    const el = [...bm.children].find(c => !c.matches('.lab, .desc, .brow')) || bm
    const d = describe(el)
    if (!d || S.assignments[d.key]) return
    S.assignments[d.key] = { ...d, ...newLook(looks[i]), updatedAt: Date.now() }
    n++
  })
  if (!cards.length) { toast('메인 02 카드 자리를 찾지 못했습니다'); return }
  save(); if (W.view === 'wire') setView('design'); syncSlots(); drawInspector()
  const m02 = W.doc.getElementById('m02')
  scrollWf(m02)
  toast(n ? `기본 시안 ${n}개를 넣었습니다` : '이미 넣어 둔 자리입니다')
}

/* ---------------- 조합 ---------------- */
function savePreset(name, look) {
  S.presets.unshift({ id: `pr_${Date.now().toString(36)}`, name: name || `${labComponent(look.component)?.nameKo} · ${look.tone}`, createdAt: Date.now(), ...clone(look) })
  save()
  drawBar()
}

/* ---------------- 보드 ---------------- */
function drawBoard() {
  const list = Object.values(S.assignments).sort((a, b) => a.key.localeCompare(b.key, undefined, { numeric: true }))
  const groups = new Map()
  for (const a of list) { if (!groups.has(a.pageId)) groups.set(a.pageId, { title: a.pageTitle, items: [] }); groups.get(a.pageId).items.push(a) }
  $('#bd-empty').hidden = !!list.length
  $('#bd-groups').innerHTML = [...groups.values()].map(g => `<div class="bd-page"><h3>${esc(g.title)} <span class="vtag">${g.items.length}</span></h3><div class="bd-items">${g.items.map((a) => {
    const d = labComponent(a.component)
    return `<div class="bd-item"><div class="t">${thumb(a)}</div><div class="c"><b>${esc(d?.nameKo)} · ${esc(d?.variants.find(v => v.id === a.variant)?.label)}</b><span>${esc(a.section)}</span>
      <span class="insp-crumb">${esc(a.label)}</span><span class="insp-crumb">${esc(a.size)} · ${esc(a.tone)} · ${new Date(a.updatedAt).toLocaleString('ko-KR')}</span></div>
      <div class="a"><button type="button" class="vbtn vbtn--sm" data-goslot="${esc(a.key)}">와이어에서 보기</button><button type="button" class="vbtn vbtn--sm vbtn--ghost" data-unassign="${esc(a.key)}">해제</button></div></div>`
  }).join('')}</div></div>`).join('')
  fitThumbs($('#view-board'))
}
const exportText = () => JSON.stringify({ ...S, exportedAt: new Date().toISOString(), source: 'barobill design' }, null, 2)
function importText(text) {
  const data = JSON.parse(text)
  if (!data || typeof data !== 'object' || !('assignments' in data)) throw new Error('barobill design 내보내기 내용이 아닙니다')
  Object.assign(S.assignments, data.assignments || {})
  S.products = { ...(S.products || {}), ...(data.products || {}) }
  const ids = new Set(S.presets.map(p => p.id))
  S.presets.push(...(data.presets || []).filter(p => !ids.has(p.id)))
  save()
  W.mounts.forEach((_, k) => unmountSlot(k))
  syncSlots(); drawBoard(); drawInspector(); EX.refresh()
}

/* ---------------- 라우팅 ---------------- */
function route() {
  const h = location.hash.slice(1)
  if (h.startsWith('c-')) { location.replace(`#explore/components/${h.slice(2)}`); return }
  if (h === 'dictionary') { location.replace('#explore/components'); return }
  let view = 'pages'
  if (h === 'board') view = 'board'
  else if (h === 'workspace' || h.startsWith('workspace/')) view = 'workspace'
  else if (h.startsWith('explore')) view = 'explore'
  else if (h === 'ui' || h.startsWith('ui/')) view = 'ui'
  else if (h.startsWith('s/')) view = 'section'
  for (const v of ['pages', 'section', 'explore', 'workspace', 'board', 'ui']) $(`#view-${v}`).hidden = v !== view
  const nav = view === 'section' ? 'pages' : view
  document.querySelectorAll('.vdl-nav-a[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === nav))
  document.querySelector('.vdl-footer').hidden = view === 'explore' || view === 'ui'
  if (view === 'ui') { const f = $('#ui-frame'), id = h.split('/')[1] || ''; if (!f.getAttribute('src')) f.src = `ui/index.html${id ? '#' + id : ''}`; else if (id && f.contentWindow) f.contentWindow.location.hash = id }
  if (view === 'pages') TK.showList()
  if (view === 'section') TK.showSection(h.slice(2))
  if (view === 'board') drawBoard()
  if (view === 'explore') EX.show(h.split('/').slice(1))
  if (view === 'workspace') { W.goSec = h.split('/')[1] || null; W.goPick = h.split('/')[2] === 'pick'; requestAnimationFrame(() => { layoutFrame(); goSec() }); fitThumbs(document) }
  window.scrollTo(0, 0)
}

/* ---------------- 이벤트 ---------------- */
function goSlot(key) {
  if (location.hash && location.hash !== '#workspace') location.hash = 'workspace'
  setTimeout(() => { const el = resolve(key); if (el) selectEl(el, true) }, 60)
}
document.addEventListener('click', (e) => {
  const t = e.target.closest('button, a')
  if (!t || t.closest('#view-explore')) return
  const ds = t.dataset
  if (t.id === 'm-browse') setPick(false)
  else if (t.id === 'm-pick') setPick(true)
  else if (t.id === 'v-design') setView('design')
  else if (t.id === 'v-wire') setView('wire')
  else if (t.id === 'v-split') setView('split')
  else if (t.id === 'ann') setAnn(!W.ann)
  else if (t.id === 'z-fit') { zoom = 'fit'; layoutFrame(); drawBar() }
  else if (t.id === 'z-100') { zoom = '100'; layoutFrame(); drawBar() }
  else if (t.id === 'ws-sample' || ds.act === 'sample') placeSample()
  else if (ds.page) scrollWf(W.doc?.getElementById(ds.page))
  else if (ds.goslot) goSlot(ds.goslot)
  else if (ds.place) { if (S.assignments[W.selected?.key]?.component !== ds.place) place(newLook(ds.place)) }
  else if (ds.preset) { const pr = S.presets.find(p => p.id === ds.preset); if (pr) place(lookOf(pr)) }
  else if (ds.tab) { pickerTab = ds.tab; drawInspector() }
  else if (ds.act === 'parent') { const el = resolve(W.selected.key)?.parentElement; if (el && !el.classList.contains('body') && el.closest('.sec > .body')) selectEl(el) }
  else if (ds.act === 'deselect') selectEl(null)
  else if (ds.act === 'unassign') { delete S.assignments[W.selected.key]; save(); syncSlots(); drawInspector() }
  else if (ds.act === 'save-preset') { const a = S.assignments[W.selected.key]; savePreset($('#pr-name').value.trim(), lookOf(a)); drawInspector(); toast('조합을 저장했습니다') }
  else if (ds.unassign) { delete S.assignments[ds.unassign]; save(); syncSlots(); drawBoard() }
  else if (t.id === 'bd-copy') { navigator.clipboard?.writeText(exportText()).then(() => toast('JSON을 복사했습니다'), () => { showExport(); toast('복사가 막혀 아래 칸에 표시했습니다') }) }
  else if (t.id === 'bd-show') showExport()
  else if (t.id === 'bd-import') { try { importText($('#bd-text').value); toast('가져오기 완료 (기존 배치와 합침)') } catch (err) { toast(err.message || '가져오기 실패') } }
  else if (t.id === 'bd-clear') {
    if (t.dataset.armed) { S.assignments = {}; save(); syncSlots(); drawBoard(); t.textContent = '전체 지우기'; delete t.dataset.armed; toast('배치를 모두 지웠습니다') }
    else { t.dataset.armed = '1'; t.textContent = '한 번 더 누르면 지워집니다'; setTimeout(() => { delete t.dataset.armed; t.textContent = '전체 지우기' }, 3000) }
  }
})
function showExport() { $('#bd-text').value = exportText(); $('#bd-text').focus(); $('#bd-text').select() }
$('#bd-file').addEventListener('change', async (e) => {
  const f = e.target.files?.[0]
  if (!f) return
  try { importText(await f.text()); toast('가져오기 완료 (기존 배치와 합침)') } catch (err) { toast(err.message || '가져오기 실패') }
  e.target.value = ''
})
document.addEventListener('keydown', keys)
window.addEventListener('hashchange', route)
window.addEventListener('message', (e) => { if (e.data?.type === 'bbl-ui' && location.hash.startsWith('#ui')) history.replaceState(null, '', `#ui/${e.data.id}`) })
window.addEventListener('resize', layoutFrame)
window.addEventListener('storage', (e) => { if (e.key === KEY && e.newValue) { try { Object.assign(S, JSON.parse(e.newValue)); syncSlots() } catch { /* noop */ } } })
new ResizeObserver(layoutFrame).observe($('#stage'))

/* ---------------- 와이어프레임 불러오기 ----------------
 * 링크판에는 화면설계서 파일을 싣지 않는다. 사용자가 HTML 파일을 한 번 넣으면 이 브라우저(IndexedDB)에 보관해
 * 다음 방문 때 자동으로 띄운다. iframe srcdoc → 같은 출처라 슬롯을 고르고 조각을 얹을 수 있다.
 * 같은 폴더에 wireframe.html 이 있으면(로컬 실행) 그것을 먼저 쓴다. */
const IDB = {
  open() { return new Promise((res, rej) => { const r = indexedDB.open('bbl-lab', 1); r.onupgradeneeded = () => r.result.createObjectStore('wf'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error) }) },
  async get() { try { const db = await this.open(); return await new Promise((res) => { const q = db.transaction('wf').objectStore('wf').get('current'); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null) }) } catch { return null } },
  async put(v) { try { const db = await this.open(); await new Promise((res) => { const t = db.transaction('wf', 'readwrite'); t.objectStore('wf').put(v, 'current'); t.oncomplete = res; t.onerror = res }) } catch { /* 보관 불가 */ } }
}
function showWireframe(html, info) {
  W.wfReady = true
  $('#wf').style.width = `${W.natW}px`
  W.wfInfo = info
  $('#drop').hidden = true
  $('#loading').hidden = false
  $('#wf-name').textContent = info ? `${info.name} · ${(info.size / 1024).toFixed(0)}KB` : ''
  W.html = html; W.htmlKey = `${info?.name}|${html.length}|${info?.loadedAt ?? ''}`
  $('#wf').srcdoc = html
}
async function acceptFile(f) {
  if (!f) return
  const html = await f.text()
  if (!/<html|<!doctype/i.test(html.slice(0, 2000)) || !html.includes('class="page"')) { toast('화면설계서 HTML이 아닌 것 같습니다 (.page 구획이 없음)'); return }
  const info = { name: f.name, size: f.size, loadedAt: Date.now() }
  await IDB.put({ ...info, html })
  $('#wf-reset').hidden = false
  showWireframe(html, info)
  toast('화면설계서를 불러왔습니다')
}
async function bootWireframe() {
  const saved = await IDB.get()
  $('#wf-reset').hidden = !saved?.html
  if (saved?.html) return showWireframe(saved.html, saved)
  try {
    const r = await fetch('wireframe.html')
    if (r.ok) { const html = await r.text(); if (html.includes('class="page"')) return showWireframe(html, { name: '화면설계서 사본 2026-11-27', size: html.length }) }
  } catch { /* 사본 없음 */ }
  $('#loading').hidden = true
  $('#drop').hidden = false
}
$('#wf-reset').addEventListener('click', async () => { await IDB.put(null); W.wfReady = false; toast('기본 사본으로 되돌립니다'); bootWireframe() })
const wf = $('#wf')
wf.addEventListener('load', onFrameLoad)
for (const id of ['#wf-file', '#wf-file2']) $(id).addEventListener('change', (e) => { acceptFile(e.target.files?.[0]); e.target.value = '' })
const stageEl = $('#stage')
stageEl.addEventListener('dragover', (e) => { e.preventDefault(); stageEl.classList.add('dragging') })
stageEl.addEventListener('dragleave', () => stageEl.classList.remove('dragging'))
stageEl.addEventListener('drop', (e) => { e.preventDefault(); stageEl.classList.remove('dragging'); acceptFile(e.dataTransfer?.files?.[0]) })
function goPage(id) {
  location.hash = 'workspace'
  const go = (n) => { const el = W.doc?.getElementById(id); if (el) scrollWf(el); else if (n > 0) setTimeout(() => go(n - 1), 250) }
  setTimeout(() => go(20), 80)
}
const TK = createTracker({ toast, applied: () => Object.values(S.assignments) })
const themeBtn = $('#theme')
function setTheme(t) { $('.vdl').dataset.theme = t; setTimeout(() => { try { $('#ui-frame')?.contentWindow?.postMessage({ type: 'bbl-theme' }, '*') } catch { /* noop */ } }, 0); themeBtn.textContent = t === 'dark' ? '밝게' : '어둡게'; try { localStorage.setItem('bbl-theme', t) } catch { /* noop */ } }
setTheme((() => { try { return localStorage.getItem('bbl-theme') } catch { return null } })() || 'light')
themeBtn.addEventListener('click', () => setTheme($('.vdl').dataset.theme === 'dark' ? 'light' : 'dark'))
const EX = createExplorer({ S, save, newLook, lookOf, mountEditor, savePreset, toast, goPage })
bootWireframe()
drawBar()
drawInspector()
route()
