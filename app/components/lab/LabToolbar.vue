<script setup lang="ts">
/** 검토 전용 — 운영 코드 아님. ?clean=1 이면 숨김 */
import { concepts, type LabConcept } from '~/data/lab/concepts'

const props = defineProps<{ c: LabConcept }>()
const route = useRoute()
const hidden = computed(() => route.query.clean === '1')
const rest = computed(() => route.path.replace(/^\/lab\/[abcd]/, '').replace(/^\/lab$/, ''))
const pages = [
  { label: '메인', path: '' },
  { label: '1-1 전자세금계산서', path: '/api/tax-invoice' },
  { label: '1-4 카드 통합 조회', path: '/api/card' },
  { label: '2 내부 업무 효율화', path: '/s/internal-efficiency' },
  { label: '3 SaaS 탑재', path: '/s/saas-embed' },
  { label: '4 재판매', path: '/s/resell' },
  { label: '5 문서 기본구조', path: '/s/docs-structure' },
  { label: '6 요금 안내', path: '/s/pricing' },
  { label: '1-13 구축형', path: '/s/tax-invoice-onprem' },
  { label: '슬롯 검토', path: '/slots' }
]
const name = computed(() => concepts.find(x => x.id === props.c)?.name)
</script>

<template>
  <div v-if="!hidden" class="fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 print:hidden">
    <div class="flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-black/10 bg-white/90 p-1.5 text-[13px] font-semibold text-[#0b1020] shadow-[0_12px_40px_-12px_rgba(0,0,0,.35)] backdrop-blur-xl">
      <NuxtLink to="/lab" class="rounded-full px-3 py-2 hover:bg-black/5" title="컨셉 보드">보드</NuxtLink>
      <span class="mx-1 h-5 w-px bg-black/10" />
      <NuxtLink
        v-for="x in concepts" :key="x.id" :to="`/lab/${x.id}${rest}`"
        class="rounded-full px-3 py-2" :class="x.id === c ? 'bg-[#3369e7] text-white' : 'hover:bg-black/5'"
        :title="x.name"
      >{{ x.code }}</NuxtLink>
      <span class="hidden px-2 text-black/50 sm:inline">{{ name }}</span>
      <span class="mx-1 h-5 w-px bg-black/10" />
      <NuxtLink
        v-for="p in pages" :key="p.label" :to="`/lab/${c}${p.path}`"
        class="whitespace-nowrap rounded-full px-3 py-2" :class="rest === p.path ? 'bg-black/[.07]' : 'hover:bg-black/5'"
      >{{ p.label }}</NuxtLink>
    </div>
  </div>
</template>
