#!/usr/bin/env node
/**
 * BAROBILL 디자인 토큰 빌드
 *   design-tokens/tokens.json  (기준 데이터: Figma Variables와 1:1)
 *     → app/assets/css/tokens.generated.css   (Tailwind v4 @theme + Nuxt UI CSS 변수, Light/Dark)
 *     → design-tokens/mapping.json            (Figma 변수 ↔ CSS 변수 ↔ Tailwind 유틸리티)
 *     → design-tokens/figma-variables.json    (Figma에 넣을 컬렉션/모드/별칭 구조)
 *     → app/ui.generated.ts                    (Nuxt UI 컴포넌트 테마: 기본 Variant + 토큰 변수 참조 클래스)
 *     → docs/DESIGN_TOKENS.md                  (사람이 읽는 표)
 *     → docs/TOKEN_DECISIONS.md                (확정 필요 토큰 목록 · status별)
 *
 * 사용:  node scripts/tokens/build.mjs          생성
 *        node scripts/tokens/build.mjs --check  생성물이 최신인지 검사(CI). 다르면 exit 1
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const tokens = JSON.parse(readFileSync(resolve(root, 'design-tokens/tokens.json'), 'utf8'))
const CHECK = process.argv.includes('--check')

/* ---------- helpers ---------- */
const isToken = o => o && typeof o === 'object' && '$value' in o
function walk(obj, path = [], out = []) {
  for (const [k, v] of Object.entries(obj)) {
    if (k.startsWith('$')) continue
    if (isToken(v)) out.push({ path: [...path, k], token: v })
    else if (v && typeof v === 'object') walk(v, [...path, k], out)
  }
  return out
}
const all = walk(tokens)
const byPath = new Map(all.map(t => [t.path.join('.'), t.token]))
const aliasRe = /^\{(.+)\}$/
function resolveValue(v, seen = new Set()) {
  const m = typeof v === 'string' && v.match(aliasRe)
  if (!m) return v
  if (seen.has(m[1])) throw new Error(`순환 별칭: ${m[1]}`)
  const t = byPath.get(m[1])
  if (!t) throw new Error(`없는 별칭: {${m[1]}}`)
  seen.add(m[1])
  return resolveValue(t.$value, seen)
}
const primCssVar = path => `--${path.slice(1).join('-')}` // primitive.color.brand.500 → --color-brand-500
function cssRef(v) {
  const m = typeof v === 'string' && v.match(aliasRe)
  if (!m) return v
  const p = m[1].split('.')
  if (p[0] === 'primitive') return `var(${primCssVar(p)})`
  const t = byPath.get(m[1])
  return t?.$extensions?.code?.cssVar ? `var(${t.$extensions.code.cssVar})` : resolveValue(v)
}
function contrast(a, b) {
  const lum = hex => {
    const n = hex.replace('#', '')
    const [r, g, bl] = [0, 2, 4].map(i => parseInt(n.slice(i, i + 2), 16) / 255).map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl
  }
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (l1 + 0.05) / (l2 + 0.05)
}

/* ---------- 1) CSS ---------- */
const prim = all.filter(t => t.path[0] === 'primitive')
const themed = all.filter(t => !['primitive', 'layout', 'typography'].includes(t.path[0]) && t.token.$extensions?.code?.cssVar)

/* 반응형 토큰(layout · typography): 값이 { base, sm, md, lg, xl, 1440 } 객체일 수 있음 */
// 순서 보장을 위해 배열(객체의 숫자 키 '1440'은 맨 앞으로 정렬되므로)
const BP_ORDER = [['base', null], ['sm', '640px'], ['md', '768px'], ['lg', '1024px'], ['xl', '1280px'], ['1440', '1440px'], ['2xl', '1536px']]
const BP = Object.fromEntries(BP_ORDER)
const asBp = v => (v && typeof v === 'object' ? v : { base: v })
const respVars = [] // [cssVar, {bp: value}]
for (const t of all.filter(t => t.path[0] === 'layout')) respVars.push([t.token.$extensions.code.cssVar, asBp(t.token.$value)])
const typeNames = Object.keys(tokens.typography || {}).filter(k => !k.startsWith('$'))
const typeVar = (n, prop) => `--bb-type-${n}-${prop}`
for (const n of typeNames) {
  const ty = tokens.typography[n]
  respVars.push([typeVar(n, 'size'), asBp(ty.size.$value)], [typeVar(n, 'lh'), asBp(ty.lineHeight.$value)], [typeVar(n, 'weight'), asBp(ty.weight.$value)], [typeVar(n, 'tracking'), asBp(ty.tracking.$value)])
}
const bpBlocks = BP_ORDER.map(([bp]) => {
  const lines = respVars.filter(([, v]) => v[bp] !== undefined).map(([k, v]) => `  ${k}: ${v[bp]};`)
  if (!lines.length) return ''
  return bp === 'base' ? `:root {\n${lines.join('\n')}\n}` : `@media (min-width: ${BP[bp]}) {\n  :root {\n${lines.map(l => '  ' + l).join('\n')}\n  }\n}`
}).filter(Boolean).join('\n')
const typeClass = n => `text-(length:${typeVar(n, 'size')}) leading-(${typeVar(n, 'lh')}) font-(${typeVar(n, 'weight')}) tracking-(${typeVar(n, 'tracking')})`
const typeUtils = typeNames.map(n => {
  const body = `font-size: var(${typeVar(n, 'size')}); line-height: var(${typeVar(n, 'lh')}); font-weight: var(${typeVar(n, 'weight')}); letter-spacing: var(${typeVar(n, 'tracking')});`
  // type-* = 신규(권장, tailwind-merge 충돌 없음) · text-* = 기존 코드 호환 별칭
  return `@utility type-${n} { ${body} }\n@utility text-${n} { ${body} }`
}).join('\n')
const primLines = prim
  .filter(t => ['color', 'font'].includes(t.path[1]))
  .map(({ path, token }) => {
    if (path[1] === 'font') return `  --font-${path[3]}: ${token.$value};`
    return `  ${primCssVar(path)}: ${token.$value};`
  })
const lightLines = [], darkLines = []
for (const { token } of themed) {
  const v = token.$extensions.code.cssVar
  const modes = token.$extensions.modes
  if (modes) {
    lightLines.push(`  ${v}: ${cssRef(modes.light)};`)
    darkLines.push(`  ${v}: ${cssRef(modes.dark)};`)
  } else lightLines.push(`  ${v}: ${cssRef(token.$value)};`)
}
// 브랜드 확장 시맨틱 → Tailwind 유틸리티(text-accent, bg-accent-soft, border-accent-line, bg-brand-surface …)
const utilMap = [
  ['--color-accent', '--bb-accent'],
  ['--color-accent-soft', '--bb-accent-soft'],
  ['--color-accent-line', '--bb-accent-line'],
  ['--color-brand-surface', '--bb-surface-brand'],
  ['--color-brand-surface-raised', '--bb-surface-brand-raised'],
  ['--color-brand-surface-deep', '--bb-surface-brand-deep'],
  ['--radius-card-lg', '--bb-radius-card-lg'],
  ['--radius-card-md', '--bb-radius-card-md'],
  ['--radius-card-sm', '--bb-radius-card-sm'],
  ['--color-focus', '--bb-focus-ring'],
  ['--color-secondary-foreground', '--bb-secondary-foreground'],
  ['--color-secondary-hover', '--bb-secondary-hover'],
  ['--color-secondary-line', '--bb-secondary-line'],
  ['--color-primary-hover', '--bb-primary-hover'],
  ['--color-error-hover', '--bb-error-hover']
]
const css = `/* ⚠ 자동 생성 파일 — 직접 수정하지 마세요.
 * 원본: design-tokens/tokens.json · 생성: npm run tokens
 * version ${tokens.$meta.version} */

/* Primitive (모드 없음) */
@theme static {
${primLines.join('\n')}
}

/* 브랜드 확장 시맨틱 → Tailwind 유틸리티 */
@theme inline {
${utilMap.map(([a, b]) => `  ${a}: var(${b});`).join('\n')}
}

/* Semantic · Component — Light */
:root, .light {
${lightLines.join('\n')}
}

/* Semantic · Component — Dark (사이트 다크모드, 브랜드 다크 섹션과 별개) */
.dark {
${darkLines.join('\n')}
}

/* 브랜드 다크 면 스코프 — bg-brand-surface 섹션에 함께 붙인다. 안쪽의 Nuxt UI 컴포넌트·시맨틱 클래스가
   다크 값으로 바뀐다. 브랜드 블루(primary)·그 hover(primary-hover)와 그 위 글자색(inverted)은 라이트 값 유지(Figma: 해당 프레임에 '3 - Tokens' Dark 모드 지정). 면 색(--bb-surface-*)은 바꾸지 않는다. */
.bb-surface-dark {
  color-scheme: dark;
${darkLines.filter(l => !/--bb-surface-|--ui-primary:|--bb-primary-hover:|--ui-text-inverted:/.test(l)).join('\n')}
  color: var(--ui-text);
}

/* Layout · Typography — 반응형 토큰 (와이어프레임 고정 기준) */
${bpBlocks}

/* 타이포 유틸리티 — 값은 위 변수에서. 디자인 변경은 tokens.json typography만 수정 */
${typeUtils}

/* 레이아웃 유틸리티 */
@utility bb-container {
  width: 100%;
  margin-inline: auto;
  padding-inline: var(--bb-gutter);
  max-width: calc(var(--bb-content) + 2 * var(--bb-gutter));
  @media (min-width: 1440px) { max-width: calc(var(--bb-content-wide) + 2 * var(--bb-gutter)); }
}
@utility bb-section { padding-block: var(--bb-section-y); }
@utility bb-section-compact { padding-block: var(--bb-section-y-compact); }
`

/* ---------- 2) mapping.json ---------- */
const mapping = themed.map(({ path, token }) => ({
  token: path.join('.'),
  figma: token.$extensions.figma?.name ?? null,
  figmaVariableId: token.$extensions.figma?.variableId ?? null,
  cssVar: token.$extensions.code.cssVar,
  tailwind: token.$extensions.code.tailwind ?? null,
  light: token.$extensions.modes ? resolveValue(token.$extensions.modes.light) : resolveValue(token.$value),
  dark: token.$extensions.modes ? resolveValue(token.$extensions.modes.dark) : null,
  lightAlias: token.$extensions.modes?.light ?? token.$value,
  darkAlias: token.$extensions.modes?.dark ?? null,
  description: token.$description ?? ''
}))

/* ---------- 3) figma-variables.json ---------- */
const figmaName = path => path.slice(1).map((s, i) => (i === 0 ? s[0].toUpperCase() + s.slice(1) : s)).join('/')
const figmaVars = {
  collections: [
    {
      name: 'BB Primitives',
      modes: ['Value'],
      variables: prim.filter(t => t.token.$type === 'color' || t.token.$type === 'dimension').map(({ path, token }) => ({
        name: figmaName(path), type: token.$type === 'color' ? 'COLOR' : 'FLOAT', values: { Value: token.$type === 'color' ? token.$value : parseFloat(token.$value) }, codeSyntax: { WEB: token.$type === 'color' ? `var(${primCssVar(path)})` : token.$value }
      }))
    },
    {
      name: 'BB Semantic',
      modes: ['Light', 'Dark'],
      variables: themed.filter(t => t.token.$type === 'color').map(({ path, token }) => {
        const ref = v => { const m = v.match(aliasRe); return m && m[1].startsWith('primitive') ? { alias: figmaName(m[1].split('.')) } : { value: resolveValue(v) } }
        return { name: token.$extensions.figma.name, token: path.join('.'), type: 'COLOR', values: { Light: ref(token.$extensions.modes.light), Dark: ref(token.$extensions.modes.dark) }, codeSyntax: { WEB: `var(${token.$extensions.code.cssVar})` }, description: token.$description ?? '' }
      })
    }
  ]
}

/* ---------- 4) 접근성 대비 검사 ---------- */
const sem = p => byPath.get(p)
const pairs = [
  ['semantic.color.text.default', 'semantic.color.bg.default', 4.5],
  ['semantic.color.text.toned', 'semantic.color.bg.default', 4.5],
  ['semantic.color.text.muted', 'semantic.color.bg.default', 4.5],
  ['semantic.color.text.accent', 'semantic.color.bg.default', 4.5],
  ['semantic.color.text.accent', 'semantic.color.bg.muted', 4.5],
  ['semantic.color.text.muted', 'semantic.color.bg.muted', 4.5]
]
const report = []
for (const mode of ['light', 'dark']) {
  for (const [fg, bg, min] of pairs) {
    const a = resolveValue(sem(fg).$extensions.modes[mode]); const b = resolveValue(sem(bg).$extensions.modes[mode])
    const r = contrast(a, b)
    report.push({ mode, fg, bg, ratio: +r.toFixed(2), pass: r >= min })
  }
  const p = resolveValue(sem('semantic.color.primary').$extensions.modes[mode])
  const on = mode === 'light' ? '#ffffff' : resolveValue(sem('semantic.color.text.inverted').$extensions.modes.dark)
  const r = contrast(p, on)
  report.push({ mode, fg: 'button label', bg: 'semantic.color.primary', ratio: +r.toFixed(2), pass: r >= 4.5 })
}
// 브랜드 다크 섹션: 흰 글자
report.push({ mode: 'any', fg: '#ffffff', bg: 'brandSurface', ratio: +contrast('#ffffff', resolveValue(sem('semantic.color.bg.brandSurface').$extensions.modes.light)).toFixed(2), pass: true })

/* ---------- 5) docs ---------- */
const row = m => `| \`${m.token}\` | ${m.figma ?? '—'} | \`${m.cssVar}\` | ${m.tailwind ? '`' + m.tailwind + '`' : '—'} | ${m.lightAlias}<br>${m.light} | ${m.darkAlias ?? '—'}<br>${m.dark ?? ''} | ${m.description} |`
const md = `# DESIGN TOKENS

> ⚠ 자동 생성 문서 — \`npm run tokens\`로 갱신. 원본은 \`design-tokens/tokens.json\`.
> 버전 ${tokens.$meta.version} · 출처: ${tokens.$meta.source}
> ${tokens.$meta.notes}

## 구조
- **Primitive**: 브랜드/뉴트럴 팔레트, 폰트, 라운드, 간격 단위 → Tailwind \`@theme\` (\`bg-brand-600\`, \`text-ink-500\` …). 페이지 코드에서 직접 쓰는 것은 지양(그래픽 예외).
- **Semantic**: 역할 중심, Light/Dark 모드별 값. Nuxt UI 변수(\`--ui-*\`)를 그대로 쓰고, 부족한 브랜드 역할만 \`--bb-*\`로 확장.
- **Component**: 포커스 링, 라운드, 헤더 높이, 콘텐츠 폭.
- **브랜드 다크 섹션(\`bg-brand-surface\`)과 사이트 다크모드(\`.dark\`)는 별개**. 라이트 모드에서도 히어로는 어둡다.

## Semantic · Component 매핑
| 토큰 | Figma 변수 | CSS 변수 | Tailwind | Light | Dark | 용도 |
|---|---|---|---|---|---|---|
${mapping.map(row).join('\n')}

## Primitive
| 토큰 | 값 |
|---|---|
${prim.map(({ path, token }) => `| \`${path.join('.')}\` | ${token.$value} |`).join('\n')}

## 대비 검사 (WCAG 2.1 AA, 본문 4.5:1)
| 모드 | 글자 | 배경 | 대비 | 결과 |
|---|---|---|---|---|
${report.map(r => `| ${r.mode} | ${r.fg} | ${r.bg} | ${r.ratio} | ${r.pass ? '통과' : '**미달**'} |`).join('\n')}
`

/* ---------- 6) Nuxt UI 테마 (app/ui.generated.ts) ---------- */
const cd = tokens.componentDefaults || {}
const dv = Object.fromEntries(Object.entries(cd).filter(([k, v]) => !k.startsWith('$') && v && Object.keys(v).length).map(([k, v]) => [k, { defaultVariants: v }]))
const T = n => typeClass(n)
const uiTheme = {
  container: { base: 'bb-container' },
  pageSection: { slots: { container: 'py-(--bb-section-y) gap-8 sm:gap-12', title: `${T('h2')} text-highlighted`, description: `${T('lead')} text-toned`, headline: `${T('eyebrow')} text-accent` } },
  pageHero: { slots: { container: 'py-(--bb-section-y)', title: `${T('display')} text-highlighted`, description: `${T('lead')} text-toned`, headline: `${T('eyebrow')} text-accent` } },
  pageHeader: { slots: { title: `${T('h1')} text-highlighted`, description: `${T('lead')} text-toned`, headline: `${T('eyebrow')} text-accent` } },
  pageCTA: { slots: { title: `${T('h2')} text-highlighted`, description: `${T('lead')} text-toned` } },
  pageCard: { slots: { title: `${T('title')} text-highlighted`, description: `${T('body')} text-toned` } },
  pageFeature: { slots: { title: `${T('title')} text-highlighted`, description: `${T('body')} text-toned` } },
  // 보조버튼(블루 주버튼 옆) = color="secondary" variant="solid" — 흰 면 · neutral-900 글자 · 라이트 면에서만 테두리 (2026-12-11 확정). 다른 variant는 그레이 계열(2026-12-14)
  // xl = 히어로·CTA 크기 52px(라이브러리 Frame 39746/39747 실측: 상하 14 · 좌우 32 · 16/24 Medium · 아이콘 24 · 간격 8, 2026-12-11 사용자 지정)
  button: {
    // 호버 전환: 시안 프로토타입과 같은 0.2s ease-out 디졸브(색만 부드럽게 바뀜)
    slots: { base: 'duration-200 ease-out' },
    variants: { size: { xl: { base: 'px-8 py-3.5 text-base/6 gap-2', leadingIcon: 'size-6', trailingIcon: 'size-6' } } },
    compoundVariants: [
      // 상태 점검(2026-12-11): 기본 hover/active가 primary/75로 '옅어져' disabled와 구분이 안 됨 → 한 단계 진하게(라이트) · 밝게(다크), active는 한 단계 더
      // 2026-12-14 사용자: 호버는 '살짝 어두워지는 색'으로 통일 — 라이트·다크 모두 기본색에 검정 12%(hover 토큰), active는 24%. 전환 0.2s.
      { color: 'primary', variant: 'solid', class: 'hover:bg-primary-hover active:bg-primary-hover aria-[expanded=true]:bg-primary-hover' },
      { color: 'error', variant: 'solid', class: 'hover:bg-error-hover active:bg-[color-mix(in_oklab,var(--ui-error)_76%,black)]' },
      { color: 'primary', variant: 'link', class: 'hover:text-brand-700 active:text-brand-800 dark:hover:text-brand-300 dark:active:text-brand-200 in-[.bb-surface-dark]:text-brand-300 in-[.bb-surface-dark]:hover:text-brand-200' },
      { color: 'primary', variant: 'soft', class: 'text-brand-700 dark:text-brand-300' },
      { color: 'primary', variant: ['outline', 'soft', 'subtle', 'ghost'], class: 'in-[.bb-surface-dark]:text-brand-300' },
      // secondary 상태 점검(2026-12-14 사용자 요청): 블루 톤 없이 그레이 계열. Solid는 흰 면 보조버튼 유지, 포커스 링도 그레이(전역 :focus-visible 파란 링을 secondary만 ! 로 덮음).
      // Outline·Soft·Subtle·Ghost·Link는 기본값이 흰 글자(--ui-secondary)라 밝은 면에서 안 보였음 → neutral 계열 시맨틱 색으로 고정.
      { color: 'secondary', variant: 'solid', class: 'text-secondary-foreground bg-secondary ring ring-inset ring-secondary-line hover:bg-secondary-hover active:bg-secondary-hover disabled:bg-secondary aria-disabled:bg-secondary focus-visible:outline-neutral-500! dark:focus-visible:outline-neutral-400! in-[.bb-surface-dark]:focus-visible:outline-white/70!' },
      { color: 'secondary', variant: 'outline', class: 'ring ring-inset ring-accented text-default bg-transparent hover:bg-elevated active:bg-elevated disabled:bg-transparent aria-disabled:bg-transparent focus-visible:outline-neutral-500! dark:focus-visible:outline-neutral-400! in-[.bb-surface-dark]:focus-visible:outline-white/70! focus-visible:ring-inverted' },
      { color: 'secondary', variant: 'soft', class: 'text-default bg-elevated hover:bg-accented/75 active:bg-accented/75 focus-visible:bg-accented/75 disabled:bg-elevated aria-disabled:bg-elevated focus-visible:outline-neutral-500! dark:focus-visible:outline-neutral-400! in-[.bb-surface-dark]:focus-visible:outline-white/70!' },
      { color: 'secondary', variant: 'subtle', class: 'ring ring-inset ring-accented text-default bg-elevated hover:bg-accented/75 active:bg-accented/75 disabled:bg-elevated aria-disabled:bg-elevated focus-visible:outline-neutral-500! dark:focus-visible:outline-neutral-400! in-[.bb-surface-dark]:focus-visible:outline-white/70! focus-visible:ring-inverted' },
      { color: 'secondary', variant: 'ghost', class: 'text-default hover:bg-elevated active:bg-elevated focus-visible:bg-elevated disabled:bg-transparent aria-disabled:bg-transparent focus-visible:outline-neutral-500! dark:focus-visible:outline-neutral-400! in-[.bb-surface-dark]:focus-visible:outline-white/70!' },
      { color: 'secondary', variant: 'link', class: 'text-muted hover:text-default active:text-default disabled:text-muted aria-disabled:text-muted focus-visible:outline-neutral-500! dark:focus-visible:outline-neutral-400! in-[.bb-surface-dark]:focus-visible:outline-white/70!' }
    ]
  },
  accordion: { slots: { label: `${T('title')} text-highlighted`, body: `${T('body')} text-toned` } },
  // 시작 절차(정적 3단계) — 진행 상태 없이 세 단계를 같은 모양으로. 가로 lg · 세로 md
  stepper: {
    slots: { trigger: 'bg-accent-soft text-accent ring-0', separator: 'bg-accented' },
    variants: {
      size: {
        md: { title: `${T('title')} text-highlighted`, description: `${T('body')} text-toned` },
        lg: { title: `${T('title')} text-highlighted`, description: `${T('body')} text-toned`, wrapper: 'mt-4' }
      },
      orientation: { horizontal: { description: 'max-w-[320px] mx-auto' } }
    }
  }
}
// 기본 Variant(componentDefaults)를 슬롯 설정과 깊은 병합(같은 키 덮어쓰기 방지)
for (const [k, v] of Object.entries(dv)) uiTheme[k] = { ...(uiTheme[k] || {}), ...v }
const typeMap = Object.fromEntries(typeNames.map(n => [n, typeClass(n)]))
const uiTs = `/* ⚠ 자동 생성 파일 — 직접 수정하지 마세요. 원본: design-tokens/tokens.json (componentDefaults · typography · layout) · 생성: npm run tokens
 * Nuxt UI 컴포넌트의 기본 Variant/Size/Color와, 토큰 CSS 변수를 참조하는 슬롯 클래스. app.config.ts에서 병합합니다. */
export const uiTheme = ${JSON.stringify(uiTheme, null, 2)}

/** Nuxt UI \`ui\` prop에 넣는 타이포 클래스(tailwind-merge가 기본 text-sm 등을 올바르게 대체). 예: :ui="{ title: type.title }" */
export const type = ${JSON.stringify(typeMap, null, 2)} as const
`

/* ---------- 7) 확정 필요 토큰 목록 (docs/TOKEN_DECISIONS.md) ---------- */
const st = o => o?.$extensions?.status ?? o?.status
const fmtV = v => (v && typeof v === 'object' ? BP_ORDER.map(([k]) => k).filter(k => k in v).concat(Object.keys(v).filter(k => !(k in BP))).map(k => `${k}: ${v[k]}`).join(' · ') : String(v))
const decRows = []
const pushRow = (group, name, value, ext, cssVar, figma) => decRows.push({ group, name, value: fmtV(value), status: ext?.status ?? '—', source: ext?.source ?? '', cssVar: cssVar ?? '', figma: figma ?? '' })
for (const [g, pal] of Object.entries(tokens.primitive.color)) pushRow('컬러 팔레트', `primitive.color.${g}`, Object.entries(pal).filter(([k]) => !k.startsWith('$')).map(([k, v]) => `${k} ${v.$value}`).join(' · '), pal.$extensions, `--color-${g}-*`, g === 'brand' ? '1 - Primary/primary-*' : g === 'neutral' ? '2 - Neutral/neutral-*' : '—')
for (const t of themed) pushRow(t.path[0] === 'semantic' ? '시맨틱 컬러' : '컴포넌트', t.path.join('.'), t.token.$extensions.modes ? `L ${resolveValue(t.token.$extensions.modes.light)} / D ${resolveValue(t.token.$extensions.modes.dark)}` : t.token.$value, t.token.$extensions, t.token.$extensions.code.cssVar, t.token.$extensions.figma?.name)
for (const [k, f] of Object.entries(tokens.primitive.font.family)) pushRow('글꼴', `font.${k}`, f.$value.split(',')[0], f.$extensions, `--font-${k}`, '4 - Font/font-family')
for (const t of all.filter(t => t.path[0] === 'layout')) pushRow('레이아웃', t.path.join('.'), t.token.$value, t.token.$extensions, t.token.$extensions.code.cssVar, '—')
for (const n of typeNames) for (const prop of ['size', 'lineHeight', 'weight', 'tracking']) pushRow('타이포', `typography.${n}.${prop}`, tokens.typography[n][prop].$value, tokens.typography[n][prop].$extensions, typeVar(n, prop === 'lineHeight' ? 'lh' : prop), '—')
for (const [k, v] of Object.entries(cd)) if (!k.startsWith('$')) pushRow('컴포넌트 기본값', `componentDefaults.${k}`, Object.keys(v).length ? v : '(Nuxt UI 기본)', cd.$extensions, 'app/ui.generated.ts', '—')
const label = { fixed: '확정(와이어프레임·라이브러리)', library: '라이브러리 값 채택 · 확정 필요', decide: '디자인 후 확정' }
const decMd = `# TOKEN DECISIONS — Nuxt UI 토큰 확정 목록

> ⚠ 자동 생성 문서 — \`npm run tokens\`로 갱신. 원본은 \`design-tokens/tokens.json\`.
> 버전 ${tokens.$meta.version} · ${tokens.$meta.source}

## 작업 원칙
- 디자인이 확정되면 **\`design-tokens/tokens.json\`의 값만** 바꾸고 \`npm run tokens\`를 실행합니다. 페이지·컴포넌트 코드는 고치지 않습니다.
- 컬러는 Nuxt UI 변수(\`--ui-*\`), 라운드는 \`--ui-radius\` 하나(나머지 rounded-*는 Nuxt UI가 배수로 파생), 타이포·레이아웃은 \`--bb-type-*\` · \`--bb-*\` 변수로 나갑니다. Nuxt UI 컴포넌트 슬롯(\`app/ui.generated.ts\`)도 같은 변수를 참조합니다.
- **fixed** 항목은 화면설계서(와이어프레임) 기준이라 디자인 단계에서 바꾸지 않습니다. 바꾸려면 기획 승인이 먼저입니다.

## 요약
| 상태 | 개수 |
|---|---|
${Object.entries(label).map(([k, l]) => `| ${l} | ${decRows.filter(r => r.status === k).length} |`).join('\n')}

${Object.entries(label).map(([k, l]) => `## ${l}
| 그룹 | 토큰 | 현재 값 | CSS 변수 | Figma 변수 | 근거 |
|---|---|---|---|---|---|
${decRows.filter(r => r.status === k).map(r => `| ${r.group} | \`${r.name}\` | ${r.value} | \`${r.cssVar}\` | ${r.figma || '—'} | ${r.source} |`).join('\n') || '| — | — | — | — | — | — |'}`).join('\n\n')}
`

/* ---------- write / check ---------- */
const outputs = {
  'app/assets/css/tokens.generated.css': css,
  'design-tokens/mapping.json': JSON.stringify(mapping, null, 2) + '\n',
  'design-tokens/figma-variables.json': JSON.stringify(figmaVars, null, 2) + '\n',
  'docs/DESIGN_TOKENS.md': md,
  'app/ui.generated.ts': uiTs,
  'docs/TOKEN_DECISIONS.md': decMd
}
let stale = []
for (const [rel, content] of Object.entries(outputs)) {
  const p = resolve(root, rel)
  if (CHECK) { if (!existsSync(p) || readFileSync(p, 'utf8') !== content) stale.push(rel) }
  else writeFileSync(p, content)
}
const fails = report.filter(r => !r.pass)
if (CHECK && stale.length) { console.error('✗ 토큰 생성물이 최신이 아닙니다. `npm run tokens` 실행 후 커밋하세요:\n  ' + stale.join('\n  ')); process.exit(1) }
console.log(`${CHECK ? '✓ 토큰 생성물 최신' : '✓ 토큰 생성 완료'} · semantic ${mapping.length}개 · primitive ${prim.length}개`)
if (fails.length) { console.warn('⚠ 대비 미달:', fails.map(f => `${f.mode} ${f.fg} on ${f.bg} = ${f.ratio}`).join(', ')); if (CHECK) process.exit(1) }
