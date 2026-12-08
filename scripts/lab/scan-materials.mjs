// Design Lab 재료 인덱스 생성기 — .vue 템플릿을 훑어 사용 재료를 컴포넌트 · 컨셉(A/B) 단위로 집계한다.
// 결과: app/data/lab/materials-index.json  (실행: npm run lab:scan, --check 로 최신 여부만 확인)
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative, basename } from 'node:path'

const ROOT = new URL('../../', import.meta.url).pathname
const OUT = join(ROOT, 'app/data/lab/materials-index.json')
const DIRS = ['app/components/home', 'app/components/site', 'app/components/graphic', 'app/components/ui-kit', 'app/components/lab/variant']

const walk = d => readdirSync(d).flatMap(f => {
  const p = join(d, f)
  return statSync(p).isDirectory() ? walk(p) : p.endsWith('.vue') ? [p] : []
})

const TYPO = /\btext-(display|h1|h2|h3|title|body|small|caption|eyebrow)\b/g
const SEM = /\b(?:text-(?:highlighted|default|toned|muted|dimmed|accent|inverted)|bg-(?:default|muted|elevated|accented|primary|accent-soft|brand-surface(?:-raised)?|inverted)|border-(?:default|muted|accented|accent-line))\b/g
const RECIPE = /\bbb-r-[a-z-]+\b/g
const LAYOUT = /\bbb-(?:container|section)\b/g
const ICON = /\bi-(lucide|tabler)-[a-z0-9-]+/g
// 문구 데이터 — `content.<key>` 로 읽는 섹션 문구(app/data/content/main.json). 그 안의 아이콘도 해당 컴포넌트 재료로 센다
const CONTENT_FILE = join(ROOT, 'app/data/content/main.json')
let CONTENT = {}
try { CONTENT = JSON.parse(readFileSync(CONTENT_FILE, 'utf8')) } catch {}
const CONTENT_USE = /\bcontent\.([a-zA-Z]\w*)/g

function scanTemplate(src) {
  const t = src.match(/<template>([\s\S]*)<\/template>/)?.[1] ?? ''
  const script = src.match(/<script[^>]*>([\s\S]*?)<\/script>/)?.[1] ?? ''
  const buckets = { common: newBucket(), a: newBucket(), b: newBucket() }
  // 태그 단위 토큰화 — v-if="concept === 'a'" 블록 안쪽은 해당 컨셉 버킷으로
  const re = /<(\/?)([A-Za-z][\w-]*)((?:[^>"']|"[^"]*"|'[^']*')*?)(\/?)>|([^<]+)/g
  const stack = [] // { tag, concept }
  let lastIf = null
  let m
  while ((m = re.exec(t))) {
    const [, close, tag, attrs = '', selfClose, text] = m
    const cur = [...stack].reverse().find(s => s.concept)?.concept ?? 'common'
    if (text !== undefined) { collect(buckets[cur], text, true); continue }
    if (close) {
      for (let i = stack.length - 1; i >= 0; i--) if (stack[i].tag === tag) { stack.length = i; break }
      continue
    }
    let concept = null
    const ifm = attrs.match(/v-(?:else-)?if="concept\s*===\s*'([ab])'"/)
    if (ifm) { concept = ifm[1]; lastIf = concept }
    else if (/\sv-else(\s|$|=)/.test(attrs) && lastIf) { concept = lastIf === 'a' ? 'b' : 'a'; lastIf = null }
    const b = buckets[concept ?? cur]
    if (/^U[A-Z]/.test(tag)) add(b.ui, tag)
    else if (/^[A-Z]/.test(tag) && !['NuxtLink', 'ClientOnly', 'Transition', 'TransitionGroup', 'Teleport', 'KeepAlive', 'Component'].includes(tag)) add(b.local, tag)
    collect(b, attrs, false)
    if (!selfClose && !['br', 'img', 'input', 'hr', 'path', 'circle', 'rect', 'line', 'stop'].includes(tag)) stack.push({ tag, concept })
  }
  // script 안의 아이콘·클래스 문자열(데이터 배열)은 공용으로
  collect(buckets.common, script, false)
  for (const x of script.matchAll(CONTENT_USE)) {
    if (!(x[1] in CONTENT)) continue
    add(buckets.common.copy, 'main.' + x[1])
    collect(buckets.common, JSON.stringify(CONTENT[x[1]]), false)
  }
  return buckets
}
function newBucket() { return { copy: {}, ui: {}, local: {}, recipe: {}, typo: {}, color: {}, layout: {}, icon: {} } }
function add(o, k) { o[k] = (o[k] ?? 0) + 1 }
function collect(b, s, textOnly) {
  if (textOnly) return
  for (const x of s.matchAll(TYPO)) add(b.typo, x[0])
  for (const x of s.matchAll(SEM)) add(b.color, x[0])
  for (const x of s.matchAll(RECIPE)) add(b.recipe, x[0])
  for (const x of s.matchAll(LAYOUT)) add(b.layout, x[0])
  for (const x of s.matchAll(ICON)) add(b.icon, x[1])
}

const files = DIRS.flatMap(d => { try { return walk(join(ROOT, d)) } catch { return [] } })
const components = {}
for (const f of files) {
  const name = basename(f, '.vue')
  const key = name
  const b = scanTemplate(readFileSync(f, 'utf8'))
  const flat = k => Object.fromEntries(Object.entries(b).map(([c, v]) => [c, Object.keys(v[k]).sort()]))
  components[key] = {
    file: relative(ROOT, f),
    concepts: Object.keys(b.a.ui).length + Object.keys(b.a.local).length + Object.keys(b.a.typo).length > 0 || Object.keys(b.b.ui).length > 0 ? ['a', 'b'] : [],
    copy: flat('copy'), ui: flat('ui'), local: flat('local'), recipe: flat('recipe'), typo: flat('typo'), color: flat('color'), layout: flat('layout'), icon: flat('icon')
  }
}
const out = JSON.stringify({ generatedBy: 'scripts/lab/scan-materials.mjs', components }, null, 1) + '\n'
if (process.argv.includes('--check')) {
  let cur = ''
  try { cur = readFileSync(OUT, 'utf8') } catch {}
  if (cur !== out) { console.error('materials-index.json 이 최신이 아닙니다 → npm run lab:scan'); process.exit(1) }
  console.log('materials-index ok')
} else {
  writeFileSync(OUT, out)
  console.log(`components ${Object.keys(components).length} → ${relative(ROOT, OUT)}`)
}
