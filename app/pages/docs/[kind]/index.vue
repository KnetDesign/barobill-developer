<script setup lang="ts">
/** REST · SOAP API 개요 — 공통 정보 + 서비스(분류) 카드. 원문: dev2 /docs/rest.md · /docs/soap.md */
import { categories, ops, opCount, type ApiKind } from '~/data/docs'

definePageMeta({ footer: false, validate: r => ['rest', 'soap'].includes(String(r.params.kind)) })
const route = useRoute()
const kind = computed(() => String(route.params.kind) as ApiKind)
const isRest = computed(() => kind.value === 'rest')
const label = computed(() => isRest.value ? 'REST API' : 'SOAP API')
const groups = ['공통', '문서', '스크래핑', '메시징'] as const
const basics = computed(() => isRest.value
  ? [['요청 · 응답', 'JSON (HTTPS)'], ['운영서버', 'https://open-api.barobill.co.kr'], ['테스트서버', 'https://test.open-api.barobill.co.kr'], ['인증', 'Authorization: Bearer {REST API 키} · Barobill-User-Id']]
  : [['요청 · 응답', 'SOAP XML (HTTPS)'], ['운영서버', 'https://ws.baroservice.com'], ['테스트서버', 'https://testws.baroservice.com'], ['인증 파라미터', 'CERTKEY · CorpNum · ID']])
useSeoMeta({ title: () => `${label.value} 개요 · API 개발 문서` })
</script>

<template>
  <DocsShell :crumb="[label, '개요']" layout="reference" :cta="false">
    <h1>{{ label }} 개요</h1>
    <p class="lead">{{ isRest ? '바로빌 REST API 는 JSON 으로 요청 · 응답합니다. 서비스를 골라 시작하세요.' : '바로빌 SOAP API 는 서비스마다 WSDL 을 제공합니다. 기존 연동을 이어 가는 파트너를 위한 문서입니다.' }}</p>

    <dl class="mt-8 grid overflow-hidden rounded-2xl border border-default sm:grid-cols-2">
      <div v-for="[k, v] in basics" :key="k" class="border-default p-5 even:sm:border-l [&:nth-child(n+2)]:border-t sm:[&:nth-child(2)]:border-t-0">
        <dt class="type-caption font-semibold text-muted">{{ k }}</dt>
        <dd class="mt-1.5 font-mono text-[13px]/[20px] break-all text-highlighted">{{ v }}</dd>
      </div>
    </dl>
    <div class="mt-4 flex flex-wrap gap-x-5 gap-y-2">
      <UButton variant="link" class="px-0" size="sm" :to="isRest ? '/docs/guides/rest-basics' : '/docs/guides/soap-basics'" :label="`${label} 기본`" trailing-icon="i-lucide-arrow-right" />
      <UButton variant="link" class="px-0" size="sm" to="/docs/guides/error-codes" label="오류 코드" trailing-icon="i-lucide-arrow-right" />
      <span class="type-small self-center text-muted">서비스 {{ categories(kind).length }}개 · {{ isRest ? 'API' : '함수' }} {{ opCount(kind) }}개</span>
    </div>

    <section v-for="g in groups" :key="g">
      <h2 :id="g">{{ g }}</h2>
      <ul class="mt-5 grid gap-3 sm:grid-cols-2">
        <li v-for="c in categories(kind).filter(x => x.group === g)" :key="c.slug">
          <NuxtLink :to="`/docs/${kind}/${c.slug}`" class="group flex h-full flex-col rounded-2xl border border-default p-5 no-underline! transition-colors hover:border-accent-line hover:bg-accent-soft">
            <div class="flex items-center gap-3">
              <span class="flex size-9 items-center justify-center rounded-lg bg-accent-soft text-accent"><UIcon :name="c.icon" class="size-5" /></span>
              <span class="type-title text-highlighted">{{ c.title }}</span>
              <span class="ml-auto text-[12px]/[16px] text-muted">{{ ops(kind)[c.slug]?.length ?? 0 }}개</span>
            </div>
            <p class="type-small mt-3 text-toned">{{ c.desc }}</p>
          </NuxtLink>
        </li>
      </ul>
    </section>
  </DocsShell>
</template>
