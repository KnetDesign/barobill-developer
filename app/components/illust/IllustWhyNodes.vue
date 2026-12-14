<script setup lang="ts">
/** 메인 02 연동 편의성 · 시안 2(REF-117) — 왼쪽 노드 3개(DOCS · AI-FRIENDLY · SANDBOX) → 점선 → REST 코드 창 + 아래 입력 칸. 캔버스 20×16em */
const nodes = [
  { t: 'DOCS', s: 'SDK · OpenAPI', icon: 'i-tabler-file-text' },
  { t: 'AI-FRIENDLY', s: 'llms.txt', icon: 'i-lucide-sparkles', on: true },
  { t: 'SANDBOX', s: 'cert key', icon: 'i-tabler-flask' }
]
</script>

<template>
  <IllustStage label="문서, AI 친화 문서, 샌드박스가 코드 창으로 이어지는 모습" :ratio="1.25" :units="20">
    <IllustRestWindow :rows="7" class="absolute top-[0.6em] left-[9.6em] w-[12em]" />
    <ul class="absolute top-[0.9em] left-0 w-[9.6em] space-y-[1.15em]">
      <li v-for="n in nodes" :key="n.t" class="relative flex items-center gap-[0.55em]">
        <span class="grid size-[2.4em] shrink-0 place-items-center rounded-[0.7em] ring-1" :class="n.on ? 'illust-float bg-primary text-inverted ring-primary' : 'bg-default text-accent ring-default'"><UIcon :name="n.icon" class="size-[1.2em]" /></span>
        <span class="min-w-0"><span class="block font-mono text-[0.6875em] font-bold text-highlighted">{{ n.t }}</span><span class="block font-mono text-[0.625em] text-muted">{{ n.s }}</span></span>
        <i class="absolute top-1/2 right-0 w-[1.4em] border-t border-dashed border-accent-line" aria-hidden="true" />
      </li>
    </ul>
    <div class="illust-float absolute top-[11.6em] left-[2em] flex w-[18em] items-center gap-[0.55em] rounded-[0.75em] bg-default py-[0.55em] pr-[0.8em] pl-[0.55em] ring-1 ring-accent-line">
      <span class="grid size-[2em] shrink-0 place-items-center rounded-[0.5em] bg-primary text-inverted"><UIcon name="i-lucide-sparkles" class="size-[1.1em]" /></span>
      <span class="flex-1 truncate text-[0.8125em] font-semibold text-highlighted">세금계산서 발행 코드 작성</span>
      <UIcon name="i-tabler-arrow-up" class="size-[1.1em] text-accent" />
    </div>
  </IllustStage>
</template>
