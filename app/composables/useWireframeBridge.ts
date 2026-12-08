/**
 * 와이어프레임 iframe ↔ Design Lab 연결
 * - 원본 HTML(docs/wireframe/source.html)은 그대로 띄우고, 같은 출처 iframe의 DOM에 조각을 얹는다.
 * - 슬롯 선택: 선택 모드(또는 Alt+클릭)에서 .mc · .ph · .card … 를 고른다. 원본 상호작용은 탐색 모드에서 그대로.
 * - 조각은 슬롯 안 shadow DOM에 마운트 → 와이어프레임 CSS와 서로 간섭하지 않고, 슬롯 크기·위치는 원본 그대로.
 */
import { createApp, h, type App, type Ref } from 'vue'
import LabDesignRender from '~/components/lab/LabDesignRender.vue'
import { useLabStore } from '~/composables/useLabStore'

export interface WfSlot {
  key: string
  pageId: string
  pageTitle: string
  section: string
  label: string
  fingerprint: string
  size: string
}
export interface WfPage { id: string, title: string, url: string, sections: { name: string, index: number }[] }

const CANDIDATES = '.mc, .ph, .card, .rs-pr, .rs-bm, .step, .rimg, .slot, .band'
const IFRAME_CSS = `
html.bbl-pick .sec > .body, html.bbl-pick .sec > .body * { cursor: crosshair !important; }
.bbl-hover { outline: 2px dashed #3b72ff !important; outline-offset: -2px !important; }
.bbl-sel { outline: 3px solid #ff5a36 !important; outline-offset: 1px !important; }
.bbl-rel { position: relative !important; }
.bbl-ib { display: inline-block !important; }
html:not(.bbl-wire) .bbl-host { color: transparent !important; background: none !important; border-color: transparent !important; box-shadow: none !important; }
html:not(.bbl-wire) .bbl-host > :not(.bbl-mount) { visibility: hidden !important; }
html:not(.bbl-wire) .bbl-host::before, html:not(.bbl-wire) .bbl-host::after { visibility: hidden !important; }
html.bbl-wire .bbl-mount { display: none !important; }
.bbl-mount { position: absolute; inset: 0; z-index: 3; display: block; }
`

export function useWireframeBridge(frame: Ref<HTMLIFrameElement | undefined>) {
  const lab = useLabStore()
  const ready = ref(false)
  const pages = ref<WfPage[]>([])
  const currentPage = ref('')
  const pick = ref(false)
  const view = ref<'design' | 'wire'>('design')
  const selected = ref<WfSlot | null>(null)
  const missing = ref<string[]>([])
  const stale = ref<string[]>([])
  const natural = ref({ w: 1828, h: 1000 })

  let doc: Document | null = null
  let hoverEl: HTMLElement | null = null
  const mounts = new Map<string, { app: App, host: HTMLElement, el: HTMLElement }>()

  /* ---------- DOM 경로 ---------- */
  const kids = (n: Element) => Array.from(n.children).filter(c => !c.classList.contains('bbl-mount'))
  function pathOf(el: Element): string | null {
    const page = el.closest('.page')
    if (!page?.id) return null
    const idx: number[] = []
    let n: Element | null = el
    while (n && n !== page) {
      const p: Element | null = n.parentElement
      if (!p) return null
      idx.unshift(kids(p).indexOf(n))
      n = p
    }
    return `${page.id}:${idx.join('.')}`
  }
  function resolve(key: string): HTMLElement | null {
    if (!doc) return null
    const [pid, path = ''] = key.split(':')
    let n: Element | null = doc.getElementById(pid!)
    if (!n) return null
    for (const i of path.split('.').filter(Boolean).map(Number)) {
      n = kids(n)[i] ?? null
      if (!n) return null
    }
    return n as HTMLElement
  }
  function fingerprintOf(el: Element) {
    const cls = Array.from(el.classList).filter(c => !c.startsWith('bbl-')).sort().join('.')
    const txt = Array.from(el.childNodes).filter(n => !(n instanceof Element && n.classList.contains('bbl-mount')))
      .map(n => n.textContent ?? '').join(' ').replace(/\s+/g, ' ').trim().slice(0, 24)
    return `${el.tagName.toLowerCase()}.${cls}|${txt}`
  }
  function describe(el: HTMLElement): WfSlot | null {
    const key = pathOf(el)
    if (!key) return null
    const page = el.closest('.page')!
    const r = el.getBoundingClientRect()
    const cls = Array.from(el.classList).filter(c => !c.startsWith('bbl-'))
    const dim = el.getAttribute('data-dim')
    const text = (el.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 28)
    return {
      key,
      pageId: page.id,
      pageTitle: (page.querySelector('.page-title h2')?.textContent ?? page.id).replace(/\s+/g, ' ').trim(),
      section: (el.closest('.sec')?.querySelector('.sec-name')?.textContent ?? '').replace(/\s+/g, ' ').trim(),
      label: `${cls.length ? `.${cls.join('.')}` : el.tagName.toLowerCase()}${dim ? ` · ${dim}` : text ? ` · “${text}”` : ''}`,
      fingerprint: fingerprintOf(el),
      size: `${Math.round(r.width)}×${Math.round(r.height)}`
    }
  }

  /* ---------- 슬롯 후보 ---------- */
  /** 후보 바로 바깥 후보가 거의 같은 크기면(≤1.6배) 바깥을 고른다 — 예: .mc 안의 .ph → .mc */
  function preferOuter(c: HTMLElement): HTMLElement {
    let cur = c
    for (let i = 0; i < 3; i++) {
      const up = cur.parentElement?.closest(CANDIDATES) as HTMLElement | null
      if (!up || !up.closest('.sec > .body') || up.matches('.rs-bm, .band')) break
      const a = cur.getBoundingClientRect(), b = up.getBoundingClientRect()
      if (b.width * b.height > a.width * a.height * 1.6) break
      cur = up
    }
    return cur
  }
  function findTarget(t: EventTarget | null, deepest = false): HTMLElement | null {
    if (!t || (t as Node).nodeType !== 1) return null
    const node = t as Element
    if (!node.closest('.sec > .body')) return null
    const mount = node.closest('.bbl-mount')
    if (mount?.parentElement) return mount.parentElement
    const c = node.closest(CANDIDATES) as HTMLElement | null
    if (c && c.closest('.sec > .body')) {
      const r = c.getBoundingClientRect()
      if (r.width >= 48 && r.height >= 32) return deepest ? c : preferOuter(c)
    }
    let el: HTMLElement | null = node as HTMLElement
    while (el && !el.classList.contains('body')) {
      const r = el.getBoundingClientRect()
      if (r.width >= 64 && r.height >= 40) return el
      el = el.parentElement
    }
    return null
  }
  function setHover(el: HTMLElement | null) {
    if (hoverEl === el) return
    hoverEl?.classList.remove('bbl-hover')
    hoverEl = el
    hoverEl?.classList.add('bbl-hover')
  }
  function selectEl(el: HTMLElement | null) {
    doc?.querySelectorAll('.bbl-sel').forEach(n => n.classList.remove('bbl-sel'))
    if (!el) { selected.value = null; return }
    el.classList.add('bbl-sel')
    selected.value = describe(el)
  }
  function selectKey(key: string, scroll = true) {
    const el = resolve(key)
    if (!el) return false
    selectEl(el)
    if (scroll) el.scrollIntoView({ block: 'center', behavior: 'smooth' })
    return true
  }
  function selectParent() {
    if (!selected.value) return
    const el = resolve(selected.value.key)
    const p = el?.parentElement
    if (p && !p.classList.contains('body') && p.closest('.sec > .body')) selectEl(p)
  }
  function clearSelection() { selectEl(null) }

  /* ---------- 마운트 ---------- */
  function mount(key: string) {
    if (!doc || mounts.has(key)) return
    const a = lab.state.assignments[key]
    const host = resolve(key)
    if (!a || !host) { if (!missing.value.includes(key)) missing.value.push(key); return }
    if (fingerprintOf(host) !== a.fingerprint && !stale.value.includes(key)) stale.value.push(key)
    const cs = doc.defaultView!.getComputedStyle(host)
    host.classList.add('bbl-host')
    if (cs.position === 'static') host.classList.add('bbl-rel')
    if (cs.display === 'inline') host.classList.add('bbl-ib')
    const el = doc.createElement('div')
    el.className = 'bbl-mount'
    host.appendChild(el)
    const root = el.attachShadow({ mode: 'open' })
    const link = doc.createElement('link')
    link.rel = 'stylesheet'
    link.href = '/lab/design-components.css'
    root.appendChild(link)
    const box = doc.createElement('div')
    box.style.cssText = 'position:absolute;inset:0'
    root.appendChild(box)
    const app = createApp({
      render: () => {
        const cur = lab.state.assignments[key]
        return cur ? h(LabDesignRender, { component: cur.component, variant: cur.variant, tone: cur.tone, grain: cur.grain, radius: cur.radius, values: cur.values }) : null
      }
    })
    app.mount(box)
    mounts.set(key, { app, host, el })
  }
  function unmount(key: string) {
    const m = mounts.get(key)
    if (!m) return
    m.app.unmount()
    m.el.remove()
    m.host.classList.remove('bbl-host', 'bbl-rel', 'bbl-ib')
    mounts.delete(key)
  }
  function sync() {
    if (!doc) return
    const keys = new Set(Object.keys(lab.state.assignments))
    for (const k of [...mounts.keys()]) if (!keys.has(k)) unmount(k)
    missing.value = missing.value.filter(k => keys.has(k) && !mounts.has(k))
    stale.value = stale.value.filter(k => keys.has(k))
    for (const k of keys) mount(k)
  }
  watch(() => Object.keys(lab.state.assignments).join('|'), sync)

  /* ---------- 모드 ---------- */
  watch(pick, (v) => {
    doc?.documentElement.classList.toggle('bbl-pick', v)
    if (!v) setHover(null)
  })
  watch(view, v => doc?.documentElement.classList.toggle('bbl-wire', v === 'wire'))

  /* ---------- 페이지 목록 · 스크롤 추적 ---------- */
  function collectPages() {
    if (!doc) return
    pages.value = Array.from(doc.querySelectorAll<HTMLElement>('.page')).filter(p => p.id).map(p => ({
      id: p.id,
      title: (p.querySelector('.page-title h2')?.textContent ?? p.id).replace(/\s+/g, ' ').trim(),
      url: (p.querySelector('.page-title .url')?.textContent ?? '').trim(),
      sections: Array.from(p.querySelectorAll('.sec')).map((s, index) => ({ name: (s.querySelector('.sec-name')?.textContent ?? '').replace(/\s+/g, ' ').trim(), index }))
    }))
  }
  function trackScroll() {
    if (!doc) return
    let cur = pages.value[0]?.id ?? ''
    for (const p of pages.value) {
      const el = doc.getElementById(p.id)
      if (el && el.getBoundingClientRect().top < 160) cur = p.id
    }
    currentPage.value = cur
  }
  function goPage(id: string, section?: number) {
    if (!doc) return
    const page = doc.getElementById(id)
    const target = section != null ? page?.querySelectorAll('.sec')[section] : page
    target?.scrollIntoView({ block: 'start' })
  }
  function measure() {
    if (!doc) return
    natural.value = { w: Math.max(doc.documentElement.scrollWidth, 1024), h: doc.documentElement.scrollHeight }
  }

  /* ---------- 로드 ---------- */
  function onLoad() {
    const f = frame.value
    doc = f?.contentDocument ?? null
    if (!doc) return
    const style = doc.createElement('style')
    style.textContent = IFRAME_CSS
    doc.head.appendChild(style)
    const fonts = doc.createElement('link')
    fonts.rel = 'stylesheet'
    fonts.href = '/lab/fonts.css'
    doc.head.appendChild(fonts)

    doc.addEventListener('mouseover', (e) => { if (pick.value) setHover(findTarget(e.target, (e as MouseEvent).shiftKey)) }, true)
    doc.addEventListener('mouseleave', () => setHover(null))
    doc.addEventListener('click', (e) => {
      if (!pick.value && !e.altKey) return
      const t = findTarget(e.target, e.shiftKey)
      if (!t) return
      e.preventDefault()
      e.stopPropagation()
      e.stopImmediatePropagation()
      selectEl(t)
    }, true)
    doc.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { pick.value = false; clearSelection() }
      if (e.key.toLowerCase() === 's' && !(e.target as HTMLElement)?.closest?.('input,textarea')) pick.value = !pick.value
    })
    doc.defaultView?.addEventListener('scroll', trackScroll, { passive: true })
    const RO = doc.defaultView?.ResizeObserver
    if (RO) new RO(() => measure()).observe(doc.documentElement)

    doc.documentElement.classList.toggle('bbl-pick', pick.value)
    doc.documentElement.classList.toggle('bbl-wire', view.value === 'wire')
    mounts.clear()
    missing.value = []
    stale.value = []
    collectPages()
    measure()
    sync()
    trackScroll()
    ready.value = true
  }

  const countByPage = computed(() => {
    const m: Record<string, number> = {}
    for (const a of Object.values(lab.state.assignments)) m[a.pageId] = (m[a.pageId] ?? 0) + 1
    return m
  })

  return { ready, pages, currentPage, pick, view, selected, missing, stale, natural, countByPage, onLoad, goPage, selectKey, selectParent, clearSelection, resolve }
}
