import type { RouterConfig } from '@nuxt/schema'

/** 페이지 이동은 맨 위로, #앵커는 헤더 높이만큼 띄워서, 뒤로가기는 원래 위치로 */
export default <RouterConfig>{
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, top: 80, behavior: 'smooth' }
    if (to.path === from.path) return
    return { top: 0 }
  }
}
