<script setup lang="ts">
/**
 * 백엔드 코드 패널 — 짙은 남색 + 청록·파랑·보라 코드 줄(글자 대신 막대). 실제 API 경로·필드 이름은 쓰지 않는다.
 */
withDefaults(defineProps<{ title?: string, status?: string, rows?: number }>(), { rows: 7 })
const palette = ['bg-brand-300', 'bg-teal-300', 'bg-violet-300', 'bg-white/35']
const seed = [[1, 18, 0, 30], [2, 12, 2, 22, 3, 16], [2, 24, 1, 14], [3, 10, 0, 34], [2, 16, 3, 20], [1, 14, 2, 28], [3, 26], [2, 10, 1, 18, 3, 12], [1, 20, 0, 16]]
</script>

<template>
  <div class="illust-code illust-float overflow-hidden rounded-[0.875em] ring-1 ring-white/10">
    <div class="flex items-center gap-[0.375em] border-b border-white/10 px-[0.875em] py-[0.5em]">
      <i class="size-[0.5em] rounded-full bg-white/25" /><i class="size-[0.5em] rounded-full bg-white/25" /><i class="size-[0.5em] rounded-full bg-white/25" />
      <span v-if="title" class="ml-[0.5em] text-[0.625em] font-bold tracking-[0.08em] text-white/70">{{ title }}</span>
    </div>
    <div class="space-y-[0.55em] px-[0.875em] py-[0.8em]">
      <div v-for="(row, r) in seed.slice(0, rows)" :key="r" class="flex items-center gap-[0.4em]" :style="{ paddingLeft: `${(r % 3) * 0.9}em` }">
        <span class="w-[1em] text-right font-mono text-[0.5em] text-white/25">{{ r + 1 }}</span>
        <template v-for="(v, k) in row" :key="k">
          <i v-if="k % 2 === 1" class="block h-[0.375em] rounded-full" :class="palette[row[k - 1]!]" :style="{ width: `${v}%` }" />
        </template>
      </div>
      <p v-if="status" class="pt-[0.2em] font-mono text-[0.6875em] font-bold text-teal-300">● {{ status }}</p>
    </div>
  </div>
</template>
