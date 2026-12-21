<script setup lang="ts">
/** 스켈레톤 막대 — 글자 대신. tone: soft(연파랑) · blue(진한 강조) · gray · red · line(아주 옅게) */
withDefaults(defineProps<{ w?: string, tone?: 'soft' | 'blue' | 'gray' | 'red' | 'line' | 'primary', h?: string }>(), { w: '60%', tone: 'soft', h: '0.42em' })
const tones = { soft: 'bg-[#cfdcf8]', blue: 'bg-[#8db4f7]', gray: 'bg-[#dde2ea]', red: 'bg-[#f7a9b4]', line: 'bg-[#e9eef7]', primary: 'r2-blue' }
</script>

<template>
  <i class="block shrink-0 rounded-full" :class="tones[tone]" :style="{ width: w, height: h }" />
</template>
