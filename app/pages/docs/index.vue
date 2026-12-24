<script setup lang="ts">
/**
 * API 개발 문서 홈 — 토스페이먼츠 개발자센터 문서 홈 구성 참고(검색 · 시작하기 · 레퍼런스 · 서비스 가이드 · 문제 해결).
 * 내용은 dev2 '바로빌 API 소개' 가이드 기준. 화면설계서에는 문서 홈 설계가 없어 시안 제안.
 */
import { guides, opCount, restCategories } from '~/data/docs'

useSeoMeta({ title: 'API 개발 문서 · 바로빌 개발자센터', description: '바로빌 REST · SOAP API 가이드와 레퍼런스' })

const start = [
  { step: '1', slug: 'quickstart', icon: 'i-lucide-rocket' },
  { step: '2', slug: 'accounts', icon: 'i-lucide-key-round' },
  { step: '3', slug: 'go-live', icon: 'i-lucide-server' }
]
const services = [
  { group: '문서', icon: 'i-lucide-file-text', items: [['세금계산서', 'taxinvoice-rules'], ['현금영수증', 'cashbill'], ['전자문서', 'edoc-issue']] },
  { group: '스크래핑', icon: 'i-lucide-database', items: [['홈택스', 'hometax-collect'], ['카드', 'card-collect'], ['계좌', 'bankaccount-collect'], ['사업자등록 상태', 'corpstate-check']] },
  { group: '메시징', icon: 'i-lucide-send', items: [['문자', 'sms-send'], ['카카오톡', 'kakaotalk-send'], ['팩스', 'fax-send']] }
]
const trouble = ['error-codes', 'symptoms', 'connection-issues', 'https-certificate']
const popular = [
  { label: '세금계산서 등록 + 발급', to: '/docs/rest/taxinvoice/register-and-issue-normal' },
  { label: '오류 코드', to: '/docs/guides/error-codes' },
  { label: '운영 전환', to: '/docs/guides/go-live' },
  { label: '관리번호(MgtKey)', to: '/docs/guides/mgt-key' }
]
</script>

<template>
  <DocsShell :crumb="[]" layout="home">
    <section class="border-b border-default bg-muted">
      <div class="bb-container py-16 lg:py-20">
        <p class="type-eyebrow text-accent">바로빌 개발자센터</p>
        <h1 class="type-h1 mt-3 text-highlighted">API 개발 문서</h1>
        <p class="type-body mt-4 max-w-[640px] text-toned">세금계산서 · 현금영수증 · 전자문서 발행, 홈택스 · 카드 · 계좌 수집, 문자 · 카카오톡 · 팩스 발송을 REST와 SOAP로 연동하는 방법을 안내합니다.</p>
        <div class="mt-8"><DocsSearch variant="hero" /></div>
        <div class="mt-5 flex flex-wrap items-center gap-2">
          <span class="type-small mr-1 text-muted">자주 찾는 문서</span>
          <UButton v-for="p in popular" :key="p.to" :to="p.to" :label="p.label" size="sm" color="neutral" variant="outline" class="rounded-full bg-default" />
        </div>
      </div>
    </section>

    <div class="bb-container bb-section space-y-20">
      <section>
        <BbSectionHeader eyebrow="처음이라면" title="테스트베드에서 운영까지 세 단계" />
        <ol class="mt-8 grid gap-4 md:grid-cols-3">
          <li v-for="s in start" :key="s.slug">
            <NuxtLink :to="`/docs/guides/${s.slug}`" class="group flex h-full flex-col rounded-2xl border border-default p-6 transition-colors hover:border-accent-line hover:bg-accent-soft">
              <div class="flex items-center justify-between"><span class="flex size-10 items-center justify-center rounded-xl bg-accent-soft text-accent"><UIcon :name="s.icon" class="size-5" /></span><span class="font-mono text-[13px] font-semibold text-dimmed">0{{ s.step }}</span></div>
              <p class="type-title mt-5 text-highlighted group-hover:text-accent">{{ guides[s.slug]!.title }}</p>
              <p class="type-small mt-2 text-toned">{{ guides[s.slug]!.desc }}</p>
            </NuxtLink>
          </li>
        </ol>
      </section>

      <section>
        <BbSectionHeader eyebrow="API 레퍼런스" title="같은 기능을 REST와 SOAP로" lead="두 방식 모두 같은 기능을 제공하고, 인증키는 방식별로 따로 발급합니다. 새로 연동한다면 REST를 권장합니다." />
        <ConfirmTag label="'REST 권장' 문구: 개발팀 확인" />
        <div class="mt-8 grid gap-4 md:grid-cols-2">
          <NuxtLink v-for="r in [{ k: 'rest', t: 'REST API', d: 'JSON · HTTPS · Bearer 인증', u: 'https://open-api.barobill.co.kr', n: `API ${opCount('rest')}개`, i: 'i-lucide-braces' }, { k: 'soap', t: 'SOAP API', d: 'SOAP XML · HTTPS · WSDL', u: 'https://ws.baroservice.com', n: `함수 ${opCount('soap')}개`, i: 'i-lucide-code-xml' }]" :key="r.k" :to="`/docs/${r.k}`" class="bb-surface-dark group relative overflow-hidden rounded-2xl bg-brand-surface p-7">
            <div class="flex items-center gap-3"><UIcon :name="r.i" class="size-6 text-accent" /><span class="type-h3 text-highlighted">{{ r.t }}</span><span class="ml-auto text-[13px] text-muted">{{ r.n }}</span></div>
            <p class="type-small mt-3 text-toned">{{ r.d }}</p>
            <code class="mt-6 block rounded-lg bg-default/40 px-3 py-2 font-mono text-[12.5px] text-default">{{ r.u }}</code>
            <span class="type-small mt-6 inline-flex items-center gap-1 font-semibold text-highlighted">레퍼런스 보기 <UIcon name="i-lucide-arrow-right" class="size-4 transition-transform group-hover:translate-x-0.5" /></span>
          </NuxtLink>
        </div>
        <ul class="mt-4 flex flex-wrap gap-2">
          <li v-for="c in restCategories" :key="c.slug"><UButton :to="`/docs/rest/${c.slug}`" :icon="c.icon" :label="c.title" size="sm" color="neutral" variant="soft" /></li>
        </ul>
      </section>

      <section>
        <BbSectionHeader eyebrow="서비스별 가이드" title="쓰려는 서비스부터 찾아보세요" />
        <div class="mt-8 grid gap-4 md:grid-cols-3">
          <div v-for="g in services" :key="g.group" class="rounded-2xl bg-muted p-6">
            <div class="flex items-center gap-2"><UIcon :name="g.icon" class="size-5 text-accent" /><p class="type-title text-highlighted">{{ g.group }}</p></div>
            <ul class="mt-4 space-y-1">
              <li v-for="[t, s] in g.items" :key="s"><NuxtLink :to="`/docs/guides/${s}`" class="group flex items-center justify-between rounded-lg px-2 py-2 type-small text-default hover:bg-default hover:text-accent">{{ t }}<UIcon name="i-lucide-chevron-right" class="size-4 text-dimmed group-hover:text-accent" /></NuxtLink></li>
            </ul>
          </div>
        </div>
      </section>

      <section class="grid gap-4 lg:grid-cols-2">
        <div class="rounded-2xl border border-default p-7">
          <p class="type-eyebrow text-accent">문제가 생겼다면</p>
          <ul class="mt-4 divide-y divide-default">
            <li v-for="s in trouble" :key="s"><NuxtLink :to="`/docs/guides/${s}`" class="group flex items-center gap-3 py-3"><span class="type-small font-semibold text-highlighted group-hover:text-accent">{{ guides[s]!.title }}</span><span class="type-caption ml-auto hidden max-w-[280px] truncate text-muted sm:block">{{ guides[s]!.desc }}</span></NuxtLink></li>
          </ul>
          <UButton class="mt-4 px-0" variant="link" size="sm" to="/support/contact" label="해결되지 않으면 기술 문의" trailing-icon="i-lucide-arrow-right" />
        </div>
        <NuxtLink to="/docs/guides/ai-tools" class="group flex flex-col rounded-2xl bg-accent-soft p-7">
          <p class="type-eyebrow text-accent">AI로 개발하기</p>
          <p class="type-h3 mt-3 text-highlighted">AI 코딩 도구에 바로빌 문서 연결</p>
          <p class="type-small mt-3 text-toned">MCP 서버와 llms.txt · 가이드 마크다운으로 Claude · ChatGPT · Cursor · VS Code에서 바로빌 문서를 읽게 합니다.</p>
          <span class="type-small mt-auto inline-flex items-center gap-1 pt-6 font-semibold text-accent">MCP 서버 연결 <UIcon name="i-lucide-arrow-right" class="size-4" /></span>
          <ConfirmTag label="MCP 서버 주소: 준비 중(dev2 표기)" />
        </NuxtLink>
      </section>
    </div>
  </DocsShell>
</template>
