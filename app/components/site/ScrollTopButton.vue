<script setup lang="ts">
/** 맨 위로 — 한 화면 이상 내려가면 오른쪽 아래에 나타난다 */
import { useWindowScroll } from '@vueuse/core'
const { y } = useWindowScroll()
const show = computed(() => y.value > 800)
function toTop() { window.scrollTo({ top: 0, behavior: 'smooth' }) }
</script>

<template>
  <Transition enter-active-class="transition duration-200" enter-from-class="opacity-0 translate-y-2" leave-active-class="transition duration-150" leave-to-class="opacity-0 translate-y-2">
    <UButton
      v-if="show"
      icon="i-tabler-arrow-up"
      color="neutral"
      variant="outline"
      size="lg"
      aria-label="맨 위로"
      class="fixed right-4 bottom-4 z-40 rounded-full bg-default shadow-md transition-[bottom] duration-300 sm:right-6 sm:bottom-6 max-lg:in-[body:has([data-component=BbStickyCta][aria-hidden=false])]:bottom-[calc(88px+env(safe-area-inset-bottom))]"
      @click="toTop"
    />
  </Transition>
</template>
