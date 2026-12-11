// 시안 코드 전체에서 컴포넌트 사용을 집계한다 → app/data/component-usage.json
// 분류: as-is(Nuxt UI 기본/토큰 기본값 그대로) · variant(공식 props만 바꿈) · override(ui·class로 모양을 덮어씀) · own(바로빌 조합 컴포넌트)
// 사용: node scripts/components/scan.mjs
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const ROOT = 'app'
const SKIP = /\/(studio|review)\//
const files = []
const walk = d => readdirSync(d).forEach(f => { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.vue') && !SKIP.test(p) && files.push(p) })
walk(ROOT)

const PROPS = ['variant', 'color', 'size', 'orientation']
const STYLE_CLASS = /\b(bg-|text-(?!left|right|center)|ring-|rounded|border-|shadow|font-|leading-|tracking-)/
const usage = {}
const own = {}
for (const f of files) {
  const src = readFileSync(f, 'utf8').replace(/<script[\s\S]*?<\/script>/g, '')
  const rel = relative('.', f)
  for (const m of src.matchAll(/<(U[A-Z][A-Za-z]*)\b([^>]*?)\/?>/gs)) {
    const [, name, attrs] = m
    const get = k => (attrs.match(new RegExp(`(?:^|\\s):?${k}="([^"]*)"`)) || [])[1]
    const props = Object.fromEntries(PROPS.map(k => [k, get(k)]).filter(([, v]) => v !== undefined))
    const ui = /\s:ui="/.test(attrs)
    const cls = get('class') || ''
    // UIcon 색·크기 클래스는 '덮어쓰기'가 아니라 토큰 사용으로 본다
    const styleCls = name === 'UIcon' ? [] : cls.split(/\s+/).filter(c => STYLE_CLASS.test(c))
    const kind = ui || styleCls.length ? 'override' : Object.keys(props).length ? 'variant' : 'as-is'
    const u = usage[name] ??= { count: 0, kinds: { 'as-is': 0, variant: 0, override: 0 }, combos: {}, overrides: [], files: new Set() }
    u.count++; u.kinds[kind]++; u.files.add(rel)
    const combo = PROPS.map(k => props[k] ?? '·').join(' / ')
    u.combos[combo] = (u.combos[combo] || 0) + 1
    if (kind === 'override') u.overrides.push({ file: rel, ui, classes: styleCls.slice(0, 8).join(' ') })
  }
  for (const m of src.matchAll(/<((?:Bb|Graphic|Home|Product|Sub|Docs|App)[A-Z][A-Za-z]*|ConfirmTag|CapsuleSymbol)\b/g)) {
    const o = own[m[1]] ??= { count: 0, files: new Set() }; o.count++; o.files.add(rel)
  }
}
const ser = o => Object.fromEntries(Object.entries(o).sort((a, b) => b[1].count - a[1].count).map(([k, v]) => [k, { ...v, files: [...v.files].sort() }]))
writeFileSync('app/data/component-usage.json', JSON.stringify({ $note: '자동 생성(scripts/components/scan.mjs) — 손으로 고치지 않는다', scanned: files.length, nuxtUi: ser(usage), own: ser(own) }, null, 1) + '\n')
console.log('files', files.length, '· Nuxt UI', Object.keys(usage).length, '· own', Object.keys(own).length)
for (const [k, v] of Object.entries(ser(usage))) console.log(k.padEnd(20), v.count, JSON.stringify(v.kinds), Object.entries(v.combos).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([c, n]) => `${c}×${n}`).join(' | '))
