<script setup lang="ts">
/** WHY 카드 2 — 코드 스니펫 + 문서 자원 노드(Docs · OpenAPI · MCP · SDK · Sandbox · REST · SOAP). AI가 API를 호출하는 장면 아님 */
const nodes = [
  { t: 'Docs', main: true }, { t: 'OpenAPI', main: true }, { t: 'SDK', main: true },
  { t: 'MCP' }, { t: 'Sandbox' }, { t: 'REST API' }, { t: 'SOAP API' }
]
</script>

<template>
  <div data-component="GraphicDocsNodes" class="grid h-full grid-cols-[1.1fr_1fr] gap-3">
    <div class="rounded-lg bg-neutral-900 p-3 font-mono text-[10px] leading-[16px] text-neutral-300" aria-hidden="true">
      <p class="text-neutral-500">// 전자세금계산서 발행</p>
      <p><span class="text-brand-300">const</span> res = <span class="text-brand-300">await</span></p>
      <p class="pl-2">barobill.taxInvoice</p>
      <p class="pl-4">.issue(invoice)</p>
      <p class="mt-1 text-emerald-300">// 200 OK</p>
    </div>
    <ul class="flex flex-wrap content-center gap-1.5" aria-label="개발 문서 자원">
      <li v-for="n in nodes" :key="n.t" class="rounded-md px-2 py-1 font-semibold" :class="n.main ? 'bg-default text-[12px] text-highlighted ring-1 ring-default' : 'bg-default/60 text-[11px] text-muted ring-1 ring-default'">{{ n.t }}</li>
    </ul>
  </div>
</template>
