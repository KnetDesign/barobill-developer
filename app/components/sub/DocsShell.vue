<script setup lang="ts">
/**
 * API 개발 문서 셸(시안) — 탭 3개(가이드 · REST API · SOAP API), 왼쪽 메뉴 고정, 오른쪽 목차.
 * 실제 문서는 dev2.dev.barobill.co.kr(Nuxt UI 문서 사이트)에서 운영 — 이 셸은 공통 토큰을 맞추기 위한 디자인 기준.
 */
defineProps<{ crumb: string[], toc: { id: string, label: string }[], prev?: { label: string, to: string }, next?: { label: string, to: string } }>()
const route = useRoute()
const nav = [
  { label: '시작하기', type: 'label' as const },
  { label: '기본구조', to: '/docs/guides/structure' },
  { label: '시작 3단계', to: '/docs/guides/quickstart' },
  { label: '운영 전환 체크리스트', to: '/docs/guides/go-live' },
  { label: '연동하기', type: 'label' as const },
  { label: '테스트 환경', to: '/docs/guides/test' },
  { label: 'AI 에이전트 연결 (문서 MCP)', to: '/docs/guides/ai-tools' },
  { label: '오류코드', type: 'label' as const },
  { label: '원인과 조치', to: '/docs/guides/errors' },
  { label: '서비스 가이드', type: 'label' as const },
  { label: '공통 기능', children: [{ label: '회원가입' }, { label: '요금결제' }, { label: '공동인증서 등록' }] },
  { label: '서비스별 가이드', children: [{ label: '전자세금계산서 · 계좌 · 카드 · 홈택스 …' }] }
]
const tabs = [{ label: '가이드', to: '/docs/guides/structure' }, { label: 'REST API', to: '/docs/rest' }, { label: 'SOAP API', to: '/docs/soap' }]
</script>

<template>
  <div class="bg-default" data-component="DocsShell">
    <div class="sticky top-(--ui-header-height) z-10 border-b border-default bg-default/90 backdrop-blur">
      <div class="bb-container flex h-12 items-center gap-6">
        <NuxtLink v-for="t in tabs" :key="t.label" :to="t.to" class="relative flex h-full items-center type-small font-semibold" :class="route.path.startsWith('/docs/guides') && t.label === '가이드' ? 'text-highlighted after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-primary' : 'text-muted hover:text-default'">{{ t.label }}</NuxtLink>
        <UButton class="ml-auto max-sm:hidden" size="sm" color="neutral" variant="outline" icon="i-lucide-search" label="문서 검색" trailing-icon="i-lucide-command"><template #trailing><UKbd value="⌘K" /></template></UButton>
      </div>
    </div>
    <div class="bb-container">
      <UPage>
        <template #left>
          <UPageAside>
            <UNavigationMenu :items="nav" orientation="vertical" highlight :ui="{ label: 'type-caption font-semibold text-muted px-2.5 pt-4', link: 'type-small' }" />
          </UPageAside>
        </template>
        <UPageBody>
          <UBreadcrumb :items="crumb.map(label => ({ label }))" />
          <article class="docs-prose mt-6"><slot /></article>
          <div class="mt-14 grid gap-3 border-t border-default pt-8 sm:grid-cols-2">
            <component :is="prev ? 'NuxtLink' : 'div'" :to="prev?.to" class="rounded-xl p-5 ring ring-default" :class="prev ? 'hover:ring-accented' : 'opacity-50'"><p class="type-caption text-muted">← 이전</p><p class="type-body mt-1 font-semibold text-highlighted">{{ prev?.label ?? '없음' }}</p></component>
            <NuxtLink v-if="next" :to="next.to" class="rounded-xl p-5 text-right ring ring-default hover:ring-accented"><p class="type-caption text-muted">다음 →</p><p class="type-body mt-1 font-semibold text-highlighted">{{ next.label }}</p></NuxtLink>
          </div>
          <div class="mt-8 flex flex-col gap-4 rounded-2xl bg-muted p-6 sm:flex-row sm:items-center sm:justify-between">
            <h3 class="type-title text-highlighted">파트너 등록만 하면 인증키 바로 발급</h3>
            <UButton to="/signup" label="테스트 시작하기" />
          </div>
        </UPageBody>
        <template #right>
          <nav class="sticky top-[calc(var(--ui-header-height)+4rem)] py-8 max-lg:hidden" aria-label="이 페이지">
            <p class="type-caption font-semibold text-muted">이 페이지</p>
            <ul class="mt-3 space-y-2 border-l border-default">
              <li v-for="t in toc" :key="t.id"><a :href="`#${t.id}`" class="-ml-px block border-l border-transparent pl-3 type-small text-toned hover:border-accented hover:text-highlighted">{{ t.label }}</a></li>
            </ul>
            <div class="mt-8 border-t border-default pt-6">
              <p class="type-small font-semibold text-highlighted">도움이 되었나요?</p>
              <div class="mt-3 flex gap-2"><UButton size="xs" color="neutral" variant="outline" label="예" /><UButton size="xs" color="neutral" variant="outline" label="아니요" /></div>
              <p class="type-small mt-6 text-muted">답을 못 찾았다면</p>
              <UButton to="/support/contact" label="이용문의" trailing-icon="i-lucide-arrow-right" variant="link" class="px-0" size="sm" />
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
.docs-prose h3 { @apply type-title mt-8 text-highlighted; }
.docs-prose > p, .docs-prose .lead { @apply type-body mt-4 text-toned; }
.docs-prose table { @apply mt-5 w-full border-t border-default text-left; }
.docs-prose th { @apply border-b border-default bg-muted px-4 py-3 type-small font-semibold text-highlighted; }
.docs-prose td { @apply border-b border-default px-4 py-3 type-small align-top text-default; }
</style>
