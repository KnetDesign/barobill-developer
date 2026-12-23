// 사용: node render.cjs <폴더> — source.html의 #wide, #flat 등 .art를 2배 크기 PNG로 저장
// FONTS=<npm 패키지를 푼 폴더>를 주면 CDN 대신 로컬 글꼴을 씁니다.
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs')
;(async () => {
  const dir = path.resolve(process.argv[2]); const F = process.env.FONTS
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: 2 })
  if (F) await p.route('https://cdn.jsdelivr.net/npm/**', r => {
    const u = r.request().url().split('/npm/')[1].split('?')[0]
    const f = u.startsWith('pretendard') ? path.join(F, 'pretendard-1.3.9/package', u.replace(/^pretendard@[^/]+/, '').replace('.min.css', '.css')) : path.join(F, 'fontsource-jetbrains-mono-5.3.1/package', u.replace(/^@fontsource\/jetbrains-mono@[^/]+/, ''))
    return fs.existsSync(f) ? r.fulfill({ path: f }) : r.abort()
  })
  await p.goto('file://' + path.join(dir, 'source.html')); await p.evaluate(() => document.fonts.ready)
  console.log(await p.evaluate(() => [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family + f.weight).join(', ')))
  for (const e of await p.$$('.art')) { const id = await e.getAttribute('id'); await e.screenshot({ path: path.join(dir, id + '.png') }) }
  await b.close()
})()
