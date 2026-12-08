/**
 * v-reveal — 스크롤 진입 인터랙션 (Design Lab)
 * 사용: v-reveal (기본) · v-reveal="120" (지연 ms). 요소에 data-reveal을 붙이고, 화면 15%가 보이면 .is-in.
 * 자식의 data-grow(막대 채움) · data-pop(카드 떠오름)도 함께 시작한다. 한 번만 재생.
 */
import type { Directive } from 'vue'

export default defineNuxtPlugin((nuxtApp) => {
  let io: IntersectionObserver | null = null
  const observer = () => {
    if (io || typeof window === 'undefined') return io
    io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io!.unobserve(e.target) }
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' })
    return io
  }
  const reveal: Directive<HTMLElement, number | undefined> = {
    getSSRProps: binding => ({ 'data-reveal': '', 'style': binding.value ? `--rd:${binding.value}ms` : undefined }),
    mounted(el, binding) {
      el.setAttribute('data-reveal', '')
      if (binding.value) el.style.setProperty('--rd', `${binding.value}ms`)
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.classList.add('is-in'); return }
      observer()!.observe(el)
    },
    unmounted(el) { io?.unobserve(el) }
  }
  nuxtApp.vueApp.directive('reveal', reveal)
})
