<script setup lang="ts">
/** 함수 명세 파라미터 목록 — 이름 · 형식 · 필수 · 설명 · 값 목록, 객체는 하위 필드를 펼쳐 본다(토스 개발자센터 방식). */
import type { Param } from '~/utils/docsMarkdown'

const props = withDefaults(defineProps<{ params: Param[], depth?: number }>(), { depth: 0 })
const open = ref<Record<string, boolean>>({})
const reqTone = (r: string) => r === '필수' ? 'text-accent' : r === '조건부' ? 'text-toned' : 'text-dimmed'
</script>

<template>
  <ul class="divide-y divide-default" :class="depth ? 'rounded-xl border border-default px-4' : 'border-y border-default'">
    <li v-for="p in props.params" :key="p.path" class="py-4">
      <div class="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <code class="font-mono text-[14px]/[20px] font-semibold text-highlighted">{{ p.name }}</code>
        <span class="font-mono text-[12px]/[16px] text-muted">{{ p.type }}</span>
        <span class="text-[12px]/[16px] font-semibold" :class="reqTone(p.required)">{{ p.required }}</span>
      </div>
      <p v-if="p.desc" class="type-small mt-1.5 text-toned" v-html="inline(p.desc)" />
      <ul v-if="p.enums.length" class="mt-2.5 flex flex-wrap gap-1.5">
        <li v-for="e in p.enums" :key="e.value" class="inline-flex items-center gap-1.5 rounded-md bg-muted px-2 py-1 text-[12px]/[16px]">
          <code class="font-mono font-semibold text-highlighted">{{ e.value }}</code><span v-if="e.label" class="text-muted">{{ e.label }}</span>
        </li>
      </ul>
      <template v-if="p.children.length">
        <UButton size="xs" color="neutral" variant="outline" class="mt-3 rounded-full" :trailing-icon="open[p.path] ? 'i-lucide-minus' : 'i-lucide-plus'" :label="open[p.path] ? '하위 필드 닫기' : `하위 필드 ${p.children.length}개 보기`" @click="open[p.path] = !open[p.path]" />
        <div v-if="open[p.path]" class="mt-3"><ApiParamList :params="p.children" :depth="depth + 1" /></div>
      </template>
    </li>
  </ul>
</template>
