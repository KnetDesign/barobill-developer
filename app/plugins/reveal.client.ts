// 스크롤 등장 모션: [data-reveal] 요소가 화면에 들어오면 data-in 속성 추가
// (class를 바꾸면 SSR 하이드레이션 불일치가 생기므로 템플릿에 없는 data 속성 사용)
// prefers-reduced-motion 또는 ?clean=1(검토 캡처)이면 즉시 표시
export default defineNuxtPlugin((nuxtApp) => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const instant = () => reduce || new URLSearchParams(location.search).get('clean') === '1'
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { (e.target as HTMLElement).dataset.in = ''; io.unobserve(e.target) }
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 })
  const scan = () => document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-in])').forEach(el => (instant() ? (el.dataset.in = '') : io.observe(el)))
  let mounted = false
  nuxtApp.hook('app:mounted', () => { mounted = true; setTimeout(scan, 0) })
  nuxtApp.hook('page:finish', () => { if (mounted) setTimeout(scan, 0) })
})
