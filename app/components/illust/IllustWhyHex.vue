<script setup lang="ts">
/** 메인 02 연동 편의성 · 시안 3(REF-118) — 육각 노드(OpenAPI · llms.txt · DOCS · MCP) → REST 코드 창 + 아래 입력 칸. MCP는 준비되면 넣는다(showMcp). 캔버스 20×16em */
withDefaults(defineProps<{ showMcp?: boolean }>(), { showMcp: true })
const hex = [
  { t: 'OpenAPI', x: 3.9, y: 0.4 },
  { t: 'llms.txt', x: 0, y: 2.7 },
  { t: 'DOCS', x: 3.9, y: 5, on: true },
  { t: 'MCP', x: 0, y: 7.3, mcp: true }
]
</script>

<template>
  <IllustStage label="OpenAPI, llms.txt, 문서, MCP가 코드 창으로 이어지는 모습" :ratio="1.25" :units="20">
    <IllustRestWindow :rows="7" class="absolute top-[0.6em] left-[9.8em] w-[12em]" />
    <span class="absolute top-[2.6em] left-[8.3em] w-[1.5em] border-t border-accent-line" aria-hidden="true" />
    <span class="absolute top-[7.2em] left-[8.3em] w-[1.5em] border-t border-accent-line" aria-hidden="true" />
    <template v-for="h in hex" :key="h.t">
      <div v-if="!h.mcp || showMcp" class="absolute h-[4.4em] w-[5em]" :style="{ left: `${h.x}em`, top: `${h.y}em` }">
        <svg viewBox="0 0 100 88" preserveAspectRatio="none" class="size-full overflow-visible" aria-hidden="true">
          <path d="M27 2 H73 a6 6 0 0 1 5.2 3 L98 41 a6 6 0 0 1 0 6 L78.2 83 a6 6 0 0 1 -5.2 3 H27 a6 6 0 0 1 -5.2 -3 L2 47 a6 6 0 0 1 0 -6 L21.8 5 a6 6 0 0 1 5.2 -3 Z" :style="{ fill: h.on ? 'var(--bb-accent-soft)' : 'var(--ui-bg)', stroke: h.on ? 'var(--ui-primary)' : 'var(--ui-border-accented)' }" stroke-width="1.5" vector-effect="non-scaling-stroke" />
        </svg>
        <span class="absolute inset-0 grid place-items-center font-mono text-[0.6875em] font-bold" :class="h.on ? 'text-accent' : 'text-highlighted'">{{ h.t }}</span>
      </div>
    </template>
    <div class="illust-float absolute top-[11.6em] left-[2em] flex w-[18em] items-center gap-[0.55em] rounded-[0.75em] bg-default py-[0.55em] pr-[0.8em] pl-[0.55em] ring-1 ring-accent-line">
      <span class="grid size-[2em] shrink-0 place-items-center rounded-[0.5em] bg-primary text-inverted"><UIcon name="i-lucide-sparkles" class="size-[1.1em]" /></span>
      <span class="flex-1 truncate text-[0.8125em] font-semibold text-highlighted">세금계산서 발행 코드 작성</span>
      <UIcon name="i-tabler-arrow-up" class="size-[1.1em] text-accent" />
    </div>
  </IllustStage>
</template>
