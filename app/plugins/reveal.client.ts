// 스크롤 등장 모션: [data-reveal] 요소가 화면에 들어오면 data-in 속성 추가
// (class를 바꾸면 SSR 하이드레이션 불일치가 생기므로 템플릿에 없는 data 속성 사용)
// prefers-reduced-motion 또는 ?clean=1(검토 캡처)이면 즉시 표시
//
// 변형 (값 없음 = 기본 페이드업)
//   data-reveal="words"   제목을 단어 단위로 blur → 선명하게 순차 등장 (정적 텍스트 전용)
//   data-reveal="left"    왼쪽에서 / "right" 오른쪽에서 미끄러져 등장
//   data-reveal="scale"   살짝 크게 시작해 제자리로 줄어들며 등장 (목업·비주얼)
//   data-reveal="stagger" 직계 자식이 순서대로 페이드업 (카드 목록)
export default defineNuxtPlugin((nuxtApp) => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const instant = () => reduce || new URLSearchParams(location.search).get('clean') === '1'

  // 단어 분할: 텍스트 노드만 단어 span으로 감싸고, 요소 자식(<br>, 그라디언트 span, 태그)은 한 덩어리로 둔다.
  // 그라디언트(bg-clip-text) span 안을 쪼개면 배경이 끊기므로 내부로 들어가지 않는다.
  const splitWords = (el: HTMLElement) => {
    if (el.dataset.split !== undefined) return
    el.dataset.split = ''
    let i = 0
    for (const node of Array.from(el.childNodes)) {
      if (node.nodeType === Node.TEXT_NODE) {
        const parts = (node.textContent || '').split(/(\s+)/)
        if (!parts.some(p => p.trim())) continue
        const frag = document.createDocumentFragment()
        for (const p of parts) {
          if (!p) continue
          if (!p.trim()) { frag.append(p); continue }
          const s = document.createElement('span')
          s.className = 'rw'
          s.style.setProperty('--i', String(i++))
          s.textContent = p
          frag.append(s)
        }
        node.replaceWith(frag)
      }
      else if (node instanceof HTMLElement && node.tagName !== 'BR') {
        node.classList.add('rw')
        node.style.setProperty('--i', String(i++))
      }
    }
  }
  const stagger = (el: HTMLElement) => Array.from(el.children).forEach((c, i) => (c as HTMLElement).style.setProperty('--i', String(i)))

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { (e.target as HTMLElement).dataset.in = ''; io.unobserve(e.target) }
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 })

  const scan = () => document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-in])').forEach((el) => {
    if (instant()) { el.dataset.in = ''; return }
    const v = el.dataset.reveal
    if (v === 'words') splitWords(el)
    else if (v === 'stagger') stagger(el)
    io.observe(el)
  })
  // 단어 분할은 DOM을 바꾸므로 페이지(Suspense) 하이드레이션이 끝난 뒤에 실행해야 불일치가 나지 않는다.
  // app:mounted는 비동기 페이지 하이드레이션보다 먼저 올 수 있어 app:suspense:resolve를 기준으로 한다.
  let ready = false
  nuxtApp.hook('app:suspense:resolve', () => { ready = true; setTimeout(scan, 0) })
  nuxtApp.hook('page:finish', () => { if (ready) setTimeout(scan, 0) })
})
