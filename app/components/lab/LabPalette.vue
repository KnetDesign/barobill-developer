<script setup lang="ts">
defineProps<{ palette: (string | number)[][], labels?: boolean }>()
</script>

<template>
  <div>
    <div class="flex h-2.5 w-full overflow-hidden" role="img" :aria-label="'측정 팔레트 ' + palette.map(p => `${p[0]} ${p[1]}%`).join(', ')">
      <span v-for="(c, i) in palette" :key="i" :style="{ background: String(c[0]), flexGrow: Math.max(1, Number(c[1])) }" />
    </div>
    <div v-if="labels" class="mt-3 grid gap-1.5">
      <div v-for="(c, i) in palette" :key="i" class="flex items-center gap-2.5 text-[13px]">
        <span class="size-4 shrink-0 border border-[var(--lab-line)]" :style="{ background: String(c[0]) }" />
        <span class="lab-mono">{{ c[0] }}</span>
        <span class="lab-mono lab-dim ml-auto">{{ c[1] }}%</span>
      </div>
    </div>
  </div>
</template>
