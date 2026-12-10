<script setup lang="ts">
/** 06 FAQ — 아코디언(첫 질문만 펼침, 한 번에 하나, 접혀도 답은 DOM 유지 · Nuxt UI 기본 화살표) */
import type { ProductPage } from '~/data/products/types'
defineProps<{ data: NonNullable<ProductPage['faq']> }>()
</script>

<template>
  <section class="bb-section bg-muted" aria-labelledby="p06-title" data-section="product-faq">
    <div class="bb-container grid gap-10 lg:grid-cols-12 lg:gap-8">
      <BbSectionHeader id="p06-title" :title="data.title" class="lg:col-span-4" />
      <UAccordion
        :items="data.items"
        default-value="0"
        :unmount-on-hide="false"
        class="lg:col-span-8"
        :ui="{ root: 'flex flex-col gap-3', item: 'rounded-xl bg-default px-6 border-0', trigger: 'py-5', body: 'pb-6' }"
      />
    </div>
  </section>
</template>
