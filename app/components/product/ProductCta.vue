<script setup lang="ts">
/** 하단 CTA(공통 CTA 템플릿) · DARK — H2 · 버튼 2(주·보조) · 문서 링크 · 체크 3 */
import type { ProductPage } from '~/data/products/types'
defineProps<{ data: ProductPage['cta'] }>()
</script>

<template>
  <section class="bb-section bg-brand-surface" aria-labelledby="p-cta-title" data-section="product-cta">
    <div class="bb-container text-center">
      <h2 id="p-cta-title" class="type-h1 text-white">{{ data.title[0] }}<br>{{ data.title[1] }}</h2>
      <p v-if="data.lead" class="type-lead mx-auto mt-4 max-w-2xl text-neutral-300">{{ data.lead }}</p>
      <div class="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
        <UButton :to="data.primary.to" :label="data.primary.label" trailing-icon="i-lucide-arrow-right" size="xl" class="justify-center" />
        <UButton v-if="data.secondary" :to="data.secondary.to" :label="data.secondary.label" size="xl" color="neutral" variant="outline" class="justify-center bg-transparent text-white ring-white/30 hover:bg-white/10" />
      </div>
      <UButton v-if="data.docs" :to="data.docs.to" :target="data.docs.external ? '_blank' : undefined" :label="data.docs.label" trailing-icon="i-lucide-arrow-right" variant="link" color="neutral" class="mt-6 text-neutral-300 hover:text-white" />
      <ul v-if="data.checks?.length" class="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2">
        <li v-for="c in data.checks" :key="c" class="type-small flex items-center gap-1.5 text-neutral-300">
          <UIcon name="i-tabler-circle-check" class="size-4 text-brand-300" />{{ c }}
        </li>
      </ul>
    </div>
  </section>
</template>
