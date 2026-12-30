<script setup lang="ts">
/** 서비스(분류) 개요 — 설명 + 함수 목록. 원문: dev2 /docs/{rest|soap}/{cat} */
import { categories, ops, sampleOps, type ApiKind } from '~/data/docs'

definePageMeta({ footer: false, validate: r => ['rest', 'soap'].includes(String(r.params.kind)) })
const route = useRoute()
const kind = computed(() => String(route.params.kind) as ApiKind)
const cat = computed(() => categories(kind.value).find(c => c.slug === route.params.cat))
if (!cat.value) throw createError({ statusCode: 404, statusMessage: '서비스를 찾을 수 없습니다' })
const list = computed(() => ops(kind.value)[cat.value!.slug] ?? [])
const label = computed(() => kind.value === 'rest' ? 'REST API' : 'SOAP API')
const q = ref('')
const filtered = computed(() => list.value.filter(o => !q.value || o.title.includes(q.value) || o.slug.toLowerCase().includes(q.value.toLowerCase())))
const METHOD: Record<string, string> = { GET: 'success', POST: 'primary', PUT: 'warning', DELETE: 'error' }
useSeoMeta({ title: () => `${cat.value?.title} · ${label.value} · API 개발 문서`, description: () => cat.value?.desc })
</script>

<template>
  <DocsShell :crumb="[label, cat!.group, cat!.title]" layout="reference" :cta="false">
    <div class="flex items-center gap-3">
      <span class="flex size-11 items-center justify-center rounded-xl bg-accent-soft text-accent"><UIcon :name="cat!.icon" class="size-6" /></span>
      <h1>{{ cat!.title }}</h1>
    </div>
    <p class="lead">{{ cat!.desc }}</p>

    <div class="mt-10 flex items-end justify-between gap-4">
      <h2 id="list" class="mt-0!">{{ kind === 'rest' ? 'API' : '함수' }} 목록 <span class="type-body font-normal text-muted">{{ list.length }}</span></h2>
      <UInput v-model="q" icon="i-lucide-filter" placeholder="목록에서 찾기" size="md" class="w-56" />
    </div>
    <ul class="mt-4 divide-y divide-default border-y border-default">
      <li v-for="o in filtered" :key="o.slug">
        <NuxtLink :to="`/docs/${kind}/${cat!.slug}/${o.slug}`" class="group flex items-center gap-3 px-1 py-3 no-underline! hover:bg-muted">
          <UBadge v-if="o.method" :label="o.method" :color="(METHOD[o.method] as any) ?? 'neutral'" variant="soft" size="sm" class="w-16 justify-center font-mono" />
          <span class="type-small font-semibold text-highlighted group-hover:text-accent">{{ o.title }}</span>
          <code class="ml-auto hidden font-mono text-[12px]/[16px] text-muted bg-transparent! sm:block">{{ o.slug }}</code>
          <UBadge v-if="sampleOps.includes(`${kind}/${cat!.slug}/${o.slug}`)" label="상세 명세" color="primary" variant="subtle" size="sm" />
        </NuxtLink>
      </li>
    </ul>
  </DocsShell>
</template>
