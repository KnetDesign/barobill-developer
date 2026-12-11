<script setup lang="ts">
/** 업무 입력 화면(창 안) — 제목 · 입력칸(라벨/값) · 버튼 */
withDefaults(defineProps<{ title: string, fields: [string, string][], button?: string }>(), {})
</script>

<template>
  <div class="p-[1em]">
    <p class="text-[0.75em] font-bold text-highlighted">{{ title }}</p>
    <dl class="mt-[0.625em] space-y-[0.5em]">
      <div v-for="f in fields" :key="f[0]"><dt class="text-[0.5625em] text-muted">{{ f[0] }}</dt><dd class="mt-[0.2em] truncate rounded-[0.4em] px-[0.6em] py-[0.35em] text-[0.6875em] text-highlighted ring-1 ring-default">{{ f[1] }}</dd></div>
    </dl>
    <span v-if="button" class="mt-[0.75em] block rounded-[0.5em] bg-primary py-[0.45em] text-center text-[0.6875em] font-semibold text-inverted">{{ button }}</span>
  </div>
</template>
