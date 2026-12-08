/**
 * barobill design · claude.ai 링크판 빌드
 * lab-artifact/(index.html · app.js · render.js) + 공유 자산 → .lab-artifact/ (게시용 폴더)
 * - app/utils/lab-registry.ts 를 함께 번들 → 조각 정의는 Nuxt판과 한 곳에서 관리
 * - public/lab/design-components.css · app/assets/css/lab.css 를 그대로 복사
 * - 화면설계서 사본(wireframe.html)과 레퍼런스 이미지(ref/)를 함께 싣는다 → 링크만 열면 #workspace에 바로 뜸
 *   (REF-052·053은 콘솔 실계정·파트너명이 보일 수 있어 제외). --no-wireframe 이면 싣지 않음
 * - 사용자가 다른 HTML로 교체하면 그 브라우저(IndexedDB)에만 보관
 */
import { build } from 'esbuild'
import { wfIndex } from './lab-wf-index.mjs'
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

const out = '.lab-artifact'
rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })
const EXCLUDE = new Set(['REF-052.png', 'REF-053.png'])
const withWf = !process.argv.includes('--no-wireframe')
const src = readFileSync('docs/wireframe/source.html', 'utf8')
// 레퍼런스 이미지 → 쓰인 페이지 목록
const pages = [...src.matchAll(/<section class="page" id="([^"]+)">/g)].map((m, i, all) => {
  const body = src.slice(m.index, all[i + 1]?.index ?? src.length)
  const t = body.match(/class="page-title"[\s\S]*?<h2[^>]*>([\s\S]*?)<\/h2>/)
  return { id: m[1], title: t ? t[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : m[1], body }
})
const files = readdirSync('docs/wireframe/ref').filter(f => /^REF-\d+[\w-]*\.png$/.test(f) && !EXCLUDE.has(f)).sort()
const assets = withWf ? files.map(f => ({ id: f.slice(0, 7), label: f.replace('.png', '').replace('_tw-', ' · '), file: f, pages: pages.filter(p => p.body.includes(`ref/${f}`) || p.body.includes(f.slice(0, 7))).map(({ id, title }) => ({ id, title })) })) : []
await build({ entryPoints: ['lab-artifact/app.js'], bundle: true, format: 'iife', target: 'es2020', minify: false, outfile: `${out}/app.js`, legalComments: 'none', loader: { '.json': 'json' }, define: { __ASSETS__: JSON.stringify(assets), __WF__: JSON.stringify(withWf ? wfIndex(src) : []) } })
cpSync('lab-artifact/index.html', `${out}/index.html`)
cpSync('public/lab/design-components.css', `${out}/design-components.css`)
const lab = readFileSync('app/assets/css/lab.css', 'utf8') + readFileSync('lab-artifact/explore.css', 'utf8') + readFileSync('lab-artifact/theme.css', 'utf8') + readFileSync('lab-artifact/clean.css', 'utf8') + `
/* 링크판 전용 */
*, *::before, *::after { box-sizing: border-box; }
body.lab-body { margin: 0; }
.lab-thumb { position: relative; width: 100%; height: 100%; overflow: hidden; }
.lab-thumb-in { position: absolute; left: 50%; top: 50%; transform-origin: center; }
[hidden] { display: none !important; }
.ws-drop { position: absolute; inset: 0; display: grid; place-items: center; padding: 32px; background: var(--vdl-900); }
.ws-drop-in { max-width: 480px; display: flex; flex-direction: column; gap: 10px; padding: 40px; border: 1px dashed var(--vdl-500); background: var(--vdl-800); }
.ws-drop-in h3 { font-size: 22px; line-height: 1.35; font-weight: 700; color: var(--vdl-100); margin: 0; }
.ws-drop-in p { font-size: 14px; line-height: 1.65; color: var(--vdl-300); margin: 0; }
.ws-stage.dragging .ws-drop-in { border-color: var(--vdl-accent); background: var(--vdl-700); }
.ws-stage.dragging::after { content: "여기에 놓기"; position: absolute; inset: 12px; display: grid; place-items: center; border: 2px dashed var(--vdl-accent); color: #fff; font-size: 18px; font-weight: 700; background: hsla(260,16%,4%,.6); z-index: 6; }
`
writeFileSync(`${out}/lab.css`, lab)
if (withWf) {
  cpSync('docs/wireframe/source.html', `${out}/wireframe.html`)
  mkdirSync(`${out}/ref`, { recursive: true })
  for (const f of files) cpSync(`docs/wireframe/ref/${f}`, `${out}/ref/${f}`)
}
console.log('✓ .lab-artifact 생성')

// Nuxt UI 라이브러리 화면 (Vue + @nuxt/ui) → .lab-artifact/ui/  (--no-ui 이면 생략)
if (!process.argv.includes('--no-ui')) {
  const { build: viteBuild } = await import('vite')
  await viteBuild({ configFile: 'lab-ui/vite.config.mjs', logLevel: 'warn' })
}
