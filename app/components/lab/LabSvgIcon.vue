<script setup lang="ts">
/** 자체 포함 SVG 아이콘 — iframe(shadow DOM) 안에서도 외부 의존 없이 렌더 */
import { LAB_ICONS } from '~/utils/lab-registry'
const props = defineProps<{ name: string }>()
const body = computed(() => LAB_ICONS[props.name] ?? LAB_ICONS.check)
</script>

<template>
  <svg class="bbl-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" v-html="body" />
</template>
