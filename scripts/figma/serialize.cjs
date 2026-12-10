/**
 * 실제 렌더링된 페이지 → 자체 완결 HTML (Figma html_to_figma 업로드용)
 * 사용: node scripts/figma/serialize.cjs <url> <out.html> [width]
 *  - width를 주면 해당 폭에서 맞는 @media 규칙만 펼쳐 넣고 나머지는 버림 → Figma가 몇 폭으로 렌더하든 그 폭의 레이아웃이 유지됨
 *  - 모든 CSS를 <style>로 인라인, 스크립트 제거, 애니메이션 정지, 폰트 이름 Figma용으로 정규화
 */
const { chromium } = require('playwright')
const fs = require('node:fs')
;(async () => {
  const [,, url, out, w = '1440'] = process.argv
  const b = await chromium.launch()
  const p = await b.newPage({ viewport: { width: +w, height: 900 } })
  await p.goto(url, { waitUntil: 'networkidle', timeout: 90000 })
  await p.waitForTimeout(800)
  const html = await p.evaluate((W) => {
    const ser = rules => { let o = ''; for (const r of rules) {
      if (r instanceof CSSMediaRule) { if (window.matchMedia(r.conditionText).matches) o += '@media all{' + ser(r.cssRules) + '}\n' }
      else if (r instanceof CSSStyleRule && r.cssRules && r.cssRules.length) o += r.selectorText + '{' + r.style.cssText + ser(r.cssRules) + '}\n'
      else if (typeof CSSLayerBlockRule !== 'undefined' && r instanceof CSSLayerBlockRule) o += '@layer ' + r.name + '{' + ser(r.cssRules) + '}\n'
      else if (r instanceof CSSSupportsRule) o += '@supports ' + r.conditionText + '{' + ser(r.cssRules) + '}\n'
      else o += r.cssText + '\n' } return o }
    let css = ''
    for (const s of document.styleSheets) { try { css += ser(s.cssRules) } catch {} }
    css = css.replace(/(-?\d*\.?\d+)(?:d|s|l)?vw/g, (m, n) => (parseFloat(n) * W / 100).toFixed(2) + 'px')
    css += 'html,body{width:' + W + 'px!important;min-width:' + W + 'px!important;overflow-x:hidden}'
    css = css.replace(/"Pretendard Variable",\s*/g, '')
    css += '\n*{animation:none!important;transition:none!important}header{position:relative!important}'
    const doc = document.documentElement.cloneNode(true)
    doc.querySelectorAll('script,link,noscript,iframe').forEach(n => n.remove())
    doc.querySelectorAll('style').forEach(n => n.remove())
    const head = doc.querySelector('head')
    const st = document.createElement('style'); st.textContent = css; head.appendChild(st)
    return '<!doctype html>' + doc.outerHTML
  }, +w)
  fs.writeFileSync(out, html)
  console.log(out, (html.length / 1024).toFixed(0) + 'KB')
  await b.close()
})()
