// 포인터 반응 모션 (레퍼런스 인터랙션 2차) — 데스크톱(정밀 포인터)에서만, reduced-motion·?clean=1·/studio에서는 끔
//   [data-spotlight]  포인터 위치를 --mx/--my(%)로 넘겨 배경 글로우가 따라오게 함 (히어로)
//   [data-vf]         안의 단어(.rw)가 포인터와 가까울수록 굵어짐 (Pretendard Variable 굵기 축)
//   커스텀 커서        기본 커서는 그대로 두고 따라오는 링을 덧붙임. 링크·버튼 위에서 커짐. ?cursor=0이면 끔
export default defineNuxtPlugin(() => {
  const q = new URLSearchParams(location.search)
  const fine = window.matchMedia('(pointer: fine)').matches
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!fine || reduce || q.get('clean') === '1') return
  const off = () => location.pathname.startsWith('/studio')

  // 스포트라이트
  window.addEventListener('pointermove', (e) => {
    if (off()) return
    const t = (e.target as Element | null)?.closest?.('[data-spotlight]') as HTMLElement | null
    if (!t) return
    const r = t.getBoundingClientRect()
    t.style.setProperty('--mx', `${((e.clientX - r.left) / r.width * 100).toFixed(1)}%`)
    t.style.setProperty('--my', `${((e.clientY - r.top) / r.height * 100).toFixed(1)}%`)
  }, { passive: true })

  // 가변 글꼴: 반경 220px 안에서 굵기 보간
  let vfRaf = 0
  window.addEventListener('pointermove', (e) => {
    if (off() || vfRaf) return
    vfRaf = requestAnimationFrame(() => {
      vfRaf = 0
      document.querySelectorAll<HTMLElement>('[data-vf][data-in]').forEach((h) => {
        const hr = h.getBoundingClientRect()
        const near = e.clientY > hr.top - 240 && e.clientY < hr.bottom + 240
        h.querySelectorAll<HTMLElement>('.rw').forEach((w) => {
          if (!near) { w.style.fontWeight = ''; return }
          const r = w.getBoundingClientRect()
          const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2))
          const k = Math.max(0, 1 - d / 220)
          w.style.fontWeight = k > 0 ? String(Math.round(700 + 200 * k)) : ''
        })
      })
    })
  }, { passive: true })

  // 커스텀 커서
  if (q.get('cursor') === '0') return
  const ring = document.createElement('div')
  ring.className = 'bb-cursor'
  ring.setAttribute('aria-hidden', 'true')
  document.body.append(ring)
  let x = -100, y = -100, cx = -100, cy = -100, raf = 0
  const loop = () => {
    cx += (x - cx) * 0.2; cy += (y - cy) * 0.2
    ring.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`
    raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.3 ? requestAnimationFrame(loop) : 0
  }
  window.addEventListener('pointermove', (e) => {
    if (off()) { ring.dataset.hide = ''; return }
    delete ring.dataset.hide
    x = e.clientX; y = e.clientY
    const t = e.target as Element | null
    if (t?.closest?.('a, button, [role="button"], summary, label, input, select, textarea')) ring.dataset.hover = ''
    else delete ring.dataset.hover
    if (!raf) raf = requestAnimationFrame(loop)
  }, { passive: true })
  document.addEventListener('pointerleave', () => { ring.dataset.hide = '' })
  window.addEventListener('pointerdown', () => { ring.dataset.down = '' })
  window.addEventListener('pointerup', () => { delete ring.dataset.down })
})
