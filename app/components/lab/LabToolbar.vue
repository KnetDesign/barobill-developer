<script setup lang="ts">
/** 검토 전용 — 운영 코드 아님. ?clean=1 이면 숨김 */
import { concepts, type LabConcept } from '~/data/lab/concepts'

const props = defineProps<{ c: LabConcept }>()
const route = useRoute()
const colorMode = useColorMode()
const hidden = computed(() => route.query.clean === '1')
const rest = computed(() => route.path.replace(/^\/lab\/[abc]/, '').replace(/^\/lab$/, ''))
const pages = [
  { label: '메인', path: '' },
  { label: '1-1 전자세금계산서', path: '/api/tax-invoice' },
  { label: '1-4 카드 통합 조회', path: '/api/card' }
]
const name = computed(() => concepts.find(x => x.id === props.c)?.name)
</script>

<template>
  <div v-if="!hidden" class="fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 print:hidden">
    <div class="flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-black/10 bg-white/90 p-1.5 text-[13px] font-semibold text-[#0b1020] shadow-[0_12px_40px_-12px_rgba(0,0,0,.35)] backdrop-blur-xl dark:border-white/10 dark:bg-[#0b1020]/90 dark:text-white">
      <NuxtLink to="/lab" class="rounded-full px-3 py-2 hover:bg-black/5 dark:hover:bg-white/10" title="컨셉 보드">보드</NuxtLink>
      <span class="mx-1 h-5 w-px bg-black/10 dark:bg-white/15" />
      <NuxtLink
        v-for="x in concepts" :key="x.id" :to="`/lab/${x.id}${rest}`"
        class="rounded-full px-3 py-2" :class="x.id === c ? 'bg-[#3369e7] text-white' : 'hover:bg-black/5 dark:hover:bg-white/10'"
        :title="x.name"
      >{{ x.code }}</NuxtLink>
      <span class="hidden px-2 text-black/50 sm:inline dark:text-white/50">{{ name }}</span>
      <span class="mx-1 h-5 w-px bg-black/10 dark:bg-white/15" />
      <NuxtLink
        v-for="p in pages" :key="p.label" :to="`/lab/${c}${p.path}`"
        class="whitespace-nowrap rounded-full px-3 py-2" :class="rest === p.path ? 'bg-black/[.07] dark:bg-white/15' : 'hover:bg-black/5 dark:hover:bg-white/10'"
      >{{ p.label }}</NuxtLink>
      <span class="mx-1 h-5 w-px bg-black/10 dark:bg-white/15" />
      <button type="button" class="grid size-8 place-items-center rounded-full hover:bg-black/5 dark:hover:bg-white/10" :aria-label="colorMode.value === 'dark' ? '라이트 모드' : '다크 모드'" @click="colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'">
        <UIcon :name="colorMode.value === 'dark' ? 'i-tabler-sun' : 'i-tabler-moon'" class="size-4" />
      </button>
    </div>
  </div>
</template>
