/**
 * dev2 문서 마크다운(가이드 .md · 함수 .md)을 화면으로 바꾸는 작은 변환기.
 * 쓰는 문법만 지원: 제목 · 인용(요약) · 문단 · 굵게 · 코드 · 링크 · 목록(1단 중첩) · 표.
 */
export interface TocItem { id: string, label: string }

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
export const headingId = (s: string) => s.trim().replace(/[`*]/g, '').replace(/\s+/g, '-')

/** dev2 경로를 이 사이트 경로로 */
export function mapHref(href: string) {
  if (href.startsWith('/cs/notice')) return '/support/notices'
  if (href.startsWith('/cs/')) return '/support/contact'
  if (href === '/docs/guides/mcp-server') return '/docs/guides/ai-tools'
  return href.replace(/\.md$/, '')
}

export function inline(s: string) {
  const codes: string[] = []
  let out = s.replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return `\u0000${codes.length - 1}\u0000` })
  out = esc(out)
  out = out.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, h) => {
    const href = mapHref(h)
    const ext = /^https?:/.test(href)
    return `<a href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`
  })
  return out.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codes[+i]!)}</code>`)
}

export function renderMarkdown(md: string) {
  const lines = md.replace(/\r/g, '').split('\n')
  let title = ''
  let lead = ''
  const toc: TocItem[] = []
  const html: string[] = []
  let i = 0
  while (i < lines.length) {
    const l = lines[i]!
    if (!l.trim()) { i++; continue }
    if (l.startsWith('# ')) { title = l.slice(2).trim(); i++; continue }
    if (l.startsWith('> ')) { lead = l.slice(2).trim(); i++; continue }
    if (l.startsWith('## ')) {
      const t = l.slice(3).trim(); const id = headingId(t); toc.push({ id, label: t.replace(/`/g, '') })
      html.push(`<h2 id="${id}">${inline(t)}</h2>`); i++; continue
    }
    if (l.startsWith('### ')) { const t = l.slice(4).trim(); html.push(`<h3 id="${headingId(t)}">${inline(t)}</h3>`); i++; continue }
    if (/^\*\*[^*]+\*\*$/.test(l.trim())) { html.push(`<p class="md-label">${esc(l.trim().slice(2, -2))}</p>`); i++; continue }
    if (l.startsWith('|')) {
      const rows: string[][] = []
      while (i < lines.length && lines[i]!.startsWith('|')) {
        const r = lines[i]!.trim().slice(1, -1).split('|').map(c => c.trim())
        if (!r.every(c => /^-+$/.test(c))) rows.push(r)
        i++
      }
      const [head, ...body] = rows
      html.push(`<div class="md-table"><table><thead><tr>${head!.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`)
      continue
    }
    if (/^\s*- /.test(l)) {
      const items: string[] = []
      while (i < lines.length && /^\s*- /.test(lines[i]!)) {
        const cur = lines[i]!
        if (/^\s{2,}- /.test(cur) && items.length) items[items.length - 1] += `<ul><li>${inline(cur.replace(/^\s*- /, ''))}</li></ul>`
        else items.push(inline(cur.replace(/^\s*- /, '')))
        i++
      }
      html.push(`<ul>${items.map(t => `<li>${t.replace(/<\/ul><ul>/g, '')}</li>`).join('')}</ul>`)
      continue
    }
    const para: string[] = []
    while (i < lines.length && lines[i]!.trim() && !/^(#|>|\||\s*- )/.test(lines[i]!) && !/^\*\*[^*]+\*\*$/.test(lines[i]!.trim())) { para.push(lines[i]!.trim()); i++ }
    if (para.length) {
      const only = para.length === 1 && /^\[[^\]]+\]\([^)]+\)$/.test(para[0]!)
      html.push(only ? `<p class="md-more">${inline(para[0]!)}</p>` : `<p>${inline(para.join(' '))}</p>`)
    } else i++
  }
  return { title, lead, toc, html: html.join('\n') }
}

/* ---------- 함수 명세(.md) → 구조 ---------- */
export interface Param { name: string, path: string, type: string, required: string, desc: string, enums: { value: string, label: string }[], children: Param[] }
export interface SpecSection { title: string, id: string, params: Param[] }
export interface Spec { title: string, method?: string, url?: string, soapUrl?: string, soapFn?: string, sections: SpecSection[] }

const strip = (s: string) => s.replace(/^`|`$/g, '')

function splitEnums(desc: string) {
  const m = desc.match(/값: (.+?)(?:\.\s*$|$)/)
  if (!m) return { desc, enums: [] as Param['enums'] }
  const enums = [...m[1]!.matchAll(/`([^`]+)`\s*([^,`]*)/g)].map(x => ({ value: x[1]!, label: x[2]!.trim().replace(/,$/, '') }))
  return { desc: desc.slice(0, m.index).trim(), enums }
}

export function parseSpec(md: string): Spec {
  const lines = md.replace(/\r/g, '').split('\n')
  const spec: Spec = { title: '', sections: [] }
  let sec: SpecSection | null = null
  const flat: Param[] = []
  const flush = () => {
    if (!sec) return
    const byPath = new Map<string, Param>()
    for (const p of flat) {
      byPath.set(p.path, p)
      const parent = p.path.includes('.') ? byPath.get(p.path.slice(0, p.path.lastIndexOf('.'))) : undefined
      if (parent) parent.children.push(p)
      else sec.params.push(p)
    }
    flat.length = 0
  }
  for (const l of lines) {
    if (l.startsWith('# ')) spec.title = l.slice(2).trim()
    else if (/^`(GET|POST|PUT|DELETE|PATCH) /.test(l)) { const [m, u] = strip(l.trim()).split(' '); spec.method = m; spec.url = u }
    else if (l.startsWith('- 주소:')) spec.soapUrl = strip(l.replace('- 주소:', '').trim())
    else if (l.startsWith('- 함수:')) spec.soapFn = strip(l.replace('- 함수:', '').trim())
    else if (l.startsWith('## ')) { flush(); const t = l.slice(3).trim(); sec = { title: t, id: headingId(t.replace(/\s*\(.*\)/, '')), params: [] }; spec.sections.push(sec) }
    else if (l.startsWith('| `') && sec) {
      const c = l.trim().slice(1, -1).split('|').map(x => x.trim())
      const path = strip(c[0]!)
      const { desc, enums } = splitEnums(c[3] ?? '')
      flat.push({ path, name: path.split('.').pop()!, type: c[1]!, required: c[2]!, desc, enums, children: [] })
    }
  }
  flush()
  spec.sections = spec.sections.filter(s => s.params.length)
  return spec
}
