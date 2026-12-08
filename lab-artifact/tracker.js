/**
 * 작업 현황 — 와이어프레임 섹션별 상태 · 담당 · 피그마 연결 · 남은 일
 * 공유 저장: db 컬렉션 'sec' (문서 = 섹션 1개). db가 없으면 이 브라우저(localStorage)에만.
 * 피그마: 보는 사람의 Figma 커넥터(get_screenshot)로 프레임 썸네일.
 */
import { esc } from './render'

/* global __WF__ */
const WF = typeof __WF__ !== 'undefined' ? __WF__ : []
export const STATUS = [
  { id: 'wire', label: '설계' }, { id: 'design', label: '디자인 중' }, { id: 'review', label: '검토' }, { id: 'done', label: '확정' }
]
const stLabel = id => STATUS.find(s => s.id === id)?.label || '설계'

export function createTracker({ toast, applied = () => [] }) {
  const $ = s => document.querySelector(s)
  const T = { map: {}, shared: false, me: null, user: null, db: null, mcp: null, q: '', st: 'all', mine: false, nofig: false, sec: null, shots: {} }
  const LKEY = 'bbl-track-v1'

  /* ---------- 저장소 ---------- */
  const local = () => { try { return JSON.parse(localStorage.getItem(LKEY) || '{}') } catch { return {} } }
  T.map = local()
  async function connect() {
    try {
      const claude = window.claude
      if (!claude?.use) return
      const [db, user] = await Promise.all([claude.use('db'), claude.use('user')])
      T.user = user
      if (user) { const me = await user.me(); T.me = me.id }
      if (!db) { draw(); return }
      T.db = db
      let done = false
      const timer = setTimeout(() => { if (!done) { $('#tk-sync').textContent = '공유 저장소 응답 없음 · 이 브라우저에만 저장' } }, 10000)
      db.collection('sec').onSnapshot((snap) => {
        done = true; clearTimeout(timer)
        const m = {}
        for (const d of snap.docs) m[d.id] = { ...d.data() }
        T.map = m; T.shared = true
        draw()
      }, () => { done = true; clearTimeout(timer); $('#tk-sync').textContent = '공유 저장소 오류 · 이 브라우저에만 저장' })
      claude.use('mcp').then((m) => { T.mcp = m; if (T.sec) drawFigma() })
    } catch { /* 저장소 없음 */ }
  }
  async function put(id, patch) {
    const cur = T.map[id] || {}
    const next = { ...cur, ...patch, updatedAt: Date.now(), updatedBy: T.me || null }
    T.map[id] = next
    if (T.db && T.shared) {
      try { await T.db.doc(`sec/${id}`).set(next) } catch { toast('저장하지 못했습니다 (권한을 확인하세요)') }
    } else { try { localStorage.setItem(LKEY, JSON.stringify(T.map)) } catch { /* noop */ } }
    draw()
  }

  /* ---------- 계산 ---------- */
  const all = () => WF.flatMap(p => p.sections.map(s => ({ ...s, page: p })))
  const rec = s => T.map[s.id] || {}
  const changed = s => { const r = rec(s); return !!r.wfHash && r.wfHash !== s.hash }
  const statusOf = s => rec(s).status || 'wire'
  /* 와이어프레임 화면에서 이 섹션에 넣은 디자인 조각 수 (예전 배치는 페이지+섹션 이름으로 맞춤) */
  const norm = t => String(t || '').replace(/\s*DARK$/, '').trim()
  const designs = s => applied().filter(a => a.secKey ? a.secKey === s.id : (a.pageId === s.page.id && norm(a.section) === s.name)).length
  function match(s) {
    if (T.st !== 'all' && statusOf(s) !== T.st) return false
    if (T.mine && (!T.me || rec(s).owner !== T.me)) return false
    if (T.nofig && rec(s).figma) return false
    if (T.q) { const q = T.q.toLowerCase(); if (!`${s.name} ${s.page.title}`.toLowerCase().includes(q)) return false }
    return true
  }

  /* ---------- 목록 ---------- */
  async function names(ids) {
    if (!T.user || !ids.length) return {}
    try { return await T.user.profiles(ids) } catch { return {} }
  }
  function avatar(id, ps) {
    if (!id) return '<span class="tk-av tk-av--none" title="담당 없음"></span>'
    const p = ps[id]
    return p?.avatarUrl ? `<img class="tk-av" src="${esc(p.avatarUrl)}" alt="" title="${esc(p.name || '담당')}">` : '<span class="tk-av" title="담당"></span>'
  }
  async function drawList() {
    const box = $('#tk-list')
    if (!box || $('#view-pages').hidden) return
    const secs = all()
    const n = st => secs.filter(s => statusOf(s) === st).length
    $('#tk-stats').innerHTML = [
      ['섹션', secs.length], ['디자인 중', n('design')], ['검토', n('review')], ['확정', n('done')],
      ['피그마 연결', secs.filter(s => rec(s).figma).length], ['설계 변경', secs.filter(changed).length]
    ].map(([k, v]) => `<div class="tk-stat"><b>${v}</b><span>${k}</span></div>`).join('')
    $('#tk-filters').innerHTML = [{ id: 'all', label: '전체' }, ...STATUS].map(s => `<button type="button" class="tk-chip ${T.st === s.id ? 'on' : ''}" data-st="${s.id}">${s.label}</button>`).join('')
      + `<span class="tk-sep"></span><button type="button" class="tk-chip ${T.mine ? 'on' : ''}" data-mine>내 작업</button><button type="button" class="tk-chip ${T.nofig ? 'on' : ''}" data-nofig>피그마 미연결</button>`
    const owners = [...new Set(secs.map(s => rec(s).owner).filter(Boolean))]
    const ps = await names(owners)
    const groups = WF.map((p) => {
      const rows = p.sections.map(s => ({ ...s, page: p })).filter(match)
      if (!rows.length) return ''
      const total = p.sections.length
      const bar = STATUS.map(st => { const c = p.sections.filter(s => statusOf({ ...s, page: p }) === st.id).length; return c ? `<i class="st-${st.id}" style="flex:${c}"></i>` : '' }).join('')
      return `<section class="tk-page"><header class="tk-ph"><h3>${esc(p.title)}</h3><span class="tk-pn">${total}</span><span class="tk-bar">${bar}</span></header>
        ${rows.map(s => { const r = rec(s); return `<a class="tk-row" href="#s/${s.id}"><span class="tk-st st-${statusOf(s)}">${stLabel(statusOf(s))}</span><span class="tk-name">${esc(s.name)}</span>
          <span class="tk-meta">${changed(s) ? '<em class="tk-tag tk-tag--hot">설계 변경</em>' : ''}${designs(s) ? `<em class="tk-tag tk-tag--ds">시안 ${designs(s)}</em>` : ''}${r.figma ? '<em class="tk-tag">Figma</em>' : ''}${s.todo ? `<em class="tk-todo" title="남은 일 표시">${s.todo}</em>` : ''}${avatar(r.owner, ps)}</span></a>` }).join('')}</section>`
    }).join('')
    box.innerHTML = groups || '<p class="tk-empty">조건에 맞는 섹션이 없습니다.</p>'
    $('#tk-sync').textContent = T.shared ? '팀 공유 저장' : '이 브라우저에만 저장'
  }

  /* ---------- 섹션 상세 ---------- */
  function find(id) { for (const p of WF) { const s = p.sections.find(x => x.id === id); if (s) return { ...s, page: p } } return null }
  async function drawSection() {
    const s = T.sec
    if (!s || $('#view-section').hidden) return
    const r = rec(s)
    const list = all(), i = list.findIndex(x => x.id === s.id), prev = list[i - 1], next = list[i + 1]
    const ps = await names(r.owner ? [r.owner] : [])
    $('#sc-crumb').innerHTML = `<a href="#pages">작업 현황</a><span>/</span><span>${esc(s.page.title)}</span>`
    $('#sc-title').textContent = s.name
    $('#sc-status').innerHTML = STATUS.map(st => `<button type="button" class="${statusOf(s) === st.id ? 'on' : ''}" data-setst="${st.id}">${st.label}</button>`).join('')
    $('#sc-owner').innerHTML = r.owner
      ? `${avatar(r.owner, ps)}<span>${esc(ps[r.owner]?.name || '담당자')}</span>${r.owner === T.me ? '<button type="button" class="tk-link" data-unown>내려놓기</button>' : ''}`
      : `<span class="tk-muted">담당 없음</span>${T.me ? '<button type="button" class="tk-link" data-own>내가 맡기</button>' : ''}`
    $('#sc-changed').hidden = !changed(s)
    const n = designs(s)
    $('#sc-open').href = n ? `#workspace/${s.id}` : `#workspace/${s.id}/pick`
    $('#sc-open').textContent = n ? `디자인 ${n}개 · 나란히 보기 →` : '와이어프레임에서 디자인 넣기 →'
    $('#sc-todo').innerHTML = s.todos.length ? s.todos.map(t => `<li><em class="tk-tag">${esc(t.flag)}</em><span>${esc(t.text.startsWith(t.flag) ? t.text.slice(t.flag.length).trim() : t.text)}</span></li>`).join('') : '<li class="tk-muted">원문에 남은 일 표시가 없습니다.</li>'
    $('#sc-todo-n').textContent = s.todo || ''
    const note = $('#sc-note'); if (document.activeElement !== note) note.value = r.note || ''
    $('#sc-nav').innerHTML = `${prev ? `<a href="#s/${prev.id}" class="tk-nav">← ${esc(prev.name)}</a>` : '<span></span>'}${next ? `<a href="#s/${next.id}" class="tk-nav tk-nav--r">${esc(next.name)} →</a>` : ''}`
    drawFigma()
    placeWire()
  }
  const parseFigma = (url) => {
    try {
      const u = new URL(url)
      if (!/(^|\.)figma\.com$/.test(u.hostname)) return null
      const parts = u.pathname.split('/').filter(Boolean)
      const bi = parts.indexOf('branch')
      const fileKey = bi > -1 ? parts[bi + 1] : parts[1]
      const node = u.searchParams.get('node-id')
      return fileKey ? { fileKey, nodeId: node ? node.replace('-', ':') : null } : null
    } catch { return null }
  }
  function findImage(o, depth = 0) {
    if (!o || depth > 6) return null
    if (typeof o === 'string') { if (o.startsWith('data:image/')) return o; return null }
    if (Array.isArray(o)) { for (const x of o) { const f = findImage(x, depth + 1); if (f) return f } return null }
    if (typeof o === 'object') {
      if (o.type === 'image' && typeof o.data === 'string') return `data:${o.mimeType || 'image/png'};base64,${o.data}`
      for (const v of Object.values(o)) { const f = findImage(v, depth + 1); if (f) return f }
    }
    return null
  }
  function drawFigma() {
    const s = T.sec, box = $('#sc-figma')
    if (!s || !box) return
    const url = rec(s).figma
    if (!url) {
      box.innerHTML = `<div class="tk-fig-empty"><p>피그마 프레임 링크를 붙여 넣으면 이 섹션과 연결됩니다.</p><div class="tk-fig-in"><input class="vinput" id="sc-figurl" placeholder="https://www.figma.com/design/…?node-id=…"><button type="button" class="vbtn vbtn--accent vbtn--sm" data-figsave>연결</button></div></div>`
      return
    }
    const f = parseFigma(url)
    const shot = T.shots[url]
    box.innerHTML = `<div class="tk-fig-img">${shot?.src ? `<img src="${shot.src}" alt="피그마 프레임">` : `<span class="tk-muted">${shot?.err ? esc(shot.err) : T.mcp ? (f?.nodeId ? '불러오는 중…' : '링크에 node-id가 없어 썸네일을 만들 수 없습니다') : '피그마 커넥터를 연결하면 썸네일이 보입니다'}</span>`}</div>
      <div class="tk-fig-bar">${/^https:\/\//.test(url) ? `<a href="${esc(url)}" target="_blank" rel="noopener" class="vbtn vbtn--sm">피그마에서 열기 ↗</a>` : ''}<button type="button" class="vbtn vbtn--sm vbtn--ghost" data-figrefresh>새로고침</button><button type="button" class="vbtn vbtn--sm vbtn--ghost" data-figclear>연결 해제</button></div>`
    if (T.mcp && f?.nodeId && !shot) loadShot(url, f)
  }
  async function loadShot(url, f) {
    T.shots[url] = { loading: true }
    try {
      const res = await T.mcp.callTool('Figma', 'get_screenshot', { fileKey: f.fileKey, nodeId: f.nodeId, maxDimension: 1400, enableBase64Response: true })
      const src = findImage(res?.payload) || findImage(res)
      T.shots[url] = src ? { src } : { err: '썸네일을 받지 못했습니다' }
    } catch (e) {
      const c = e?.code
      T.shots[url] = { err: c === 'server_not_connected' ? 'claude.ai 설정 › 커넥터에서 Figma를 연결하세요'
        : c === 'needs_reauth' ? 'Figma 커넥터를 다시 연결하세요'
          : c === 'approval_required' || c === 'not_in_manifest' ? 'Figma 사용을 허용하면 썸네일이 보입니다 (새로고침)'
            : c === 'tool_error' ? '이 링크의 프레임을 찾지 못했습니다' : '피그마에서 불러오지 못했습니다' }
    }
    if (T.sec && rec(T.sec).figma === url) drawFigma()
  }

  /* 와이어프레임 미리보기: 원본 한 장을 띄워 두고 해당 섹션의 본문(.body)만 잘라 보여 준다 */
  let wfDoc = null
  function placeWire() {
    const s = T.sec, wrap = $('#sc-wire'), f = $('#sc-wf')
    if (!s || !wfDoc) return
    const page = wfDoc.getElementById(s.page.id)
    const sec = page ? page.querySelectorAll(':scope .sec')[s.idx] : null
    const body = sec?.querySelector(':scope > .body') || sec
    if (!body) { wrap.classList.add('tk-wire--miss'); return }
    wrap.classList.remove('tk-wire--miss')
    wfDoc.querySelectorAll('.page').forEach(p => { p.style.display = p === page ? '' : 'none' })
    const natW = Math.max(1828, wfDoc.documentElement.scrollWidth)
    const r = body.getBoundingClientRect(), win = wfDoc.defaultView
    const top = r.top + win.scrollY, left = r.left + win.scrollX
    const scale = Math.min(1, wrap.clientWidth / r.width)
    f.style.width = `${natW}px`
    f.style.height = `${r.height}px`
    f.style.transform = `scale(${scale})`
    f.style.left = `${-left * scale}px`
    wrap.style.height = `${r.height * scale}px`
    win.scrollTo(0, top)
  }
  function bootWire() {
    const f = $('#sc-wf')
    if (f.dataset.on) return
    f.dataset.on = '1'
    f.style.width = '1828px'
    f.style.height = '1200px'
    f.addEventListener('load', () => {
      wfDoc = f.contentDocument
      const st = wfDoc.createElement('style')
      st.textContent = 'html,body{overflow:hidden!important}'
      wfDoc.head.appendChild(st)
      setTimeout(placeWire, 60)
    })
    f.src = 'wireframe.html'
  }

  /* ---------- 그리기 · 이벤트 ---------- */
  function draw() { drawList(); drawSection() }
  document.addEventListener('click', (e) => {
    const t = e.target.closest('button')
    if (!t || !t.closest('#view-pages, #view-section')) return
    const ds = t.dataset
    if (ds.st) { T.st = ds.st; drawList() }
    else if ('mine' in ds) { if (!T.me) { toast('로그인한 팀원만 쓸 수 있습니다'); return } T.mine = !T.mine; drawList() }
    else if ('nofig' in ds) { T.nofig = !T.nofig; drawList() }
    else if (ds.setst) { const p = { status: ds.setst }; if (changed(T.sec) || !rec(T.sec).wfHash) p.wfHash = T.sec.hash; put(T.sec.id, p) }
    else if ('own' in ds) put(T.sec.id, { owner: T.me })
    else if ('unown' in ds) put(T.sec.id, { owner: null })
    else if ('figsave' in ds) { const v = $('#sc-figurl').value.trim(); if (!parseFigma(v)) { toast('figma.com 프레임 링크를 넣어 주세요'); return } put(T.sec.id, { figma: v }) }
    else if ('figclear' in ds) put(T.sec.id, { figma: null })
    else if ('figrefresh' in ds) { delete T.shots[rec(T.sec).figma]; drawFigma() }
    else if ('ack' in ds) put(T.sec.id, { wfHash: T.sec.hash })
  })
  $('#tk-q').addEventListener('input', (e) => { T.q = e.target.value.trim(); drawList() })
  $('#sc-note').addEventListener('change', (e) => { if (T.sec) put(T.sec.id, { note: e.target.value }) })
  window.addEventListener('resize', () => { if (!$('#view-section').hidden) placeWire() })
  connect()

  return {
    showList() { T.sec = null; drawList() },
    showSection(id) { T.sec = find(id); if (!T.sec) { location.hash = 'pages'; return } bootWire(); drawSection() },
    count: () => all().length
  }
}
