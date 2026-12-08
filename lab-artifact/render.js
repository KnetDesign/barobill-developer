/**
 * 디자인 조각 렌더러 (claude.ai 링크판 · 프레임워크 없는 HTML 문자열)
 * Nuxt판 app/components/lab/design/*.vue 와 같은 마크업·클래스 → 같은 CSS(design-components.css)를 공유한다.
 */
import { LAB_ICONS, labDefaults, labToneGrain, splitList } from '../app/utils/lab-registry'

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const icon = n => `<svg class="bbl-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LAB_ICONS[n] ?? LAB_ICONS.check}</svg>`
const title = p => (p.showTitle ? `<p class="bbl-title">${esc(p.title)}</p>` : '')
const pad2 = i => String(i + 1).padStart(2, '0')

const R = {
  'stat-ring'(v, p) {
    const pct = Math.max(0, Math.min(100, Number(p.percent) || 0))
    const C = 2 * Math.PI * 70
    const dash = `${(C * pct) / 100} ${C}`
    const val = `${esc(p.value)}<small>${esc(p.unit)}</small>`
    if (v === 'pie') {
      const r = 80, cx = 100, cy = 100, start = -90 + (100 - pct) * 3.6, end = 270
      const rad = a => (a * Math.PI) / 180
      const x1 = cx + r * Math.cos(rad(start)), y1 = cy + r * Math.sin(rad(start))
      const x2 = cx + r * Math.cos(rad(end)), y2 = cy + r * Math.sin(rad(end))
      const d = `M${cx},${cy} L${x1.toFixed(2)},${y1.toFixed(2)} A${r},${r} 0 ${end - start > 180 ? 1 : 0} 1 ${x2.toFixed(2)},${y2.toFixed(2)} Z`
      return `<div class="sr">${title(p)}<p class="sr-label sr-label--top">${esc(p.label)}</p>
        <svg class="sr-pie" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="99" class="sr-halo"/><path d="${d}" class="sr-pie-fill"/></svg>
        <p class="sr-value sr-value--pie">${val}</p><p class="sr-note sr-note--bl">${esc(p.note)}</p></div>`
    }
    if (v === 'center') {
      return `<div class="sr">${title(p)}<div class="sr-center"><div class="sr-ring-c">
        <svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="70" class="sr-track"/><circle cx="100" cy="100" r="70" class="sr-arc" stroke-dasharray="${dash}" transform="rotate(-90 100 100)"/></svg>
        <p class="sr-value sr-value--c">${val}</p></div><p class="sr-foot">${esc(p.label)} <small>· ${esc(p.note)}</small></p></div></div>`
    }
    return `<div class="sr">${title(p)}<p class="sr-value sr-value--corner">${val}</p><p class="sr-label">${esc(p.label)}</p>
      <svg class="sr-ring" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="99" class="sr-halo"/><circle cx="100" cy="100" r="70" class="sr-track"/>
      <circle cx="100" cy="100" r="70" class="sr-arc" stroke-dasharray="${dash}" transform="rotate(-90 100 100)"/><circle cx="100" cy="100" r="47" class="sr-core"/></svg>
      <p class="sr-note sr-note--br">${esc(p.note)}</p></div>`
  },
  'integration-stack'(v, p) {
    const hi = String(p.highlight ?? '').trim()
    const lines = [[['s', 30], ['l', 22]], [['l', 52, 1]], [['m', 15, 1], ['l', 30]], [['l', 50, 1]], [['s', 26, 2], ['l', 16]], [['l', 34, 2]], [['m', 12, 1]], [['l', 40, 1], ['m', 10]]]
    const chips = splitList(p.items).map(it => `<span class="is-chip${it === hi ? ' is-chip--hi' : ''}">${esc(it)}</span>`).join('')
    const extras = splitList(p.extras)
    const win = lines.map(row => `<div class="is-line">${row.map((s, j) => `<b class="k-${s[0]}" style="width:${s[1]}%${j === 0 && s[2] ? `;margin-left:${s[2] * 8}%` : ''}"></b>`).join('')}</div>`).join('')
    return `<div class="is">${title(p)}<div class="is-body"><div class="is-col"><div class="is-row"><div class="is-chips">${chips}</div><span class="is-conn"></span></div>
      ${extras.length ? `<div class="is-extra">${extras.map(e => `<span>${esc(e)}</span>`).join('')}</div>` : ''}</div>
      <div class="is-win"><div class="is-dots"><i></i><i></i><i></i></div>${win}</div></div></div>`
  },
  'cost-bars'(v, p) {
    const names = [String(p.me), ...splitList(p.rivals)]
    const lens = splitList(p.lengths).map(Number)
    const rows = names.map((n, i) => {
      const len = Math.max(6, Math.min(100, lens[i] ?? 100)), me = i === 0
      const extra = me && v !== 'chips' ? `<em class="cb-val">${esc(p.meValue)}</em>` : me ? `<span class="cb-chips">${splitList(p.chips).map(c => `<i>${esc(c)}</i>`).join('')}</span>` : ''
      return `<div class="cb-row${me ? ' cb-row--me' : ''}"><b class="cb-name">${esc(n)}</b><div class="cb-track"><span class="cb-bar" style="width:${len}%"></span>${extra}</div></div>`
    }).join('')
    return `<div class="cb">${title(p)}<div class="cb-panel">${v !== 'chips' ? `<p class="cb-cap">${esc(p.caption)}</p>` : ''}<div class="cb-rows">${rows}</div></div></div>`
  },
  'code-window'(v, p) {
    const KW = /\b(var|const|let|new|await|return|function|public|class|import|from|using|if|else|true|false|null)\b/g
    const code = String(p.code ?? '').split('\n').map((line, i) => {
      const ci = line.indexOf('//')
      const c = ci >= 0 ? line.slice(0, ci) : line, cm = ci >= 0 ? line.slice(ci) : ''
      let h = esc(c).replace(/(&quot;[^&]*?&quot;|&#39;[^&]*?&#39;)/g, '<span class="t-s">$1</span>').replace(KW, '<span class="t-k">$1</span>').replace(/\b(\d+)\b/g, '<span class="t-n">$1</span>')
      if (cm) h += `<span class="t-c">${esc(cm)}</span>`
      return `<li><span class="cw-ln">${i + 1}</span><code>${h || '&nbsp;'}</code></li>`
    }).join('')
    const tabs = splitList(p.tabs).map((t, i) => `<span class="cw-tab${i === 0 ? ' on' : ''}">${esc(t)}</span>`).join('')
    return `<div class="cw">${p.showTitle && v !== 'full' ? `<p class="bbl-title">${esc(p.title)}</p>` : ''}<div class="cw-win"><div class="cw-head"><span class="cw-dots"><i></i><i></i><i></i></span>${tabs}<span class="cw-file">${esc(p.file)}</span></div>
      <ol class="cw-code">${code}</ol><span class="cw-badge">샘플</span></div></div>`
  },
  'step-flow'(v, p) {
    const active = Math.max(1, Number(p.active) || 1)
    const steps = splitList(p.steps).map((s, i) => `<li class="sf-step${i + 1 < active ? ' done' : ''}${i + 1 === active ? ' on' : ''}"><span class="sf-no">${pad2(i)}</span><span class="sf-tx">${esc(s)}</span></li>`).join('')
    return `<div class="sf">${title(p)}<ol class="sf-list">${steps}</ol></div>`
  },
  'metric-grid'(v, p) {
    const items = String(p.metrics ?? '').split('\n').map(l => l.split('|')).filter(x => x[0]?.trim())
      .map(([a, b]) => `<div class="mg-item"><b>${esc(a.trim())}</b><span>${esc((b ?? '').trim())}</span></div>`).join('')
    return `<div class="mg">${title(p)}<div class="mg-grid">${items}</div></div>`
  },
  'proof-card'(v, p) {
    return `<div class="pc"><div class="pc-in"><span class="pc-ico">${icon(p.icon)}</span><b class="pc-t">${esc(p.title)}</b><p class="pc-d">${esc(p.desc)}</p>${p.chip ? `<span class="pc-k">${esc(p.chip)}</span>` : ''}</div></div>`
  },
  'product-card'(v, p) {
    return `<div class="pd"><div class="pd-in"><span class="pd-ico">${icon(p.icon)}</span><span class="pd-cat">${esc(p.category)}</span><b class="pd-name">${esc(p.name)}</b>
      <p class="pd-desc">${esc(p.desc)}</p><span class="pd-tags">${splitList(p.tags).map(t => `<i>${esc(t)}</i>`).join('')}</span><span class="pd-arrow">→</span></div></div>`
  },
  'monitor-bars'(v, p) {
    if (v === 'flow') {
      const flow = String(p.flow ?? '').split('→').map(s => s.trim()).filter(Boolean)
      return `<div class="mb">${title(p)}<ol class="mb-flow">${flow.map((f, i) => `<li${i === 0 ? ' class="on"' : ''}><span>${pad2(i)}</span>${esc(f)}</li>`).join('')}</ol></div>`
    }
    const bars = Array.from({ length: 40 }, (_, i) => {
      const h = Math.min(96, 38 + Math.round(Math.abs(Math.sin(i * 1.7) * 34 + Math.cos(i * 0.6) * 18)))
      return `<i${i === 27 ? ' class="warn"' : ''} style="height:${h}%"></i>`
    }).join('')
    return `<div class="mb">${title(p)}<div class="mb-chart"><span class="mb-live"><i></i>LIVE</span><div class="mb-bars">${bars}</div><p class="mb-cap">${esc(p.caption)}</p></div></div>`
  },
  'node-hub'(v, p) {
    const nodes = splitList(p.nodes)
    if (v === 'lanes') {
      return `<div class="nh">${title(p)}<div class="nh-lanes"><ul class="nh-side">${splitList(p.left).map(l => `<li>${esc(l)}</li>`).join('')}</ul><span class="nh-wire"></span>
        <b class="nh-core">${esc(p.center)}</b><span class="nh-wire"></span><ul class="nh-side nh-side--r">${nodes.map(n => `<li>${esc(n)}</li>`).join('')}</ul></div></div>`
    }
    const pos = nodes.map((n, i) => {
      const a = (-90 + (360 / nodes.length) * i) * Math.PI / 180
      return { n, x: 50 + Math.cos(a) * 36, y: 50 + Math.sin(a) * 34 }
    })
    return `<div class="nh">${title(p)}<div class="nh-radial"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${pos.map(q => `<line x1="50" y1="50" x2="${q.x}" y2="${q.y}"/>`).join('')}</svg>
      <span class="nh-orbit"></span><b class="nh-core">${esc(p.center)}</b>${pos.map(q => `<span class="nh-node" style="left:${q.x}%;top:${q.y}%">${esc(q.n)}</span>`).join('')}</div></div>`
  },
  'surface'(v, p) {
    return `<div class="sfc">${v === 'glow' ? '<span class="sfc-glow"></span>' : ''}${p.showTitle && v !== 'plain' ? `<p class="bbl-title">${esc(p.title)}</p>` : ''}${v === 'title' ? `<p class="sfc-text">${esc(p.text)}</p>` : ''}</div>`
  }
}

export function renderLook(look) {
  const p = { ...labDefaults(look.component), ...(look.values || {}) }
  const grain = look.grain ?? labToneGrain(look.tone)
  const inner = R[look.component] ? R[look.component](look.variant, p) : `<div class="bbl-missing">알 수 없는 조각</div>`
  return `<div class="bbl" data-c="${esc(look.component)}" data-v="${esc(look.variant)}" data-tone="${esc(look.tone)}" data-grain="${grain ? 1 : 0}" style="--bbl-r:${Number(look.radius) || 0}px">${inner}</div>`
}

/* 축소 미리보기: 기준 크기로 렌더 → 상자에 맞춰 축소 */
export function thumb(look, bw = 384, bh = 320) {
  return `<div class="lab-thumb" data-bw="${bw}" data-bh="${bh}"><div class="lab-thumb-in" style="width:${bw}px;height:${bh}px;opacity:0">${renderLook(look)}</div></div>`
}
const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver((entries) => {
  for (const e of entries) fitOne(e.target)
}) : null
function fitOne(el) {
  const bw = +el.dataset.bw, bh = +el.dataset.bh, w = el.clientWidth, h = el.clientHeight || Infinity
  const s = w ? Math.min(w / bw, h / bh) : 0
  const inn = el.firstElementChild
  if (inn) { inn.style.transform = `translate(-50%,-50%) scale(${s})`; inn.style.opacity = s ? 1 : 0 }
}
export function fitThumbs(root) {
  root.querySelectorAll('.lab-thumb').forEach((el) => { if (!el.__fit) { el.__fit = 1; ro?.observe(el) } fitOne(el) })
}
