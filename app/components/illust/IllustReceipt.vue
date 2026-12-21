<script setup lang="ts">
/** 현금영수증(REF-119) — 영수증 종이: 제목 · 용도 · 점선 구분 · 항목 · 공급가액+부가세=합계 · 승인번호 · 톱니 아래끝 */
defineProps<{ title: string, sub?: string, rows: [string, string][], item?: [string, string], amounts?: [string, string][], total: [string, string], foot?: [string, string] }>()
</script>

<template>
  <div class="relative bg-default px-[1.3em] pt-[1.2em] pb-[1.6em] ring-1 ring-default [mask:linear-gradient(#000,#000)_top/100%_calc(100%-0.6em)_no-repeat,conic-gradient(from_-45deg_at_bottom,#0000,#000_1deg_89deg,#0000_90deg)_bottom/1.2em_0.6em_repeat-x]">
    <p class="text-center text-[1.05em] font-extrabold text-highlighted">{{ title }}</p>
    <p v-if="sub" class="text-center text-[0.5625em] text-muted">({{ sub }})</p>
    <dl class="mt-[0.8em] space-y-[0.35em] border-t border-dashed border-(--ui-border-accented) pt-[0.7em] text-[0.5625em]">
      <div v-for="r in rows" :key="r[0]" class="flex justify-between"><dt class="text-muted">{{ r[0] }}</dt><dd class="font-mono font-semibold text-highlighted">{{ r[1] }}</dd></div>
    </dl>
    <p v-if="item" class="mt-[0.6em] flex justify-between border-t border-dashed border-(--ui-border-accented) pt-[0.6em] text-[0.625em] font-bold text-highlighted"><span>{{ item[0] }}</span><span class="font-mono">{{ item[1] }}</span></p>
    <dl class="mt-[0.6em] space-y-[0.3em] border-t border-dashed border-(--ui-border-accented) pt-[0.6em] text-[0.5625em]">
      <div v-for="r in amounts" :key="r[0]" class="flex justify-between"><dt class="text-muted">{{ r[0] }}</dt><dd class="font-mono text-toned">{{ r[1] }}</dd></div>
      <div class="flex items-end justify-between pt-[0.2em]"><dt class="text-[1.1em] font-bold text-highlighted">{{ total[0] }}</dt><dd class="text-[1.6em] font-extrabold text-highlighted">{{ total[1] }}</dd></div>
    </dl>
    <p v-if="foot" class="mt-[0.6em] flex justify-between border-t border-dashed border-(--ui-border-accented) pt-[0.6em] text-[0.5625em]"><span class="text-muted">{{ foot[0] }}</span><span class="font-mono font-semibold text-highlighted">{{ foot[1] }}</span></p>
    <div class="mt-[0.8em] flex h-[1.4em] gap-[0.15em] opacity-60"><i v-for="n in 34" :key="n" class="h-full bg-(--ui-text-dimmed)" :style="{ width: `${(n * 7) % 3 + 1}px` }" /></div>
  </div>
</template>
