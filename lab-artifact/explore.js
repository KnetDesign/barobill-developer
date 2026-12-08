/**
 * Explore — Sidebar Navigation + Canvas (Master–Detail 컴포넌트 익스플로러)
 * 왼쪽 트리에서 재료를 고르면 가운데 캔버스에 크게, 오른쪽 인스펙터에서 변형·값을 바꾼다.
 * 주소: #explore/<group>/<item>
 */
import { LAB_COMPONENTS, LAB_TONES, labComponent, labDefaults } from '../app/utils/lab-registry'
import { esc, fitThumbs, renderLook, thumb } from './render'
import { ALL_PRODUCTS, CONTENT, FIXED_STYLE, PRODUCTS, SOLUTIONS, TOKENS, TYPE_SCALE, TYPE_VISUAL, UTILITIES, resolveToken } from './data'

/* global __ASSETS__ */
const ASSETS = typeof __ASSETS__ !== 'undefined' ? __ASSETS__ : []

const FRAMES = [
  { id: 'card', label: '카드 384×320 (메인 02)', w: 384, h: 320 }, { id: 'ph', label: '이미지 6:5 · 480×400', w: 480, h: 400 },
  { id: 'wide', label: '이미지 2:1 · 560×280', w: 560, h: 280 }, { id: 'proof', label: '근거 280×216', w: 280, h: 216 }, { id: 'hero', label: '히어로 16:9 · 640×360', w: 640, h: 360 }
]
const TOKEN_GROUPS = [
  { id: 'color', label: 'Color', test: t => t.type === 'color' || /color/.test(t.path) },
  { id: 'typography', label: 'Typography', test: t => /font/.test(t.path) },
  { id: 'radius', label: 'Radius', test: t => /radius/.test(t.path) },
  { id: 'layout', label: 'Space · Layout', test: t => /space|container|header/.test(t.path) }
]

export function createExplorer({ S, save, newLook, lookOf, mountEditor, savePreset, toast, goPage }) {
  const $ = s => document.querySelector(s)
  const side = $('#ex-side'), canvas = $('#ex-canvas'), insp = $('#ex-insp')
  const E = { group: 'overview', item: '', comp: { look: null, frame: 'card', id: '' }, token: null }
  S.products = S.products || {}

  const TREE = () => [
    { id: 'overview', label: '개요' },
    { head: 'Materials · 재료' },
    { id: 'content', no: '1', label: 'Content Data', count: CONTENT.length, items: CONTENT.map(c => ({ id: c.id, label: c.title })) },
    {
      id: 'products', no: '2', label: 'Product Data', count: ALL_PRODUCTS.length,
      items: [{ sub: 'API 상품 · 13' }, ...PRODUCTS.map(p => ({ id: p.id, label: p.name, tag: p.status !== '운영' ? p.status : '' })), { sub: '상황별 솔루션 · 6' }, ...SOLUTIONS.map(p => ({ id: p.id, label: p.name }))]
    },
    { id: 'assets', no: '3', label: 'Visual Assets', count: ASSETS.length },
    { id: 'tokens', no: '4', label: 'Design Tokens', count: TOKENS.length, items: TOKEN_GROUPS.map(g => ({ id: g.id, label: g.label })) },
    { head: 'Build · 제작' },
    { id: 'components', label: 'Components', count: LAB_COMPONENTS.length, items: LAB_COMPONENTS.map(c => ({ id: c.id, label: c.nameKo })) },
    { id: 'utilities', label: 'Utilities', count: UTILITIES.length, items: UTILITIES.map(u => ({ id: u.id, label: u.title })) },
    { head: 'Draft · 시안' },
    { href: '#workspace', label: 'Wireframe Workspace', note: '와이어프레임에 넣기' },
    { href: '#board', label: 'Placement Board', count: Object.keys(S.assignments).length },
    { id: 'presets', label: '저장한 조합', count: S.presets.length }
  ]

  /* ---------- 사이드바 ---------- */
  function drawSide() {
    side.innerHTML = TREE().map((n) => {
      if (n.head) return `<h4 class="ex-head">${esc(n.head)}</h4>`
      if (n.href) return `<a class="ex-node" href="${n.href}"><span class="ex-label">${esc(n.label)}</span>${n.count != null ? `<span class="ex-count">${n.count}</span>` : `<span class="ex-count">↗</span>`}</a>`
      const open = E.group === n.id
      const node = `<a class="ex-node ${open && !E.item ? 'on' : ''} ${open ? 'open' : ''}" href="#explore/${n.id}" ${open && !E.item ? 'aria-current="page"' : ''}>
        ${n.no ? `<span class="ex-no">${n.no}</span>` : ''}<span class="ex-label">${esc(n.label)}</span>${n.count != null ? `<span class="ex-count">${n.count}</span>` : ''}${n.items ? `<span class="ex-caret">${open ? '−' : '+'}</span>` : ''}</a>`
      const kids = open && n.items ? `<div class="ex-kids">${n.items.map(i => i.sub ? `<span class="ex-sub">${esc(i.sub)}</span>`
        : `<a class="ex-leaf ${E.item === i.id ? 'on' : ''}" href="#explore/${n.id}/${i.id}" ${E.item === i.id ? 'aria-current="page"' : ''}><span>${esc(i.label)}</span>${i.tag ? `<em>${esc(i.tag)}</em>` : ''}</a>`).join('')}</div>` : ''
      return node + kids
    }).join('')
  }

  /* ---------- 공통 조각 ---------- */
  const head = (eyebrow, title, lead) => `<header class="ex-top"><div class="vdl-eyebrow"><span>${esc(eyebrow)}</span></div><h1 class="ex-h1">${esc(title)}</h1>${lead && lead.length <= 48 ? `<p class="ex-lead">${esc(lead)}</p>` : ''}</header>`
  const kv = rows => `<dl class="ex-kv">${rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${v}</dd>`).join('')}</dl>`
  const sec = (label, body) => `<div class="insp-sec"><span class="vlabel">${esc(label)}</span>${body}</div>`

  /* ---------- 개요 ---------- */
  function overview() {
    const cards = [
      ['content', '1', 'Content Data', `${CONTENT.length} 묶음`, '메인 핵심 카피 · 표현 규칙'],
      ['products', '2', 'Product Data', `${PRODUCTS.length} 상품 · ${SOLUTIONS.length} 솔루션`, '상품명 · 유형 · 라우트 · 상품 이미지'],
      ['assets', '3', 'Visual Assets', `${ASSETS.length} 이미지`, '화면설계서 레퍼런스 · 쓰인 페이지'],
      ['tokens', '4', 'Design Tokens', `${TOKENS.length} 토큰`, '색 · 글꼴 · 라운드 · 레이아웃'],
      ['components', '', 'Components', `${LAB_COMPONENTS.length} 조각`, '변형 · 톤 7종 · 문구'],
      ['utilities', '', 'Utilities', `${UTILITIES.length} 묶음`, '레이아웃 · 타이포 · 시맨틱 색 · 검토 플래그']
    ]
    canvas.innerHTML = head('Materials', '재료', '바로빌 개발자센터 리뉴얼의 디자인 재료를 한곳에서 봅니다. 왼쪽에서 재료를 고르면 가운데에서 크게 보고, 오른쪽에서 값을 바꿉니다. 다듬은 조각은 와이어프레임 워크스페이스의 슬롯에 넣어 실제 화면 위에서 검토합니다.')
      + `<div class="ex-flow"><span>재료</span><i>→</i><span>컴포넌트</span><i>→</i><span>와이어프레임 시안</span><i>→</i><span>보드 · 공유</span></div>
      <div class="ex-cards">${cards.map(([id, no, t, n, d]) => `<a class="ex-card" href="#explore/${id}"><span class="ex-card-no">${no || '·'}</span><b>${t}</b><span class="ex-card-n">${n}</span><p>${d}</p><span class="dict-arrow">→</span></a>`).join('')}</div>`
    insp.innerHTML = sec('Status', kv([['배치', `${Object.keys(S.assignments).length}`], ['조합', `${S.presets.length}`], ['상품 이미지 수정', `${Object.keys(S.products).length}`]]))
      + sec('구분', `<p class="ex-p"><b>확정</b> 사용자가 결정한 것 · <b>제안</b> 화면설계서의 (제안) 카피 · <b>확인 필요</b> 근거나 동의가 남은 것. 카피는 모두 (제안) 단계입니다.</p>`)
      + sec('저장', '<p class="ex-p">편집 내용은 이 브라우저에 저장됩니다. 팀과 나누려면 Board에서 JSON을 복사해 전달합니다.</p>')
  }

  /* ---------- 1. Content ---------- */
  function contentRoot() {
    canvas.innerHTML = head('1 · Content Data', '핵심 카피', '와이어프레임 원문 그대로 옮긴 메인 카피와 전 페이지 공통 표현 규칙입니다. 묶음을 누르면 실제 글자 크기로 봅니다.')
      + `<div class="ex-list">${CONTENT.map(c => `<a class="ex-row" href="#explore/content/${c.id}"><span class="ex-row-t">${esc(c.title)}</span><span class="ex-row-m">${esc(c.section)}</span><span class="vtag">${esc(c.status)}</span><span class="ex-row-d">${esc(c.blocks.find(b => /H1|H2/.test(b.role))?.text.replace(/\n/g, ' ') || c.blocks[0].text)}</span></a>`).join('')}</div>`
    insp.innerHTML = sec('출처', '<p class="ex-p">docs/wireframe/MAIN.md · PRODUCT.md (와이어프레임 p-main 정리, verbatim)</p>')
  }
  const roleClass = r => /^H1|Display/.test(r) ? 'h1' : /^H2/.test(r) ? 'h2' : /^H3/.test(r) ? 'h3' : /Title|Lead|Sub/.test(r) ? 'title' : /Eyebrow/.test(r) ? 'eyebrow' : 'body'
  function contentItem(id) {
    const c = CONTENT.find(x => x.id === id)
    if (!c) return contentRoot()
    canvas.innerHTML = head(`Content · ${c.section}`, c.title)
      + `<div class="ex-paper">${c.blocks.map(b => `<div class="ex-spec"><span class="ex-spec-role">${esc(b.role)}</span><div><p class="ex-t ex-t--${roleClass(b.role)}">${esc(b.text).replace(/\n/g, '<br>')}</p>${b.note ? `<p class="ex-spec-note">${esc(b.note)}</p>` : ''}</div></div>`).join('')}</div>`
    insp.innerHTML = sec('상태', `<span class="vtag">${esc(c.status)}</span>`) + sec('위치', `<p class="ex-p">${esc(c.section)}</p>`)
      + sec('복사', `<button type="button" class="vbtn vbtn--sm" data-copy-content="${c.id}">이 묶음 텍스트 복사</button>`)
  }

  /* ---------- 2. Products ---------- */
  const prodState = (p) => {
    const st = S.products[p.id] || {}
    return { name: st.name ?? `${p.name} API`, subject: st.subject ?? p.subject ?? '', message: st.message ?? p.message ?? '', look: st.look || null }
  }
  function productLook(p, st) {
    if (st.look) return st.look
    const v = TYPE_VISUAL[p.type]
    const def = labComponent(v.component)
    const values = { ...labDefaults(v.component) }
    if ('title' in values) values.title = st.subject || p.name
    if (v.component === 'step-flow') { values.steps = p.steps || '요청, 처리, 결과 확인'; values.active = 2 }
    if (v.component === 'node-hub') { values.center = 'BAROBILL API' }
    if (v.component === 'proof-card') { values.icon = p.icon || v.icon; values.title = p.name; values.desc = st.message || p.desc || ''; values.chip = p.type }
    return newLook(v.component, { variant: def?.variants.some(x => x.id === v.variant) ? v.variant : def?.variants[0]?.id, tone: 'blue', values })
  }
  const productImage = (p, st, big) => `<div class="pi ${big ? 'pi--big' : ''}"><div class="pi-copy"><span class="pi-eyebrow">${esc(st.name)}</span><p class="pi-msg">${esc(st.message || '핵심 메시지 미정')}</p><span class="pi-sub">${esc(st.subject || '표현 대상 미정')}</span></div><div class="pi-art">${renderLook(productLook(p, st))}</div></div>`
  function productsRoot() {
    canvas.innerHTML = head('2 · Product Data', '상품 13 · 솔루션 6', '공식 상품명 · 유형 · 라우트는 화면설계서(PRODUCT.md §1.1) 그대로입니다. 솔루션 라우트는 원문에 없어 비워 둡니다. 상품 이미지는 모두 같은 고정 스타일 안에서 변동 요소(상품명 · 표현 대상 · 핵심 메시지)만 바뀝니다.')
      + `<div class="ex-table-wrap"><table class="ex-table"><thead><tr><th>#</th><th>상품</th><th>유형</th><th>분류</th><th>라우트</th><th>상태</th></tr></thead><tbody>${ALL_PRODUCTS.map(p => `<tr data-href="#explore/products/${p.id}" tabindex="0"><td class="m" style="white-space:nowrap">${p.no}</td><td><a href="#explore/products/${p.id}">${esc(p.name)}</a></td><td>${p.type}</td><td>${esc(p.group)}</td><td class="m">${p.route}</td><td>${p.status}</td></tr>`).join('')}</tbody></table></div>
      <h3 class="ex-h3">상품 이미지 · 한 시스템</h3><div class="ex-pgrid">${PRODUCTS.map(p => `<a class="ex-pcell" href="#explore/products/${p.id}"><div class="ex-pthumb">${productImage(p, prodState(p))}</div><span>${esc(p.name)}</span></a>`).join('')}</div>`
    insp.innerHTML = sec('고정 스타일', kv(FIXED_STYLE.map(([k, v]) => [k, esc(v)]))) + sec('메모', '<p class="ex-p">상품 수는 화면설계서 기준 13종(메가메뉴 ‘API 상품 소개 · 13개’)과 상황별 솔루션 6종입니다. Frame 39822의 실제 값이 들어오면 고정 스타일 표를 그 값으로 바꿉니다.</p>')
    scalePI()
  }
  function productItem(id) {
    const p = ALL_PRODUCTS.find(x => x.id === id)
    if (!p) return productsRoot()
    const st = prodState(p)
    const draw = () => {
      const s = prodState(p)
      $('#pi-stage').innerHTML = productImage(p, s, true)
      scalePI()
    }
    canvas.innerHTML = head(`Product · ${p.group}`, p.name, `${p.no} · ${p.type} · ${p.route}${p.desc ? ` — ${p.desc}` : ''}`)
      + `<div class="ex-stage ex-stage--light" id="pi-stage"></div>
      <h3 class="ex-h3">고정 · 변동</h3><div class="ex-two"><div>${kv(FIXED_STYLE.map(([k, v]) => [k, esc(v)]))}</div><div>${kv([['상품명', esc(st.name)], ['표현 대상', esc(st.subject || '미정')], ['핵심 메시지', esc(st.message || '미정')], ['그래픽', esc(labComponent(productLook(p, st).component)?.nameKo)]])}${p.note ? `<p class="ex-spec-note" style="margin-top:12px">${esc(p.note)}</p>` : ''}</div></div>
      <h3 class="ex-h3">같은 유형 상품</h3><div class="ex-pgrid">${ALL_PRODUCTS.filter(x => x.type === p.type && x.id !== p.id).map(x => `<a class="ex-pcell" href="#explore/products/${x.id}"><div class="ex-pthumb">${productImage(x, prodState(x))}</div><span>${esc(x.name)}</span></a>`).join('') || '<p class="ex-p">같은 유형의 다른 상품이 없습니다.</p>'}</div>`
    draw()
    const field = (k, label, ph) => `<div><label class="vlabel" for="pv-${k}">${label}</label><input class="vinput" id="pv-${k}" data-pv="${k}" value="${esc(st[k])}" placeholder="${ph}"></div>`
    insp.innerHTML = sec('변동 요소', `<div class="ed-fields">${field('name', '상품명', '○○ API')}${field('subject', '표현 대상', '예: 발행 과정과 데이터 연동')}${field('message', '핵심 메시지', '고객이 얻는 결과 한 문장')}</div>${p.given ? '<p class="vhint" style="margin-top:8px">사용자가 지정한 값입니다.</p>' : '<p class="vhint" style="margin-top:8px">미정 — 값을 넣으면 이 브라우저에 저장됩니다.</p>'}`)
      + sec('그래픽 (고정 스타일 안에서)', '<div id="pv-ed"></div>')
      + `<div class="insp-sec ed-flex"><button type="button" class="vbtn vbtn--sm" data-prod-reset="${p.id}">기본값으로</button><button type="button" class="vbtn vbtn--sm" data-prod-preset="${p.id}">조합으로 저장</button></div>`
    const ensure = () => { S.products[p.id] = S.products[p.id] || {}; return S.products[p.id] }
    insp.querySelectorAll('[data-pv]').forEach(inp => inp.addEventListener('input', () => { ensure()[inp.dataset.pv] = inp.value; save(); draw() }))
    mountEditor($('#pv-ed'), () => { const o = ensure(); if (!o.look) o.look = productLook(p, prodState(p)); return o.look }, () => { save(); draw() })
  }
  function scalePI() {
    canvas.querySelectorAll('.pi').forEach((el) => {
      const box = el.parentElement
      if (!box) return
      const s = box.clientWidth / 1120
      el.style.transform = `scale(${s})`
      box.style.height = `${560 * s}px`
    })
  }

  /* ---------- 3. Assets ---------- */
  function assetsRoot() {
    canvas.innerHTML = head('3 · Visual Assets', '레퍼런스 이미지', '화면설계서에 붙은 레퍼런스 캡처입니다. 각 이미지가 어느 페이지에 쓰였는지 함께 봅니다. 대부분 타사 화면이라 내부 검토용으로만 씁니다.')
      + `<div class="ex-agrid">${ASSETS.map(a => `<a class="ex-acell" href="#explore/assets/${a.id}"><div class="ex-athumb"><img src="ref/${a.file}" alt="${a.id}" loading="lazy"></div><span class="m">${esc(a.label)}</span><span>${a.pages.length ? esc(a.pages.map(p => p.title).slice(0, 2).join(' · ')) : '쓰인 곳 없음'}</span></a>`).join('')}</div>`
    insp.innerHTML = sec('브랜드 무드 이미지', '<p class="ex-p">바로빌 자체 무드 이미지는 아직 저장소에 없습니다. 받으면 이 목록에 ‘Brand’ 묶음으로 추가합니다.</p>')
      + sec('제외', '<p class="ex-p">REF-052 · REF-053은 콘솔의 실제 계정·파트너명이 보일 수 있어 싣지 않았습니다.</p>')
  }
  function assetItem(id) {
    const a = ASSETS.find(x => x.id === id)
    if (!a) return assetsRoot()
    const i = ASSETS.indexOf(a), prev = ASSETS[i - 1], next = ASSETS[i + 1]
    canvas.innerHTML = head('Visual Asset', a.label) + `<div class="ex-stage ex-stage--img"><img src="ref/${a.file}" alt="${a.id}"></div>
      <div class="ed-flex" style="margin-top:16px">${prev ? `<a class="vbtn vbtn--sm" href="#explore/assets/${prev.id}">← ${prev.id}</a>` : ''}${next ? `<a class="vbtn vbtn--sm" href="#explore/assets/${next.id}">${next.id} →</a>` : ''}</div>`
    insp.innerHTML = sec('파일', `<p class="insp-crumb">ref/${esc(a.file)}</p>`)
      + sec(`쓰인 페이지 · ${a.pages.length}`, a.pages.length ? `<div class="ws-list">${a.pages.map(p => `<a class="ws-li" href="#workspace" data-gopage="${p.id}">${esc(p.title)}<small class="m" style="margin-left:auto;color:var(--vdl-500)">${p.id}</small></a>`).join('')}</div>` : '<p class="ex-p">화면설계서 본문에서 직접 쓰이지 않습니다.</p>')
      + sec('사용 범위', '<p class="ex-p">타사 화면 캡처는 구조 참고용입니다. 시안에 그대로 쓰지 않습니다.</p>')
  }

  /* ---------- 4. Tokens ---------- */
  const isColor = v => typeof v === 'string' && /^#|^rgb|^hsl/.test(v)
  function tokenCell(t) {
    const v = resolveToken(t.value)
    const on = E.token === t.path ? 'on' : ''
    if (isColor(v)) return `<button type="button" class="ex-sw ${on}" data-token="${t.path}"><span class="ex-sw-c" style="background:${v}"></span><span class="ex-sw-n">${esc(t.path.split('.').slice(-2).join('.'))}</span><span class="m">${esc(v)}</span></button>`
    if (/radius/.test(t.path)) return `<button type="button" class="ex-sw ${on}" data-token="${t.path}"><span class="ex-sw-r" style="border-radius:${v}"></span><span class="ex-sw-n">${esc(t.path.split('.').slice(-1)[0])}</span><span class="m">${esc(v)}</span></button>`
    return `<button type="button" class="ex-sw ex-sw--text ${on}" data-token="${t.path}"><span class="ex-sw-n">${esc(t.path)}</span><span class="m">${esc(String(v)).slice(0, 60)}</span></button>`
  }
  function tokens(groupId) {
    const groups = groupId ? TOKEN_GROUPS.filter(g => g.id === groupId) : TOKEN_GROUPS
    const body = groups.map((g) => {
      const list = TOKENS.filter(g.test)
      let extra = ''
      if (g.id === 'typography') extra = `<div class="ex-paper" style="margin-top:16px">${TYPE_SCALE.map(([n, fs, lh, w, c]) => `<div class="ex-spec"><span class="ex-spec-role">${n} · ${fs}/${lh}<br>${c}</span><p style="margin:0;font-size:${fs}px;line-height:${lh}px;font-weight:${w};letter-spacing:${fs >= 22 ? '-0.02em' : '0'};color:#0a0f18">기술의 연결, 더 큰 비즈니스 가치</p></div>`).join('')}</div>`
      const sub = g.id === 'color'
        ? ['primitive.color.brand', 'primitive.color.ink', 'primitive.color.navy', 'primitive.color.sky', 'primitive.color.white', 'semantic.color', 'component'].map(pre => { const l = list.filter(t => t.path.startsWith(pre) && (pre !== 'primitive.color.white' || t.path === pre)); return l.length ? `<p class="ex-sub2">${pre}</p><div class="ex-sws">${l.map(tokenCell).join('')}</div>` : '' }).join('')
        : `<div class="ex-sws">${list.map(tokenCell).join('')}</div>`
      return `<h3 class="ex-h3">${g.label} <span class="ex-count">${list.length}</span></h3>${sub}${extra}`
    }).join('')
    canvas.innerHTML = head('4 · Design Tokens', groupId ? TOKEN_GROUPS.find(g => g.id === groupId)?.label : '디자인 토큰', '원본은 design-tokens/tokens.json입니다. 생성 CSS(tokens.generated.css)는 직접 고치지 않고 npm run tokens로 만듭니다.') + body
    drawTokenInsp()
  }
  function drawTokenInsp() {
    const t = TOKENS.find(x => x.path === E.token)
    if (!t) { insp.innerHTML = sec('토큰', '<p class="ex-p">견본을 누르면 경로 · 값 · 참조를 봅니다.</p>') + sec('규칙', '<p class="ex-p">페이지 코드에서는 팔레트(text-ink-500) 대신 시맨틱 클래스(text-muted)를 씁니다. Utilities › Semantic color 참고.</p>'); return }
    const v = resolveToken(t.value)
    insp.innerHTML = sec('Token', `${isColor(v) ? `<div style="height:96px;background:${v};border:1px solid var(--vdl-600);margin-bottom:12px"></div>` : ''}${kv([['경로', `<span class="m">${esc(t.path)}</span>`], ['값', `<span class="m">${esc(String(t.value))}</span>`], ['실제 값', `<span class="m">${esc(String(v))}</span>`], ['유형', esc(t.type || '-')]])}`)
      + `<div class="insp-sec ed-flex"><button type="button" class="vbtn vbtn--sm" data-copy="${esc(String(v))}">값 복사</button><button type="button" class="vbtn vbtn--sm" data-copy="${esc(t.path)}">경로 복사</button></div>`
  }

  /* ---------- Components ---------- */
  function componentsRoot() {
    canvas.innerHTML = head('Components', '디자인 조각', '와이어프레임 슬롯에 넣는 시각 재료입니다. 조각을 누르면 크게 보고 변형 · 톤 · 문구를 바꿉니다.')
      + `<div class="ex-dgrid">${LAB_COMPONENTS.map(d => `<a href="#explore/components/${d.id}" class="dict-card"><div class="dict-card-thumb">${thumb(newLook(d.id), 560, 315)}</div><div class="dict-card-content">
      <span class="dict-meta"><span>${esc(d.category)}</span><span>${d.variants.length} Variants · 7 Tones</span></span><h3 class="dict-title">${esc(d.name)}<small>${esc(d.nameKo)}</small></h3><p class="dict-desc">${esc(d.description)}</p>
      <div class="dict-foot"><span class="dict-ver">${esc(d.version)}</span><span class="dict-arrow">→</span></div></div></a>`).join('')}</div>`
    insp.innerHTML = sec('조각', `<p class="ex-p">${LAB_COMPONENTS.length}개 · 톤 ${LAB_TONES.length}종. 같은 레지스트리를 Nuxt판(/lab)과 함께 씁니다.</p>`)
  }
  function componentItem(id) {
    const d = labComponent(id)
    if (!d) return componentsRoot()
    if (E.comp.id !== id || !E.comp.look) { E.comp = { id, look: newLook(id), frame: E.comp.frame || 'card' } }
    const C = E.comp
    const drawPreview = () => {
      const fr = FRAMES.find(f => f.id === C.frame)
      $('#cp-frames').innerHTML = FRAMES.map(f => `<button type="button" class="vchip ${f.id === C.frame ? 'on' : ''}" data-frame="${f.id}">${f.label}</button>`).join('')
      $('#cp-stage').innerHTML = `<div class="cd-frame" style="width:${fr.w}px;height:${fr.h}px">${renderLook(C.look)}</div>`
      const cell = (look, label, on, attr) => `<button type="button" class="cd-cell ${on ? 'on' : ''}" ${attr}><div class="t">${thumb(look)}</div><span>${esc(label)}</span></button>`
      $('#cp-variants').innerHTML = d.variants.map(v => cell({ ...C.look, variant: v.id }, v.label, C.look.variant === v.id, `data-cvariant="${v.id}"`)).join('')
      $('#cp-tones').innerHTML = LAB_TONES.map(t => cell({ ...C.look, tone: t.id, grain: null }, t.label, C.look.tone === t.id, `data-ctone="${t.id}"`)).join('')
      const mine = S.presets.filter(p => p.component === id)
      $('#cp-mine-wrap').hidden = !mine.length
      $('#cp-mine').innerHTML = mine.map(p => cell(p, p.name, false, `data-cload="${p.id}"`)).join('')
      fitThumbs(canvas)
    }
    canvas.innerHTML = head(`Component · ${d.category}`, d.name, `${d.nameKo} — ${d.description}`)
      + `<p class="vhint" style="margin:-8px 0 20px">주로 쓰는 자리: ${esc(d.fits)} · ${esc(d.version)}</p>
      <div class="ed-flex" id="cp-frames" style="margin-bottom:16px"></div><div class="cd-stage" id="cp-stage"></div>
      <h3 class="ex-h3">Variants · 현재 톤</h3><div class="cd-matrix" id="cp-variants"></div>
      <h3 class="ex-h3">Tones · 현재 변형</h3><div class="cd-matrix" id="cp-tones"></div>
      <div id="cp-mine-wrap" hidden><h3 class="ex-h3">저장한 조합</h3><div class="cd-matrix" id="cp-mine"></div></div>`
    insp.innerHTML = '<div class="insp-sec"><span class="vlabel">Edit</span><div id="cp-ed"></div></div>'
      + `<div class="insp-sec ed-flex"><input class="vinput" id="cp-name" placeholder="조합 이름 (비우면 자동)" style="flex:1;min-width:140px"><button type="button" class="vbtn vbtn--accent vbtn--sm" data-act="cp-save">조합 저장</button><button type="button" class="vbtn vbtn--sm" data-act="cp-reset">초기화</button></div>
      <div class="insp-sec"><a href="#workspace" class="vbtn vbtn--sm vbtn--ghost">워크스페이스에서 슬롯에 넣기 →</a></div>`
    const redrawEd = mountEditor($('#cp-ed'), () => C.look, drawPreview)
    E.compRedraw = () => { redrawEd(); drawPreview() }
    drawPreview()
  }

  /* ---------- Utilities ---------- */
  function utilities(id) {
    const list = id ? UTILITIES.filter(u => u.id === id) : UTILITIES
    if (!list.length) return utilities()
    canvas.innerHTML = head('Utilities', id ? list[0].title : '유틸리티', id ? list[0].desc : '레이아웃 · 타이포 · 시맨틱 색 · 검토 플래그. 페이지 코드는 이 이름으로 씁니다.')
      + list.map(u => `${id ? '' : `<h3 class="ex-h3">${esc(u.title)}</h3>`}<div class="ex-table-wrap"><table class="ex-table"><tbody>${u.rows.map(([k, v]) => `<tr><td class="m" style="white-space:nowrap">${esc(k)}</td><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div>`).join('')
      + (id === 'layout' ? `<h3 class="ex-h3">1440 골격</h3><div class="ex-grid1440"><div class="g-m">112</div><div class="g-c">${Array.from({ length: 12 }, () => '<i></i>').join('')}<span>1216 · 12열(72) · 간격 32</span></div><div class="g-m">112</div></div>` : '')
    insp.innerHTML = sec('출처', '<p class="ex-p">CLAUDE.md 기술 규칙 · app/assets/css/main.css · docs/wireframe/MAIN.md §0</p>')
  }

  /* ---------- 저장한 조합 ---------- */
  function presets() {
    canvas.innerHTML = head('Draft', '저장한 조합', '컴포넌트 · 상품 이미지에서 저장한 조합입니다. 워크스페이스 슬롯의 ‘조합’ 탭에서 바로 넣습니다.')
      + (S.presets.length ? `<div class="ex-dgrid">${S.presets.map(pr => `<div class="dict-card"><div class="dict-card-thumb">${thumb(pr, 560, 315)}</div><div class="dict-card-content"><span class="dict-meta">${esc(labComponent(pr.component)?.name)} · ${esc(pr.variant)} · ${esc(pr.tone)}</span><h3 class="dict-title">${esc(pr.name)}</h3>
      <div class="dict-foot"><button type="button" class="vbtn vbtn--sm" data-edit-preset="${pr.id}">편집</button><button type="button" class="vbtn vbtn--sm vbtn--ghost" data-del-preset="${pr.id}">삭제</button></div></div></div>`).join('')}</div>` : '<p class="ex-p">아직 저장한 조합이 없습니다. Components에서 조각을 다듬고 ‘조합 저장’을 누르세요.</p>')
    insp.innerHTML = sec('공유', '<p class="ex-p">Board › JSON 복사로 배치와 조합을 함께 전달합니다.</p>')
  }

  /* ---------- 그리기 ---------- */
  function draw() {
    drawSide()
    const { group: g, item: i } = E
    if (g === 'content') i ? contentItem(i) : contentRoot()
    else if (g === 'products') i ? productItem(i) : productsRoot()
    else if (g === 'assets') i ? assetItem(i) : assetsRoot()
    else if (g === 'tokens') tokens(i)
    else if (g === 'components') i ? componentItem(i) : componentsRoot()
    else if (g === 'utilities') utilities(i)
    else if (g === 'presets') presets()
    else overview()
    fitThumbs(canvas)
    canvas.scrollTop = 0
  }

  /* ---------- 이벤트 ---------- */
  const copy = text => navigator.clipboard?.writeText(text).then(() => toast('복사했습니다'), () => toast('복사가 막힌 환경입니다'))
  document.getElementById('view-explore').addEventListener('click', (e) => {
    const tr = e.target.closest('tr[data-href]')
    if (tr && !e.target.closest('a')) { location.hash = tr.dataset.href; return }
    const gp = e.target.closest('a[data-gopage]')
    if (gp) { e.preventDefault(); goPage(gp.dataset.gopage); return }
    const t = e.target.closest('button')
    if (!t) return
    const ds = t.dataset
    if (ds.token) { E.token = ds.token; canvas.querySelectorAll('.ex-sw').forEach(b => b.classList.toggle('on', b.dataset.token === ds.token)); drawTokenInsp() }
    else if (ds.copy) copy(ds.copy)
    else if (ds.copyContent) { const c = CONTENT.find(x => x.id === ds.copyContent); copy(c.blocks.map(b => `[${b.role}] ${b.text}`).join('\n')) }
    else if (ds.frame) { E.comp.frame = ds.frame; E.compRedraw?.() }
    else if (ds.cvariant) { E.comp.look.variant = ds.cvariant; E.compRedraw?.() }
    else if (ds.ctone) { E.comp.look.tone = ds.ctone; E.comp.look.grain = null; E.compRedraw?.() }
    else if (ds.cload) { const p = S.presets.find(x => x.id === ds.cload); if (p) { E.comp.look = lookOf(p); E.compRedraw?.() } }
    else if (ds.act === 'cp-save') { savePreset($('#cp-name').value.trim(), E.comp.look); $('#cp-name').value = ''; E.compRedraw?.(); drawSide(); toast('조합 저장 — 워크스페이스 슬롯의 ‘조합’ 탭에서 넣을 수 있습니다') }
    else if (ds.act === 'cp-reset') { E.comp.look = newLook(E.comp.id); E.compRedraw?.() }
    else if (ds.prodReset) { delete S.products[ds.prodReset]; save(); draw() }
    else if (ds.prodPreset) { const p = ALL_PRODUCTS.find(x => x.id === ds.prodPreset); savePreset(`${p.name} · 상품 이미지`, lookOf(productLook(p, prodState(p)))); drawSide(); toast('상품 그래픽을 조합으로 저장했습니다') }
    else if (ds.editPreset) { const p = S.presets.find(x => x.id === ds.editPreset); if (p) { E.comp = { id: p.component, look: lookOf(p), frame: E.comp.frame || 'card' }; location.hash = `explore/components/${p.component}` } }
    else if (ds.delPreset) { S.presets = S.presets.filter(p => p.id !== ds.delPreset); save(); draw() }
  })
  canvas.addEventListener('keydown', (e) => { const tr = e.target.closest?.('tr[data-href]'); if (tr && e.key === 'Enter') location.hash = tr.dataset.href })
  window.addEventListener('resize', () => { if (!document.getElementById('view-explore').hidden) scalePI() })

  return {
    show(parts) {
      const [g = 'overview', i = ''] = parts
      if (g === 'components' && E.comp.id !== i) E.comp.look = (E.comp.id === i) ? E.comp.look : null
      E.group = g; E.item = decodeURIComponent(i)
      draw()
    },
    refresh() { if (!document.getElementById('view-explore').hidden) draw() }
  }
}
