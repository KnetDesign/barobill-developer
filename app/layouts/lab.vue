<script setup lang="ts">
import '~/assets/css/lab.css'
import { isConcept } from '~/data/lab/concepts'

const route = useRoute()
const c = computed(() => (isConcept(route.params.c) ? route.params.c : 'a'))
</script>

<template>
  <div class="lab flex min-h-dvh flex-col" :data-c="c">
    <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2">본문 바로가기</a>
    <LabHeader :c="c" />
    <main id="main" class="flex-1">
      <slot />
    </main>
    <LabFooter />
    <LabToolbar :c="c" />
  </div>
</template>
