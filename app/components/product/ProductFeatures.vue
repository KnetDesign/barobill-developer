<script setup lang="ts">
/**
 * 03 주요 기능 — 기능 카드 6(≥1024 3열 · 640~1023 2열 · <640 1열) + 사양 표(항목|내용 2열, 항목 칸 640~767 140 · <640 96).
 */
import type { ProductPage } from '~/data/products/types'
withDefaults(defineProps<{ data: NonNullable<ProductPage['features']>, sectionId?: string, tone?: 'default' | 'muted' }>(), { sectionId: 'p03-title', tone: 'default' })
</script>

<template>
  <section :class="['bb-section', tone === 'muted' ? 'bg-muted' : 'bg-default']" :aria-labelledby="sectionId" data-section="product-features">
    <div class="bb-container">
      <BbSectionHeader :id="sectionId" :eyebrow="data.eyebrow" :title="data.title" layout="center" />
      <ul v-if="data.items.length" class="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
        <li v-for="f in data.items" :key="f.title" :class="['rounded-2xl p-6 lg:p-8', tone === 'muted' ? 'bg-default' : 'bg-muted']" data-component="ProductFeatureCard">
          <span class="grid size-12 place-items-center rounded-xl bg-default text-accent">
            <UIcon :name="f.icon" class="size-6" />
          </span>
          <h3 class="type-title mt-6 text-highlighted">{{ f.title }}</h3>
          <p class="type-body mt-2 text-toned">{{ f.desc }}</p>
        </li>
      </ul>
      <p v-if="data.note" class="type-small mt-4 text-muted">{{ data.note }}</p>

      <div v-if="data.spec.length" class="mt-12 lg:mt-16">
        <table class="w-full border-t-2 border-inverted text-left" data-component="ProductSpecTable">
          <caption class="sr-only">{{ data.title }} 사양</caption>
          <thead class="sr-only"><tr><th scope="col">항목</th><th scope="col">내용</th></tr></thead>
          <tbody>
            <tr v-for="row in data.spec" :key="row.label" class="border-b border-default align-top">
              <th scope="row" class="w-24 py-4 pr-4 font-semibold text-highlighted max-sm:text-[13px] max-sm:leading-5 sm:w-[140px] sm:type-body md:w-[240px] md:py-5">{{ row.label }}</th>
              <td class="py-4 text-toned max-sm:text-[13px] max-sm:leading-5 sm:type-body md:py-5">
                <ul class="space-y-1">
                  <li v-for="(line, i) in row.lines" :key="i">
                    <template v-if="typeof line === 'string'">{{ line }}</template>
                    <NuxtLink v-else :to="line.to" class="inline-flex items-center gap-1 font-semibold text-accent hover:underline">
                      {{ line.label }} <UIcon name="i-lucide-arrow-right" class="size-4" />
                    </NuxtLink>
                  </li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>
        <div v-if="data.link" class="mt-8 flex justify-center">
          <UButton :to="data.link.to" :target="data.link.external ? '_blank' : undefined" :label="data.link.label" trailing-icon="i-lucide-arrow-right" color="neutral" variant="outline" size="lg" />
        </div>
      </div>
    </div>
  </section>
</template>
