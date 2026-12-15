<script setup lang="ts">
/**
 * 02 이런 상황에 씁니다 — 업무 장면 3(정적) + 연동 구조 2(카드 전체 링크).
 * ≥1024 3+2(아랫줄 왼쪽 이미지·오른쪽 글) · 640~1023 1열 가로(1:1) · <640 1열 세로. 이미지 16:10 고정.
 */
import type { ProductPage } from '~/data/products/types'
const props = defineProps<{ data: NonNullable<ProductPage['useCases']>, slug?: string }>()
const sceneIl = (i: number) => props.slug ? productIllust(props.slug, { at: 'scene', index: i }) : null
const structIl = (to: string) => props.slug ? productIllust(props.slug, { at: 'structure', to }) : null
</script>

<template>
  <section class="bb-section bg-muted" aria-labelledby="p02-title" data-section="product-use-cases">
    <div class="bb-container">
      <BbSectionHeader id="p02-title" :eyebrow="data.eyebrow" :title="data.title" layout="center" />
      <ul class="mt-12 grid gap-4 lg:mt-16 lg:gap-6" :class="data.scenes.length === 2 ? 'lg:grid-cols-2' : data.scenes.length >= 4 ? 'lg:grid-cols-2 xl:grid-cols-4' : 'lg:grid-cols-3'">
        <li v-for="(c, i) in data.scenes" :key="c.title" class="grid gap-5 rounded-2xl bg-default p-5 sm:grid-cols-2 sm:items-center sm:p-6 lg:grid-cols-1 lg:items-start" data-component="ProductSceneCard">
          <BbImageBox :caption="c.image.caption" :ref-id="c.image.ref" :icon="c.image.icon">
            <template v-if="sceneIl(i)" #default><component :is="sceneIl(i)!.comp" v-bind="sceneIl(i)!.props" /></template>
          </BbImageBox>
          <div class="lg:px-1 lg:pb-2">
            <p class="type-small font-semibold text-accent">{{ c.label }}</p>
            <h3 class="type-h3 mt-2 text-highlighted">{{ c.title }}<ConfirmTag v-if="i === 2 && data.review" :label="data.review" /></h3>
            <p class="type-body mt-2 text-toned">{{ c.desc }}</p>
          </div>
        </li>
      </ul>
      <ul v-if="data.structures.length" class="mt-4 grid gap-4 lg:mt-6 lg:grid-cols-2 lg:gap-6">
        <li v-for="c in data.structures" :key="c.title">
          <NuxtLink
            :to="c.to"
            class="group relative grid h-full gap-5 rounded-2xl bg-default p-5 ring ring-transparent transition-shadow hover:ring-accented sm:grid-cols-2 sm:items-center sm:p-6"
            data-component="ProductStructureCard"
          >
            <BbImageBox :caption="c.image.caption" :ref-id="c.image.ref" :icon="c.image.icon">
              <template v-if="structIl(c.to)" #default><component :is="structIl(c.to)!.comp" v-bind="structIl(c.to)!.props" /></template>
            </BbImageBox>
            <div class="pr-8">
              <p class="type-small font-semibold text-accent">{{ c.label }}</p>
              <h3 class="type-h3 mt-2 text-highlighted">{{ c.title }}</h3>
              <p class="type-body mt-2 text-toned">{{ c.desc }}</p>
            </div>
            <UIcon name="i-tabler-arrow-up-right" class="absolute top-5 right-5 size-6 text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-highlighted sm:top-6 sm:right-6" aria-hidden="true" />
          </NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>
