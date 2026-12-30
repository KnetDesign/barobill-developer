<script setup lang="ts">
/**
 * API 상품 상세(1-1 ~ 1-13) 공통 템플릿 — data/products/{slug}.ts 만 채우면 같은 골격으로 나온다.
 * 섹션 순서(화면설계서 1-1 기준): Hero → 로고·숫자 → 02 활용 → 03 기능·사양 → 03-2 연동·보안 → 04 시작 → 05 함께 → 06 FAQ → CTA
 */
import { products } from '~/data/products'
const route = useRoute()
const page = computed(() => products[route.params.slug as string])
useSeoMeta({
  title: () => page.value?.seo.title ?? '바로빌 개발자센터',
  description: () => page.value?.seo.description
})
</script>

<template>
  <div v-if="page" :data-product="page.slug">
    <ProductHero :data="page.hero" :slug="page.slug" />
    <ProductProof :logos="page.logos" :stats="page.stats" />
    <ProductUseCases v-if="page.useCases" :data="page.useCases" :slug="page.slug" />
    <ProductFeatures v-if="page.features" :data="page.features" />
    <ProductSecurity v-if="page.security" :data="page.security" />
    <BbStartSection />
    <ProductRelated v-if="page.related" :data="page.related" />
    <ProductFaq v-if="page.faq" :data="page.faq" />
    <ProductCta :data="page.cta" />
  </div>
  <div v-else class="bb-container bb-section">
    <UBreadcrumb :items="[{ label: '홈', to: '/' }, { label: 'API 상품' }]" />
    <h1 class="type-h1 mt-6 text-highlighted">준비 중인 상품 페이지입니다</h1>
    <p class="type-body mt-4 text-toned">전자세금계산서 페이지 방향이 확정되면 같은 골격으로 제작합니다.</p>
    <UButton to="/api/tax-invoice" class="mt-8" variant="outline" color="neutral" label="전자세금계산서 보기" />
  </div>
</template>
