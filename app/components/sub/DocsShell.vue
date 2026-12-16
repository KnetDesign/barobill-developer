<script setup lang="ts">
/**
 * API 개발 문서 셸 — 탭 3개(가이드 · REST API · SOAP API) · 왼쪽 메뉴 · 본문 · 오른쪽 목차.
 * 화면설계서 p-docs 구조를 따르고, 메뉴 구성은 dev2 개발자센터(app/data/docs) 기준.
 * layout="reference": 함수 상세처럼 본문이 넓어야 할 때 오른쪽 목차 대신 본문 안에서 코드 패널을 쓴다.
 */
import type { NavigationMenuItem } from '@nuxt/ui'
import { guideNav, guideTitle, categories, ops, type ApiKind } from '~/data/docs'

const props = withDefaults(defineProps<{
  crumb: string[]
  toc?: { id: string, label: string }[]
  prev?: { label: string, to: string }
  next?: { label: string, to: string }
  layout?: 'guide' | 'reference' | 'home'
  cta?: boolean
}>(), { toc: () => [], layout: 'guide', cta: true })

const route = useRoute()
const kind = computed<'guide' | 'home' | ApiKind>(() => route.path.startsWith('/docs/rest') ? 'rest' : route.path.startsWith('/docs/soap') ? 'soap' : route.path.startsWith('/docs/guides') ? 'guide' : 'home')

const METHOD_COLOR: Record<string, 'success' | 'primary' | 'warning' | 'error' | 'neutral'> = { GET: 'success', POST: 'primary', PUT: 'warning', PATCH: 'warning', DELETE: 'error' }
const methodBadge = (m?: string) => m ? { label: m, color: METHOD_COLOR[m] ?? 'neutral', variant: 'soft' as const, size: 'sm' as const, class: 'font-mono text-[10px]/[14px] px-1' } : undefined

const nav = computed<NavigationMenuItem[]>(() => {
  if (kind.value === 'guide' || kind.value === 'home') {
    return guideNav.flatMap(g => [
      ...(g.label ? [{ label: g.label, type: 'label' as const }] : []),
      ...g.items.map(i => typeof i === 'string'
        ? { label: guideTitle(i), to: `/docs/guides/${i}` }
        : { label: i.label, defaultOpen: i.children.some(c => route.path === `/docs/guides/${c}`), children: i.children.map(c => ({ label: guideTitle(c), to: `/docs/guides/${c}` })) })
    ])
  }
  const k = kind.value as ApiKind
  const groups = ['공통', '문서', '스크래핑', '메시징'] as const
  return [
    { label: '개요', to: `/docs/${k}`, icon: 'i-lucide-layout-grid', exact: true },
    ...groups.flatMap(g => [
      { label: g, type: 'label' as const },
      ...categories(k).filter(c => c.group === g).map(c => ({
        label: c.title,
        icon: c.icon,
        defaultOpen: route.path.startsWith(`/docs/${k}/${c.slug}`),
        children: [
          { label: '서비스 개요', to: `/docs/${k}/${c.slug}`, exact: true },
          ...(ops(k)[c.slug] ?? []).map(o => ({ label: o.title, to: `/docs/${k}/${c.slug}/${o.slug}`, badge: methodBadge(o.method) }))
        ]
      }))
    ])
  ]
})

const tabs = [
  { label: '가이드', to: '/docs/guides/introduction', key: 'guide' },
  { label: 'REST API', to: '/docs/rest', key: 'rest' },
  { label: 'SOAP API', to: '/docs/soap', key: 'soap' }
]
const menuOpen = ref(false)
watch(() => route.path, () => { menuOpen.value = false })

const navUi = { label: 'text-[12px]/[16px] font-semibold text-muted px-2.5 pt-5 pb-1', link: 'text-[14px]/[20px] py-1.5', childLink: 'text-[13px]/[18px] py-1.5', linkLabel: 'whitespace-normal text-left', childLinkLabel: 'whitespace-normal text-left', linkLeadingIcon: 'size-4', childList: 'ms-3.5 ps-2' }

/** v-html 본문 안 내부 링크를 SPA 이동으로 */
function onArticleClick(e: MouseEvent) {
  const a = (e.target as HTMLElement).closest('a')
  const href = a?.getAttribute('href')
  if (!a || !href || a.target === '_blank' || href.startsWith('#') || /^https?:/.test(href)) return
  e.preventDefault(); navigateTo(href)
}
</script>

<template>
  <div class="bg-default" data-component="DocsShell">
    <div class="sticky top-(--ui-header-height) z-20 border-b border-default bg-default/90 backdrop-blur">
      <div class="bb-container flex h-12 items-center gap-1 sm:gap-6">
        <UButton class="lg:hidden" icon="i-lucide-panel-left" color="neutral" variant="ghost" size="sm" aria-label="문서 메뉴 열기" @click="menuOpen = true" />
        <NuxtLink v-for="t in tabs" :key="t.key" :to="t.to" class="relative flex h-full items-center px-1 text-[14px]/[20px] font-semibold whitespace-nowrap" :class="kind === t.key ? 'text-highlighted after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-primary' : 'text-muted hover:text-default'">{{ t.label }}</NuxtLink>
        <div class="ml-auto flex items-center gap-1">
          <DocsSearch />
          <UColorModeButton size="sm" color="neutral" variant="ghost" />
        </div>
      </div>
    </div>

    <USlideover v-model:open="menuOpen" side="left" title="API 개발 문서" :ui="{ content: 'max-w-xs' }">
      <template #body>
        <UNavigationMenu :items="nav" orientation="vertical" highlight :ui="navUi" />
      </template>
    </USlideover>

    <slot v-if="layout === 'home'" />
    <div v-else class="bb-container">
      <UPage :ui="{ root: 'lg:grid-cols-12', left: 'lg:col-span-3 lg:top-[calc(var(--ui-header-height)+3rem)] lg:max-h-[calc(100vh-var(--ui-header-height)-3rem)] py-6', center: layout === 'reference' ? 'lg:col-span-9' : 'lg:col-span-7', right: 'lg:col-span-2' }">
        <template #left>
          <UPageAside :ui="{ root: 'lg:col-span-3' }">
            <UNavigationMenu :items="nav" orientation="vertical" highlight :ui="navUi" />
          </UPageAside>
        </template>
        <UPageBody>
          <UBreadcrumb :items="crumb.map(label => ({ label }))" />
          <article class="docs-prose mt-6" @click="onArticleClick"><slot /></article>
          <div v-if="prev || next" class="mt-14 grid gap-3 border-t border-default pt-8 sm:grid-cols-2">
            <NuxtLink v-if="prev" :to="prev.to" class="rounded-xl p-5 ring ring-default hover:ring-accented"><p class="type-caption text-muted">← 이전</p><p class="type-body mt-1 font-semibold text-highlighted">{{ prev.label }}</p></NuxtLink>
            <div v-else class="max-sm:hidden" aria-hidden="true" />
            <NuxtLink v-if="next" :to="next.to" class="rounded-xl p-5 text-right ring ring-default hover:ring-accented"><p class="type-caption text-muted">다음 →</p><p class="type-body mt-1 font-semibold text-highlighted">{{ next.label }}</p></NuxtLink>
          </div>
          <div v-if="cta" class="mt-8 flex flex-col gap-4 rounded-2xl bg-muted p-6 sm:flex-row sm:items-center sm:justify-between">
            <h3 class="type-title text-highlighted">파트너 등록만 하면 인증키 바로 발급</h3>
            <UButton to="/signup" label="테스트 시작하기" />
          </div>
        </UPageBody>
        <template v-if="layout === 'guide'" #right>
          <nav class="sticky top-[calc(var(--ui-header-height)+4rem)] py-8 max-lg:hidden" aria-label="이 페이지">
            <template v-if="toc.length">
              <p class="type-caption font-semibold text-muted">이 페이지</p>
              <ul class="mt-3 space-y-2 border-l border-default">
                <li v-for="t in toc" :key="t.id"><a :href="`#${t.id}`" class="-ml-px block border-l border-transparent pl-3 type-small text-toned hover:border-accented hover:text-highlighted">{{ t.label }}</a></li>
              </ul>
            </template>
            <div class="border-default" :class="toc.length ? 'mt-8 border-t pt-6' : ''">
              <p class="type-small font-semibold text-highlighted">도움이 되었나요?</p>
              <div class="mt-3 flex gap-2"><UButton size="xs" color="neutral" variant="outline" label="예" /><UButton size="xs" color="neutral" variant="outline" label="아니요" /></div>
              <p class="type-small mt-6 text-muted">답을 못 찾았다면</p>
              <UButton to="/support/contact" label="기술 문의" trailing-icon="i-lucide-arrow-right" variant="link" class="px-0" size="sm" />
            </div>
          </nav>
        </template>
      </UPage>
    </div>
  </div>
</template>

<style>
@reference "../../assets/css/main.css";
.docs-prose h1 { @apply type-h1 text-highlighted; }
.docs-prose h2 { @apply type-h3 mt-14 scroll-mt-32 text-highlighted; }
.docs-prose h3 { @apply type-title mt-8 scroll-mt-32 text-highlighted; }
.docs-prose > p, .docs-prose .lead, .docs-md > p { @apply type-body mt-4 text-toned; }
.docs-prose table { @apply mt-5 w-full border-t border-default text-left; }
.docs-prose th { @apply border-b border-default bg-muted px-4 py-3 type-small font-semibold text-highlighted; }
.docs-prose td { @apply border-b border-default px-4 py-3 type-small align-top text-default; }
.docs-md .md-label { @apply mt-6 inline-flex rounded-md bg-accent-soft px-2 py-0.5 text-[12px]/[18px] font-semibold text-accent; }
.docs-md .md-label + p, .docs-md .md-label + ul { @apply mt-2; }
.docs-md ul { @apply mt-3 list-disc space-y-1.5 ps-5 type-body text-toned marker:text-dimmed; }
.docs-md ul ul { @apply mt-1.5; }
.docs-md .md-more { @apply mt-3; }
.docs-md .md-more a { @apply type-small font-semibold text-accent no-underline hover:underline; }
.docs-md .md-more a::after { content: ' →'; }
.docs-md .md-table { @apply overflow-x-auto; }
.docs-prose a { @apply text-accent underline-offset-4 hover:underline; }
.docs-prose code { @apply rounded bg-elevated px-1.5 py-0.5 font-mono text-[0.875em] text-highlighted; }
.docs-prose pre code { @apply bg-transparent p-0 text-inherit; }
.docs-prose strong { @apply font-semibold text-highlighted; }
</style>
