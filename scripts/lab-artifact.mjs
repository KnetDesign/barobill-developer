/**
 * Design Lab · claude.ai 링크판 빌드
 * lab-artifact/(index.html · app.js · render.js) + 공유 자산 → .lab-artifact/ (게시용 폴더)
 * - app/utils/lab-registry.ts 를 함께 번들 → 조각 정의는 Nuxt판과 한 곳에서 관리
 * - public/lab/design-components.css · app/assets/css/lab.css 를 그대로 복사
 * - 화면설계서는 싣지 않음: 사용자가 링크판에서 HTML 파일을 넣으면 브라우저(IndexedDB)에 보관
 */
import { build } from 'esbuild'
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

const out = '.lab-artifact'
rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })
await build({ entryPoints: ['lab-artifact/app.js'], bundle: true, format: 'iife', target: 'es2020', minify: false, outfile: `${out}/app.js`, legalComments: 'none' })
cpSync('lab-artifact/index.html', `${out}/index.html`)
cpSync('public/lab/design-components.css', `${out}/design-components.css`)
const lab = readFileSync('app/assets/css/lab.css', 'utf8') + `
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
// 화면설계서는 게시물에 싣지 않는다(사용자가 링크판에서 직접 불러옴). 로컬 확인용으로만 --with-wireframe
if (process.argv.includes('--with-wireframe')) cpSync('docs/wireframe/source.html', `${out}/wireframe.html`)
console.log('✓ .lab-artifact 생성')
