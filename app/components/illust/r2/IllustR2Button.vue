<script setup lang="ts">
/** 레퍼런스 2 큰 파란 알약 버튼(아이콘 + 굵은 글자). tone green = 승인 */
withDefaults(defineProps<{ label: string, icon?: string, tone?: 'blue' | 'green', cursor?: boolean }>(), { tone: 'blue' })
</script>

<template>
  <span class="r2-shadow-sm relative inline-flex items-center justify-center gap-[0.45em] rounded-full px-[1.3em] py-[0.6em] text-white" :class="tone === 'green' ? 'r2-green rounded-[0.55em]' : 'r2-blue'">
    <UIcon v-if="icon" :name="icon" class="size-[1.1em] shrink-0" />
    <span class="text-[0.75em] font-bold whitespace-nowrap">{{ label }}</span>
    <UIcon v-if="cursor" name="i-tabler-pointer-filled" class="absolute -right-[0.5em] -bottom-[0.8em] size-[1.3em] text-[#1b2333] drop-shadow-[0_0_0.08em_white]" />
  </span>
</template>
