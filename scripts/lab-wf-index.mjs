/**
 * 화면설계서(source.html) → 작업 현황 인덱스
 * 페이지 → 섹션(id · 이름 · 남은 일 표시 · 내용 해시)
 * 남은 일 = 원문에 적힌 '미확정 · 확인 필요 · 카피 검토 · 결정 필요 · 재동의' 표시가 붙은 문장
 */
import { createHash } from 'node:crypto'

const FLAGS = ['미확정', '확인 필요', '카피 검토', '결정 필요', '재동의']
const strip = h => h.replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>|<!--[\s\S]*?-->/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim()

export function wfIndex(src) {
  const pageRe = /<section class="page" id="([^"]+)">/g
  const pm = [...src.matchAll(pageRe)]
  return pm.map((m, i) => {
    const body = src.slice(m.index, pm[i + 1]?.index ?? src.length)
    const t = body.match(/class="page-title"[\s\S]*?<h2[^>]*>([\s\S]*?)<\/h2>/)
    const sm = [...body.matchAll(/<div class="sec(?:\s[^"]*)?"([^>]*)>/g)]
    const sections = sm.map((s, j) => {
      const html = body.slice(s.index, sm[j + 1]?.index ?? body.length)
      const nameM = html.match(/class="sec-name">([\s\S]*?)<\/div>/)
      const name = (nameM ? strip(nameM[1]) : `섹션 ${j + 1}`).replace(/\s*DARK$/, '')
      const text = strip(html)
      const counts = Object.fromEntries(FLAGS.map(f => [f, text.split(f).length - 1]))
      const todos = []
      for (const sent of text.split(/(?<=[.。!?])\s+|\s·\s(?=[^·]{0,6}$)/)) {
        const f = FLAGS.find(x => sent.includes(x))
        if (f && sent.length > 6) todos.push({ flag: f, text: sent.length > 110 ? `${sent.slice(0, 108)}…` : sent })
        if (todos.length >= 12) break
      }
      const id = s[1].match(/\bid="([^"]+)"/)?.[1] || `${m[1]}-s${j + 1}`
      return { id, idx: j, name, counts, todo: FLAGS.reduce((a, f) => a + counts[f], 0), todos, hash: createHash('sha1').update(text).digest('hex').slice(0, 12), dark: /dark-tag/.test(nameM?.[1] || '') }
    })
    return { id: m[1], title: t ? strip(t[1]) : m[1], sections }
  }).filter(p => p.sections.length)
}
