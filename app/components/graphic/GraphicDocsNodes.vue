<script setup lang="ts">
/** WHY 카드 2 — 코드 스니펫 + 문서 자원 노드(Docs · OpenAPI · MCP · SDK · Sandbox · REST · SOAP). AI가 API를 호출하는 장면 아님. 글자는 13px 이상, 장식용 코드 줄은 회색 막대(2026-12-15 UX 검토) */
const nodes = [
  { t: 'Docs', main: true }, { t: 'OpenAPI', main: true }, { t: 'SDK', main: true },
  { t: 'MCP' }, { t: 'Sandbox' }, { t: 'REST API' }, { t: 'SOAP API' }
]
</script>

<template>
  <div data-component="GraphicDocsNodes" class="grid h-full grid-cols-[1.1fr_1fr] gap-3">
    <div class="flex flex-col justify-center gap-2 rounded-lg bg-neutral-900 p-3" aria-hidden="true">
      <span class="block h-2 w-3/5 rounded-full bg-neutral-600" />
      <span class="block h-2 w-4/5 rounded-full bg-brand-300/60" />
      <span class="block h-2 w-2/3 rounded-full bg-neutral-600" />
      <span class="block h-2 w-1/2 rounded-full bg-neutral-600" />
      <p class="mt-1 font-mono text-[13px] font-semibold leading-5 text-emerald-300">200 OK</p>
    </div>
    <ul class="flex flex-wrap content-center gap-1.5" aria-label="개발 문서 자원">
      <li v-for="n in nodes" :key="n.t" class="rounded-md px-2 py-1 font-semibold" :class="n.main ? 'bg-default text-[13px] leading-5 text-highlighted ring-1 ring-default' : 'bg-default/60 text-[13px] leading-5 text-muted ring-1 ring-default'">{{ n.t }}</li>
    </ul>
  </div>
</template>
