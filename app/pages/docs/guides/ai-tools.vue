<script setup lang="ts">
/** 5-2. AI 에이전트 연결 (문서 MCP) — 화면설계서 p-mcp 원문. 문서 MCP는 API를 호출하지 않는다. 서버 주소·지원 도구는 확인 전(가짜 주소 금지). */
definePageMeta({ footer: false })
useSeoMeta({ title: 'AI 에이전트 연결 (문서 MCP) · API 개발 문서', description: '문서 MCP를 연결하면 AI 에이전트가 바로빌 API 개발 문서를 직접 읽고, 연동 코드를 쓰는 일을 돕습니다.' })
const toc = [{ id: 'scope', label: '하는 일과 하지 않는 일' }, { id: 'connect', label: '연결하기' }, { id: 'verify', label: '연결됐는지 확인하기' }, { id: 'other', label: '다른 방법' }]
const tools = ['도구 1', '도구 2', '도구 3'].map(label => ({ label, slot: 'tool' as const }))
</script>

<template>
  <DocsShell :crumb="['가이드', '연동하기', 'AI 에이전트 연결']" :toc="toc" :prev="{ label: '요금 정책', to: '/docs/guides/billing' }" :next="{ label: '빠른 시작', to: '/docs/guides/quickstart' }">
    <h1>AI 에이전트 연결 (문서 MCP)</h1>
    <p class="lead">문서 MCP를 연결하면 AI 에이전트가 바로빌 API 개발 문서를 직접 읽고, 연동 코드를 쓰는 일을 돕습니다. 문서 MCP는 API를 호출하지 않습니다.<ConfirmTag label="문구 (제안)" /></p>

    <h2 id="scope">문서 MCP가 하는 일과 하지 않는 일</h2>
    <div class="mt-5 grid gap-3 sm:grid-cols-2">
      <div class="rounded-xl bg-accent-soft p-5"><p class="flex items-center gap-2 type-title text-highlighted"><UIcon name="i-tabler-circle-check" class="size-5 text-accent" />하는 일</p><p class="type-small mt-2 text-default">AI 에이전트가 바로빌 API 개발 문서(가이드 · REST · SOAP · 오류코드)를 찾아 읽고, 그 내용을 바탕으로 연동 코드 작성을 돕습니다.</p></div>
      <div class="rounded-xl bg-muted p-5"><p class="flex items-center gap-2 type-title text-highlighted"><UIcon name="i-tabler-circle-x" class="size-5 text-muted" />하지 않는 일</p><p class="type-small mt-2 text-default">바로빌 API를 호출하지 않습니다. 발행 · 조회 · 발송 같은 실제 요청은 우리 코드에서 인증키로 보냅니다.</p></div>
    </div>

    <h2 id="connect">연결하기</h2>
    <UTabs :items="tools" class="mt-5" variant="link">
      <template #tool>
        <div class="rounded-xl bg-inverted p-5 font-mono text-[13px] leading-6 text-inverted dark:text-toned dark:bg-elevated dark:ring dark:ring-default">
          <p class="opacity-60">// 연결 설정 예시 자리 — 지원 도구별 설정 파일 위치와 형식</p>
          <p class="opacity-60">// MCP 서버 주소: 확인 필요</p>
        </div>
        <p class="type-caption mt-2"><ConfirmTag label="지원 도구 · MCP 서버 주소 확인 전 (가짜 주소·서버 이름 금지)" /></p>
      </template>
    </UTabs>
    <p>설정 후 AI 에이전트를 다시 시작하면 연결됩니다.</p>

    <h2 id="verify">연결됐는지 확인하기</h2>
    <p>예시 질문을 AI 에이전트에 물어 보세요.</p>
    <ul class="mt-3 space-y-2">
      <li class="rounded-lg bg-muted px-4 py-3 type-small text-default">"바로빌 문서에서 전자세금계산서 발행 절차를 찾아서 정리해 줘"</li>
      <li class="rounded-lg bg-muted px-4 py-3 type-small text-default">"계좌 통합 조회의 수집 주기 설명을 문서에서 찾아 줘"</li>
    </ul>
    <UAlert class="mt-5" color="warning" variant="subtle" icon="i-tabler-alert-triangle" title="인증키는 AI 도구 대화에 붙여 넣지 마세요" description="문서 MCP는 인증키가 필요 없습니다. 인증키는 환경 변수 등 우리 코드 쪽에서 관리합니다." />

    <h2 id="other">다른 방법</h2>
    <div class="mt-5 grid gap-3 sm:grid-cols-2">
      <div class="rounded-xl p-5 ring ring-default"><h3 class="!mt-0">페이지 마크다운 버전</h3><p class="type-small mt-2 text-toned">문서 페이지를 마크다운으로 저장해 AI 도구에 붙여 넣기</p></div>
      <div class="rounded-xl p-5 ring ring-default"><h3 class="!mt-0">llms.txt</h3><p class="type-small mt-2 text-toned">AI 도구가 읽는 문서 목록 파일</p></div>
    </div>
  </DocsShell>
</template>
