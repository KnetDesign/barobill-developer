#!/usr/bin/env node
/**
 * BAROBILL Graphic Kit 내보내기
 *   node graphics/scripts/export.mjs            → graphics/src/*.html 전부
 *   node graphics/scripts/export.mjs docs-ai    → 지정한 것만
 *
 * 그래픽 1개당 graphics/out/<name>/ 에 생성:
 *   <name>.png      1x, 투명 배경
 *   <name>@2x.png   2x(레티나), 투명 배경
 *   <name>.svg      Figma 편집용(텍스트=텍스트 레이어, 그림자=Figma Drop shadow 형식, 레이어명=data-layer)
 *   <name>.html     모션·코딩용 단독 HTML(kit CSS 인라인, 폰트는 설치된 Pretendard/JetBrains Mono 사용)
 * 마지막에 SVG를 다시 렌더링해 PNG와 픽셀 비교한 일치율을 출력한다(변환 손실 검증).
 */
import { createRequire } from 'node:module'
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs'
import { join, dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

// playwright는 저장소 의존성이 아니라 환경에 설치된 것을 쓴다(scripts/qa/smoke.cjs와 동일)
const { chromium } = createRequire(import.meta.url)('playwright')

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const SRC = join(ROOT, 'src')
const OUT = join(ROOT, 'out')
const names = process.argv.slice(2).length
  ? process.argv.slice(2)
  : readdirSync(SRC).filter(f => f.endsWith('.html')).map(f => f.replace(/\.html$/, ''))

/* ---------------- 브라우저 안에서 실행되는 DOM → SVG 변환기 ---------------- */
function domToSvg(root) {
  const R = root.getBoundingClientRect()
  const W = Math.round(R.width), H = Math.round(R.height)
  const defs = []
  let uid = 0
  const n = v => Math.round(v * 100) / 100
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  const px = v => parseFloat(v) || 0

  function color(c) {
    const m = c && c.match(/rgba?\(([^)]+)\)/)
    if (!m) return null
    const [r, g, b, a = 1] = m[1].split(/[ ,/]+/).filter(Boolean).map(Number)
    if (a === 0) return null
    const hex = '#' + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase()
    return { hex, a: Math.round(a * 1000) / 1000 }
  }
  const paint = (attr, c) => c.a < 1 ? `${attr}="${c.hex}" ${attr}-opacity="${c.a}"` : `${attr}="${c.hex}"`

  function shapeD(x, y, w, h, rr) {
    const [tl, tr, br, bl] = rr.map(r => Math.min(r, w / 2, h / 2))
    if (tl === tr && tr === br && br === bl) return null
    return `M${n(x + tl)} ${n(y)}H${n(x + w - tr)}${tr ? `A${n(tr)} ${n(tr)} 0 0 1 ${n(x + w)} ${n(y + tr)}` : ''}V${n(y + h - br)}${br ? `A${n(br)} ${n(br)} 0 0 1 ${n(x + w - br)} ${n(y + h)}` : ''}H${n(x + bl)}${bl ? `A${n(bl)} ${n(bl)} 0 0 1 ${n(x)} ${n(y + h - bl)}` : ''}V${n(y + tl)}${tl ? `A${n(tl)} ${n(tl)} 0 0 1 ${n(x + tl)} ${n(y)}` : ''}Z`
  }
  function shape(x, y, w, h, rr, attrs) {
    const d = shapeD(x, y, w, h, rr)
    if (d) return `<path d="${d}" ${attrs}/>`
    const r = Math.min(rr[0], w / 2, h / 2)
    return `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${r ? ` rx="${n(r)}"` : ''} ${attrs}/>`
  }

  function parseShadows(s) {
    if (!s || s === 'none') return []
    return s.split(/,(?![^(]*\))/).map(part => {
      if (/inset/.test(part)) return null
      const c = part.match(/rgba?\([^)]+\)/)?.[0]
      const nums = part.replace(/rgba?\([^)]+\)/, '').trim().split(/\s+/).map(px)
      const [x = 0, y = 0, blur = 0, spread = 0] = nums
      return { c: color(c), x, y, blur, spread }
    }).filter(s => s && s.c)
  }
  // Figma "Drop shadow" export와 같은 필터 구조 → Figma가 그림자 효과로 다시 인식
  function shadowFilter(sh, box) {
    const id = `shadow_${++uid}`
    const pad = Math.max(...sh.map(s => s.blur * 1.5 + Math.abs(s.spread) + Math.max(Math.abs(s.x), Math.abs(s.y))))
    let f = `<filter id="${id}" x="${n(box.x - pad)}" y="${n(box.y - pad)}" width="${n(box.w + pad * 2)}" height="${n(box.h + pad * 2)}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">`
    f += `<feFlood flood-opacity="0" result="BackgroundImageFix"/>`
    let prev = 'BackgroundImageFix'
    sh.forEach((s, i) => {
      const k = i + 1
      f += `<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>`
      if (s.spread) f += `<feMorphology radius="${n(Math.abs(s.spread))}" operator="${s.spread < 0 ? 'erode' : 'dilate'}" in="SourceAlpha" result="effect${k}_dropShadow"/>`
      f += `<feOffset dx="${n(s.x)}" dy="${n(s.y)}"/>`
      if (s.blur) f += `<feGaussianBlur stdDeviation="${n(s.blur / 2)}"/>`
      f += `<feComposite in2="hardAlpha" operator="out"/>`
      const hx = s.c.hex
      const [r, g, b] = [1, 3, 5].map(j => parseInt(hx.slice(j, j + 2), 16) / 255)
      f += `<feColorMatrix type="matrix" values="0 0 0 0 ${n(r * 1e4) / 1e4} 0 0 0 0 ${n(g * 1e4) / 1e4} 0 0 0 0 ${n(b * 1e4) / 1e4} 0 0 0 ${s.c.a} 0"/>`
      f += `<feBlend mode="normal" in2="${prev}" result="effect${k}_dropShadow"/>`
      prev = `effect${k}_dropShadow`
    })
    f += `<feBlend mode="normal" in="SourceGraphic" in2="${prev}" result="shape"/></filter>`
    defs.push(f)
    return id
  }

  // 한글은 Pretendard로 렌더링되므로 SVG에서도 Pretendard로 지정(모노 글꼴에 한글이 없을 때)
  const HANGUL = /[ᄀ-ᇿ㄰-㆏가-힯…›“”]/
  function families(cs) {
    const list = cs.fontFamily.split(',').map(s => s.trim().replace(/^['"]|['"]$/g, ''))
    return { primary: list[0], isPretendard: /pretendard/i.test(list[0]) }
  }

  function emitText(node, out) {
    const el = node.parentElement
    const cs = getComputedStyle(el)
    if (!node.textContent.trim()) return
    const c = color(cs.color); if (!c) return
    // 기준선: 글자 앞에 0크기 inline-block을 넣어 실제 baseline 위치를 잰다
    const probe = document.createElement('span')
    probe.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'
    node.parentNode.insertBefore(probe, node)
    const baseline0 = probe.getBoundingClientRect().bottom - R.top
    probe.remove()

    const text = node.textContent
    const range = document.createRange()
    const chars = []
    for (let i = 0; i < text.length; i++) {
      range.setStart(node, i); range.setEnd(node, i + 1)
      const rr = range.getClientRects()[0]
      if (!rr || rr.width === 0) continue
      chars.push({ ch: text[i], x: rr.left - R.left, top: rr.top })
    }
    if (!chars.length) return
    const fam = families(cs)
    const ls = cs.letterSpacing === 'normal' ? 0 : px(cs.letterSpacing)
    // 줄·글꼴 단위로 run 묶기
    const runs = []
    for (const k of chars) {
      const famName = fam.isPretendard ? 'Pretendard' : (HANGUL.test(k.ch) ? 'Pretendard' : fam.primary)
      const last = runs[runs.length - 1]
      const lineTop = Math.round(k.top)
      if (last && Math.abs(last.top - lineTop) < 2 && last.fam === famName) last.s += k.ch
      else runs.push({ s: k.ch, x: k.x, top: lineTop, fam: famName })
    }
    const lineH = px(cs.lineHeight) || px(cs.fontSize)
    let o = `<text ${paint('fill', c)} font-family="Pretendard" font-size="${n(px(cs.fontSize))}" font-weight="${cs.fontWeight}"${ls ? ` letter-spacing="${n(ls)}"` : ''} xml:space="preserve">`
    for (const r of runs) {
      const line = Math.round((r.top - runs[0].top) / lineH)
      const y = baseline0 + line * lineH
      o += `<tspan x="${n(r.x)}" y="${n(y)}"${r.fam !== 'Pretendard' ? ` font-family="${esc(r.fam)}"` : ''}>${esc(r.s)}</tspan>`
    }
    out.push(o + '</text>')
  }

  function emitSvg(svg, out) {
    const r = svg.getBoundingClientRect()
    const vb = svg.viewBox.baseVal
    const s = vb && vb.width ? r.width / vb.width : 1
    const cur = color(getComputedStyle(svg).color)
    const ser = new XMLSerializer()
    let inner = [...svg.childNodes].map(c => c.nodeType === 1 ? ser.serializeToString(c) : '').join('')
    inner = inner.replace(/ xmlns="[^"]*"/g, '')
    if (cur) inner = inner.replace(/currentColor/g, cur.hex)
    const tx = r.left - R.left - (vb ? vb.x * s : 0), ty = r.top - R.top - (vb ? vb.y * s : 0)
    const name = svg.dataset.layer ? ` id="${esc(svg.dataset.layer)}"` : ''
    // 루트 <svg>에 걸린 표현 속성(fill·stroke 등)을 그룹으로 옮긴다
    const pres = ['fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'stroke-dasharray', 'opacity'].map(a => {
      let v = svg.getAttribute(a)
      if (v == null) return ''
      if (v === 'currentColor' && cur) v = cur.hex
      return ` ${a}="${esc(v)}"`
    }).join('')
    out.push(`<g${name}${pres} transform="translate(${n(tx)} ${n(ty)}) scale(${n(s * 1e4) / 1e4})">${inner}</g>`)
  }

  function walk(el, out) {
    const cs = getComputedStyle(el)
    if (cs.display === 'none' || cs.visibility === 'hidden') return
    if (el instanceof SVGSVGElement) return emitSvg(el, out)
    const r = el.getBoundingClientRect()
    const x = r.left - R.left, y = r.top - R.top, w = r.width, h = r.height
    const rr = ['borderTopLeftRadius', 'borderTopRightRadius', 'borderBottomRightRadius', 'borderBottomLeftRadius'].map(k => px(cs[k]))
    const op = parseFloat(cs.opacity)
    const name = el.dataset.layer
    const self = []

    const bg = color(cs.backgroundColor)
    const sh = parseShadows(cs.boxShadow)
    if (bg || sh.length) {
      const fill = bg ? paint('fill', bg) : 'fill="#FFFFFF"'
      const s = shape(x, y, w, h, rr, fill)
      self.push(sh.length ? `<g filter="url(#${shadowFilter(sh, { x, y, w, h })})">${s}</g>` : s)
    }
    // 테두리
    const sides = ['Top', 'Right', 'Bottom', 'Left'].map(sd => ({ w: px(cs[`border${sd}Width`]), c: color(cs[`border${sd}Color`]), st: cs[`border${sd}Style`] }))
    const vis = sides.map(s => s.w > 0 && s.c && s.st !== 'none')
    if (vis.every(Boolean) && sides.every(s => s.w === sides[0].w && s.c.hex === sides[0].c.hex)) {
      const bw = sides[0].w
      self.push(shape(x + bw / 2, y + bw / 2, w - bw, h - bw, rr.map(v => Math.max(0, v - bw / 2)), `fill="none" ${paint('stroke', sides[0].c)} stroke-width="${n(bw)}"`))
    } else {
      sides.forEach((s, i) => {
        if (!vis[i]) return
        const box = [[x, y, w, s.w], [x + w - s.w, y, s.w, h], [x, y + h - s.w, w, s.w], [x, y, s.w, h]][i]
        self.push(`<rect x="${n(box[0])}" y="${n(box[1])}" width="${n(box[2])}" height="${n(box[3])}" ${paint('fill', s.c)}/>`)
      })
    }

    const kids = []
    for (const c of el.childNodes) {
      if (c.nodeType === 1) walk(c, kids)
      else if (c.nodeType === 3) emitText(c, kids)
    }
    let kidsStr = kids.join('')
    if (kids.length && (cs.overflowX === 'hidden' || cs.overflowX === 'clip') && el !== root) {
      const id = `clip_${++uid}`
      defs.push(`<clipPath id="${id}">${shape(x, y, w, h, rr, 'fill="#FFFFFF"')}</clipPath>`)
      kidsStr = `<g clip-path="url(#${id})">${kidsStr}</g>`
    }
    // 테두리는 자식 위에 그려 클립 경계를 깔끔하게
    const borderIdx = bg || sh.length ? 1 : 0
    const body = self.slice(0, borderIdx).join('') + kidsStr + self.slice(borderIdx).join('')
    if (!body) return
    if (name || op < 1) out.push(`<g${name ? ` id="${esc(name)}"` : ''}${op < 1 ? ` opacity="${op}"` : ''}>${body}</g>`)
    else out.push(body)
  }

  const out = []
  for (const c of root.childNodes) {
    if (c.nodeType === 1) walk(c, out)
    else if (c.nodeType === 3) emitText(c, out)
  }
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" fill="none" xmlns="http://www.w3.org/2000/svg">\n<g id="${esc(root.id || 'graphic')}">${out.join('\n')}</g>\n<defs>${defs.join('\n')}</defs>\n</svg>\n`
}

/* ---------------- SVG 재렌더 vs PNG 픽셀 비교 ---------------- */
async function compare(page, pngPath, svgPath, w, h) {
  const toData = p => 'data:' + (p.endsWith('.svg') ? 'image/svg+xml' : 'image/png') + ';base64,' + readFileSync(p).toString('base64')
  return page.evaluate(async ({ a, b, w, h }) => {
    const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src })
    const [ia, ib] = await Promise.all([load(a), load(b)])
    const draw = img => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.drawImage(img, 0, 0, w, h); return x.getImageData(0, 0, w, h).data }
    const da = draw(ia), db = draw(ib)
    let diff = 0, total = 0
    for (let i = 0; i < da.length; i += 4) {
      if (da[i + 3] < 8 && db[i + 3] < 8) continue
      total++
      const d = Math.max(Math.abs(da[i] - db[i]), Math.abs(da[i + 1] - db[i + 1]), Math.abs(da[i + 2] - db[i + 2]), Math.abs(da[i + 3] - db[i + 3]))
      if (d > 48) diff++
    }
    return { match: 100 - (diff / total) * 100 }
  }, { a: toData(pngPath), b: toData(svgPath), w, h })
}

const kitCss = readFileSync(join(ROOT, 'kit/kit.css'), 'utf8').replace(/@font-face[^}]+}\n?/g, '')

const browser = await chromium.launch()
for (const name of names) {
  const file = join(SRC, `${name}.html`)
  const dir = join(OUT, name); mkdirSync(dir, { recursive: true })
  const ctx = await browser.newContext({ viewport: { width: 2000, height: 2000 }, deviceScaleFactor: 1 })
  const page = await ctx.newPage()
  await page.goto(pathToFileURL(file).href)
  await page.evaluate(() => document.fonts.ready)
  const gfx = page.locator('.gfx').first()
  const box = await gfx.boundingBox()
  const w = Math.round(box.width), h = Math.round(box.height)

  await gfx.screenshot({ path: join(dir, `${name}.png`), omitBackground: true })
  const svg = await gfx.evaluate(domToSvg)
  writeFileSync(join(dir, `${name}.svg`), svg)

  const ctx2 = await browser.newContext({ viewport: { width: 2000, height: 2000 }, deviceScaleFactor: 2 })
  const p2 = await ctx2.newPage()
  await p2.goto(pathToFileURL(file).href)
  await p2.evaluate(() => document.fonts.ready)
  await p2.locator('.gfx').first().screenshot({ path: join(dir, `${name}@2x.png`), omitBackground: true })
  await ctx2.close()

  // 단독 HTML: kit CSS 인라인
  const html = readFileSync(file, 'utf8').replace(/<link rel="stylesheet" href="\.\.\/kit\/kit\.css">/, `<style>\n${kitCss}</style>`)
  writeFileSync(join(dir, `${name}.html`), html)

  const { match } = await compare(page, join(dir, `${name}.png`), join(dir, `${name}.svg`), w, h)
  console.log(`${name}  ${w}x${h}  png/@2x/svg/html  SVG 일치율 ${match.toFixed(2)}%`)
  await ctx.close()
}
await browser.close()
