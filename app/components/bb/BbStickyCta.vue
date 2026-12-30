<script setup lang="ts">
/**
 * 모바일 하단 고정 CTA(<lg) — 메인처럼 긴 페이지에서 주 행동을 늘 닿게 한다(2026-12-15 UX 검토).
 * 스크롤이 페이지 높이의 35%를 넘으면 아래에서 올라오고, 하단 CTA 섹션(`[data-section="cta"]`)이 화면에 들어오면(그 아래 푸터 포함) 숨는다(중복 방지).
 * 안전 영역(iPhone 홈 인디케이터)만큼 아래 여백을 더한다. 동작 줄이기면 이동 없이 나타남·사라짐만.
 */
const props = withDefaults(defineProps<{ label: string, to: string, startAt?: number, hideSelector?: string }>(), {
  startAt: 0.35,
  hideSelector: '[data-section="cta"]'
})

const show = ref(false)
let cta: Element | null = null

function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight
  const passed = max > 0 && window.scrollY / max >= props.startAt
  const reachedCta = !!cta && cta.getBoundingClientRect().top < window.innerHeight
  show.value = passed && !reachedCta
}

onMounted(() => {
  cta = document.querySelector(props.hideSelector)
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
})
</script>

<template>
  <div
    data-component="BbStickyCta"
    class="fixed inset-x-0 bottom-0 z-40 border-t border-default bg-default/95 px-5 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] backdrop-blur transition-[translate,opacity] duration-300 ease-out lg:hidden motion-reduce:transition-opacity"
    :class="show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-full opacity-0 motion-reduce:translate-y-0'"
    :aria-hidden="!show"
  >
    <UButton :to="to" :label="label" color="primary" size="xl" block :tabindex="show ? 0 : -1" />
  </div>
</template>
