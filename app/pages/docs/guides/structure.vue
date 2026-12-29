<script setup lang="ts">
/** 5. API 개발 문서 · 가이드 › 기본구조 — 화면설계서 p-docs 원문(문서 셸 시안). 실제 문서는 dev2 문서 사이트. */
definePageMeta({ footer: false })
useSeoMeta({ title: '바로빌 연동 기본구조 · API 개발 문서', description: '파트너, 회원사, 인증키가 무엇이고 어떻게 이어지는지 한 장으로 설명합니다.' })
const toc = [{ id: 'overview', label: '한눈에 보는 구조' }, { id: 'terms', label: '용어' }, { id: 'which', label: '내 경우는 어느 쪽인가요' }, { id: 'stuck', label: '자주 막히는 곳' }]
const chain = ['개발자 계정', '파트너', '회원사', '바로빌 API', '국세청·은행·카드사']
const chainSub = ['', '인증키: 테스트 · 운영', '사업자번호 단위 · 인증서 · 명의 발행', '', '']
const terms = [
  ['파트너', '바로빌 API를 연동하는 회사. 인증키를 받습니다'],
  ['회원사', '파트너 아래에서 실제로 발행·조회하는 사업자. 사업자번호 단위입니다'],
  ['인증키', '테스트용과 운영용이 함께 발급됩니다. 유효기간이 없습니다'],
  ['연동 방식', 'REST(JSON)와 SOAP를 함께 제공합니다'],
  ['테스트 환경 / 운영', '테스트 환경에서 개발하고, 인증키와 API 주소만 바꿔 운영으로 전환합니다. 별도 신청은 없습니다. 조회 상품(홈택스 · 카드 · 계좌)은 운영 환경에서 다시 신청합니다. 테스트에서는 세금계산서 · 현금영수증의 국세청 실전송만 빠집니다']
]
const stuck = [
  { q: '가입코드에는 무엇을 넣나요?' },
  { q: '"이미 등록된" 오류가 나요' },
  { q: '사업자가 여러 개예요', a: '같은 파트너 아래 회원사로 추가합니다' },
  { q: '사업자번호가 바뀌었어요', a: '새로 가입하고 아이디도 새로 만들어야 합니다' }
]
</script>

<template>
  <DocsShell :crumb="['가이드', '시작하기', '기본구조']" :toc="toc" :prev="{ label: '빠른 시작', to: '/docs/guides/quickstart' }" :next="{ label: '계정 준비하기', to: '/docs/guides/accounts' }">
    <h1>바로빌 연동 기본구조</h1>
    <p class="lead">파트너, 회원사, 인증키가 무엇이고 어떻게 이어지는지 한 장으로 설명합니다.</p>
    <div class="mt-6 flex flex-wrap gap-2">
      <UButton size="sm" color="neutral" variant="outline" icon="i-lucide-file-down" label="페이지 md로 저장" />
      <UButton size="sm" color="neutral" variant="outline" icon="i-lucide-sparkles" label="AI 도구에서 열기" />
      <UButton size="sm" variant="link" to="/docs/guides/ai-tools" label="AI 에이전트 연결 (문서 MCP)" trailing-icon="i-lucide-arrow-right" />
      <ConfirmTag label="md 저장 · AI 도구에서 열기: 출시 조건" />
    </div>

    <h2 id="overview">한눈에 보는 구조</h2>
    <ol class="mt-5 grid gap-2 rounded-2xl bg-muted p-5 sm:grid-cols-5" aria-label="연동 구조">
      <li v-for="(c, i) in chain" :key="c" class="relative rounded-xl bg-default p-4 text-center" :class="i === 1 && 'ring-2 ring-primary'">
        <p class="type-small font-semibold text-highlighted">{{ c }}</p>
        <p v-if="chainSub[i]" class="type-caption mt-1 text-muted">{{ chainSub[i] }}</p>
      </li>
    </ol>

    <h2 id="terms">용어</h2>
    <table><thead><tr><th class="w-40">용어</th><th>뜻</th></tr></thead><tbody><tr v-for="t in terms" :key="t[0]"><td class="font-semibold">{{ t[0] }}</td><td>{{ t[1] }}</td></tr></tbody></table>

    <h2 id="which">내 경우는 어느 쪽인가요</h2>
    <div class="mt-5 grid gap-3 sm:grid-cols-2">
      <div class="rounded-xl p-5 ring ring-default"><h3 class="!mt-0">우리 회사만 쓴다</h3><p class="type-small mt-2 text-toned">우리 회사 = 파트너, 우리 법인·지점 = 회원사</p></div>
      <div class="rounded-xl p-5 ring ring-default"><h3 class="!mt-0">우리 고객에게 제공한다</h3><p class="type-small mt-2 text-toned">우리 서비스 = 파트너, 고객사 = 회원사</p></div>
    </div>

    <h2 id="stuck">자주 막히는 곳</h2>
    <UAccordion class="mt-4" :items="stuck.map(s => ({ label: s.q, content: s.a ?? '' }))" :ui="{ item: 'border-default', trigger: 'type-body font-semibold' }">
      <template #body="{ item }">
        <p v-if="item.content" class="type-small text-toned">{{ item.content }}</p>
        <p v-else class="type-small text-muted">답변 문구 확정 전<ConfirmTag label="화면설계서에 답변 미작성" /></p>
      </template>
    </UAccordion>
  </DocsShell>
</template>
