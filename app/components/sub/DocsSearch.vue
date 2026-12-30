<script setup lang="ts">
/** 문서 검색(⌘K / Ctrl+K) — 가이드 · REST · SOAP 함수 이름을 한 번에 찾는다. 본문 전문 검색은 운영 문서 사이트 검색 엔진으로(미확인). */
import { guides, wireframeGuides, categories, ops, type ApiKind } from '~/data/docs'

const props = withDefaults(defineProps<{ variant?: 'compact' | 'hero' }>(), { variant: 'compact' })
const open = useState('docs-search-open', () => false)
if (props.variant === 'compact') defineShortcuts({ meta_k: () => { open.value = !open.value } })

const groups = computed(() => {
  const g = [{
    id: 'guides', label: '가이드',
    items: Object.entries({ ...guides, ...wireframeGuides }).map(([slug, m]) => ({ label: m.title, suffix: m.desc, icon: 'i-lucide-book-open', to: `/docs/guides/${slug}` }))
  }]
  for (const k of ['rest', 'soap'] as ApiKind[]) {
    g.push({
      id: k, label: k === 'rest' ? 'REST API' : 'SOAP API',
      items: categories(k).flatMap(c => (ops(k)[c.slug] ?? []).map(o => ({ label: o.title, suffix: `${c.title} · ${o.method ?? o.slug}`, icon: k === 'rest' ? 'i-lucide-braces' : 'i-lucide-code-xml', to: `/docs/${k}/${c.slug}/${o.slug}` })))
    })
  }
  return g
})
function onSelect(item: any) { if (item?.to) { open.value = false; navigateTo(item.to) } }
</script>

<template>
  <UModal v-model:open="open" :ui="{ content: 'sm:max-w-2xl' }" title="문서 검색" description="가이드 · REST API · SOAP API">
    <button v-if="variant === 'hero'" type="button" class="flex h-14 w-full max-w-[640px] items-center gap-3 rounded-2xl bg-default px-5 text-left ring ring-default shadow-sm transition hover:ring-accent-line" aria-label="문서 검색">
      <UIcon name="i-lucide-search" class="size-5 text-muted" /><span class="type-body flex-1 text-dimmed">가이드, API 이름으로 검색 (예: 세금계산서 발급)</span><UKbd value="meta" /><UKbd value="K" />
    </button>
    <UButton v-else size="sm" color="neutral" variant="outline" icon="i-lucide-search" class="max-sm:px-2" aria-label="문서 검색">
      <span class="max-sm:hidden">문서 검색</span>
      <template #trailing><UKbd value="meta" class="max-sm:hidden" /><UKbd value="K" class="max-sm:hidden" /></template>
    </UButton>
    <template #content>
      <UCommandPalette :groups="groups" placeholder="가이드, API 이름으로 검색 (예: 세금계산서 발급)" class="h-[min(560px,80vh)]" :fuse="{ resultLimit: 30, fuseOptions: { keys: ['label', 'suffix'], threshold: 0.3 } }" close @update:open="open = $event" @update:model-value="onSelect" />
    </template>
  </UModal>
</template>
