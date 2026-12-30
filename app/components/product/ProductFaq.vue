<script setup lang="ts">
/** 06 FAQ — 공통 FAQ 섹션(BbFaqSection) 사용. Nuxt UI 기본 화살표 */
import type { ProductPage } from '~/data/products/types'
defineProps<{ data: NonNullable<ProductPage['faq']> }>()
</script>

<template>
  <BbFaqSection id="p06-title" :title="data.title" :items="data.items" data-section="product-faq" />
</template>
