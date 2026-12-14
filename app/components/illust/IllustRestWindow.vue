<script setup lang="ts">
/** 메인 02 연동 편의성 — REST 코드 창(오른쪽이 잘려 왼쪽만 보임). 실제 경로·필드 대신 한글 의사 경로 + 막대. REST/SOAP 탭 */
const props = withDefaults(defineProps<{ comment?: boolean, rows?: number }>(), { rows: 4 })
const all = [[0, 3.2, 4.6], [1, 2.4, 5.4], [1, 3.6, 3], [2, 2.2, 4], [1, 3, 3.6], [0, 2.8, 4.2], [0, 3.4, 2.6], [1, 2.6, 4.4]]
const list = computed(() => all.slice(0, props.rows))
</script>

<template>
  <div class="overflow-hidden rounded-[0.75em] bg-default ring-1 ring-default">
    <div class="flex items-center gap-[0.35em] border-b border-default px-[0.8em] py-[0.5em]">
      <i class="size-[0.45em] rounded-full bg-accented" /><i class="size-[0.45em] rounded-full bg-accented" /><i class="size-[0.45em] rounded-full bg-accented" />
      <span class="ml-[0.5em] rounded-[0.3em] bg-accent-soft px-[0.5em] font-mono text-[0.625em] leading-[1.6] font-bold text-accent">REST</span>
      <span class="font-mono text-[0.625em] font-semibold text-dimmed">SOAP</span>
    </div>
    <div class="space-y-[0.45em] px-[0.8em] py-[0.7em] font-mono text-[0.625em] whitespace-nowrap">
      <p v-if="comment" class="text-dimmed">// 전자세금계산서 발행</p>
      <p><span class="font-bold text-accent">POST</span> <span class="text-toned">{BASE}/세금계산서/발행</span></p>
      <div v-for="(r, i) in list" :key="i" class="flex items-center gap-[0.5em]" :style="{ paddingLeft: `${0.8 + r[0]! * 1.2}em` }">
        <i class="block h-[0.6em] shrink-0 rounded-full bg-accent-line" :style="{ width: `${r[1]}em` }" /><i class="block h-[0.6em] shrink-0 rounded-full bg-teal-200" :style="{ width: `${r[2]}em` }" />
      </div>
    </div>
  </div>
</template>
