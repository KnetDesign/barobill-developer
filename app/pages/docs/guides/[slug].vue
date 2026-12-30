<script setup lang="ts">
/** 가이드 상세 — dev2 가이드 원문(.md). 원문을 아직 옮기지 않은 가이드는 요약 + 원문 링크. */
import { guides, guideBody, guideNav, guideOrder, guideTitle, DEV2 } from '~/data/docs'

definePageMeta({ footer: false })
const route = useRoute()
const slug = computed(() => String(route.params.slug))
const meta = computed(() => guides[slug.value])
if (!meta.value) throw createError({ statusCode: 404, statusMessage: '가이드를 찾을 수 없습니다' })

const doc = computed(() => {
  const md = guideBody(slug.value)
  return md ? renderMarkdown(md) : null
})
const group = computed(() => {
  for (const g of guideNav) for (const i of g.items) {
    if (i === slug.value) return [g.label].filter(Boolean) as string[]
    if (typeof i !== 'string' && i.children.includes(slug.value)) return [g.label!, i.label]
  }
  return []
})
const idx = computed(() => guideOrder.indexOf(slug.value))
const link = (s?: string) => s ? { label: guideTitle(s), to: `/docs/guides/${s}` } : undefined
useSeoMeta({ title: () => `${meta.value?.title} · API 개발 문서`, description: () => meta.value?.desc })
</script>

<template>
  <DocsShell :crumb="['가이드', ...group, meta!.title]" :toc="doc?.toc ?? []" :prev="link(guideOrder[idx - 1])" :next="link(guideOrder[idx + 1])">
    <h1>{{ meta!.title }}</h1>
    <p class="lead">{{ meta!.desc }}</p>
    <div class="mt-6 flex flex-wrap items-center gap-2">
      <UButton size="sm" color="neutral" variant="outline" icon="i-lucide-copy" label="마크다운으로 복사" />
      <UButton size="sm" color="neutral" variant="outline" icon="i-lucide-sparkles" label="AI로 열기" />
      <ConfirmTag label="마크다운 복사 · AI로 열기: dev2 기능 이식 예정" />
    </div>

    <div v-if="doc" class="docs-md mt-2" v-html="doc.html" />
    <div v-else class="mt-10 rounded-2xl border border-dashed border-accented p-6">
      <p class="type-title text-highlighted">본문 이관 대기</p>
      <p class="type-small mt-2 text-toned">이 가이드의 원문은 현재 개발자센터(dev2)에 있습니다. 시안에서는 목차와 요약만 연결해 두었습니다.</p>
      <UButton class="mt-4" size="sm" color="neutral" variant="outline" :to="`${DEV2}/docs/guides/${slug}`" target="_blank" trailing-icon="i-lucide-external-link" label="원문 보기" />
      <ConfirmTag label="본문 이관 범위: 개발팀 확인" />
    </div>
  </DocsShell>
</template>
