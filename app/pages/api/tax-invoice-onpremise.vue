<script setup lang="ts">
/**
 * 1-13 전자세금계산서 구축형 — 구축형 골격.
 * Hero → 도입이 필요한 기업 → 활용 범위·구성도 → 주요 기능 → 연동형 비교 → 사양 → 비용 방식 → 도입 절차 → FAQ → CTA
 * 기능·사양·FAQ·CTA는 상품 공통 컴포넌트를 그대로 쓴다.
 */
import { onprem as d } from '~/data/products/onprem'
import { type } from '~/ui.generated'
useSeoMeta({ title: d.seo.title, description: d.seo.description })
const steps = d.steps.items.map((s, i) => ({ ...s, value: i }))
</script>

<template>
  <div data-product="tax-invoice-onpremise">
    <!-- Hero -->
    <section aria-labelledby="op-hero-title" data-section="product-hero" class="bg-default">
      <div class="bb-container grid items-center gap-10 pt-12 pb-16 lg:grid-cols-2 lg:gap-8 lg:pt-20 lg:pb-24">
        <div>
          <p class="type-eyebrow text-accent">{{ d.hero.eyebrow }}</p>
          <h1 id="op-hero-title" class="type-display mt-4 text-highlighted">{{ d.hero.title }}</h1>
          <p class="type-lead mt-5 max-w-[540px] text-toned">{{ d.hero.description }}</p>
          <ul class="mt-6 flex flex-wrap gap-2">
            <li v-for="c in d.hero.chips" :key="c"><UBadge :label="c" color="neutral" variant="soft" size="lg" icon="i-tabler-package" /></li>
          </ul>
          <UButton :to="d.hero.primary.to" :label="d.hero.primary.label" size="xl" class="mt-8" />
        </div>
        <BbImageBox :caption="d.hero.image.caption" :icon="d.hero.image.icon" class="rounded-2xl" />
      </div>
    </section>

    <!-- 도입이 필요한 기업 -->
    <section class="bb-section bg-muted" aria-labelledby="op-fit-title" data-section="onprem-fit">
      <div class="bb-container">
        <BbSectionHeader id="op-fit-title" :eyebrow="d.fit.eyebrow" :title="d.fit.title" layout="center" />
        <ul class="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          <li v-for="c in d.fit.items" :key="c.title" class="rounded-2xl bg-default p-6 lg:p-8">
            <span class="grid size-12 place-items-center rounded-xl bg-accent-soft text-accent"><UIcon :name="c.icon" class="size-6" /></span>
            <p class="type-small mt-6 font-semibold text-accent">{{ c.label }}</p>
            <h3 class="type-title mt-2 text-highlighted">{{ c.title }}</h3>
            <p class="type-body mt-2 text-toned">{{ c.desc }}</p>
          </li>
        </ul>
        <p class="type-body mt-8 text-center text-toned">
          {{ d.fit.note }}
          <NuxtLink :to="d.fit.noteLink.to" class="ml-1 inline-flex items-center gap-1 font-semibold text-accent hover:underline">{{ d.fit.noteLink.label }}<UIcon name="i-lucide-arrow-right" class="size-4" /></NuxtLink>
        </p>
      </div>
    </section>

    <!-- 활용 범위 + 구성도 -->
    <section class="bb-section bg-default" aria-labelledby="op-scope-title" data-section="onprem-scope">
      <div class="bb-container grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div class="lg:col-span-5">
          <BbSectionHeader id="op-scope-title" :eyebrow="d.scope.eyebrow" :title="d.scope.title" />
          <ul class="mt-10 divide-y divide-default border-y border-default">
            <li v-for="s in d.scope.items" :key="s.title" class="py-5">
              <h3 class="type-title text-highlighted">{{ s.title }}</h3>
              <p class="type-body mt-1 text-toned">{{ s.desc }}</p>
              <UBadge v-if="s.sub" :label="s.sub" color="neutral" variant="subtle" size="sm" class="mt-2" />
            </li>
          </ul>
        </div>
        <!-- 구성도: 고객사 내부망(점선) 안 자사 시스템 → 모듈 / 밖 국세청·홈택스 / 바로빌(점선 연결) -->
        <figure class="lg:col-span-6 lg:col-start-7" data-component="GraphicOnpremDiagram" aria-label="구축형 구성도">
          <div class="rounded-2xl bg-muted p-5 sm:p-8">
            <div class="rounded-xl border-2 border-dashed border-accented bg-default p-5">
              <p class="type-caption font-semibold text-muted">{{ d.scope.diagram.inside.label }}</p>
              <div class="mt-4 flex items-center justify-center rounded-lg bg-inverted px-4 py-3 type-small font-semibold text-inverted">{{ d.scope.diagram.inside.system }}</div>
              <div class="mx-auto h-5 w-0.5 bg-accented" />
              <ul class="grid grid-cols-2 gap-2">
                <li v-for="m in d.scope.diagram.inside.modules" :key="m" class="rounded-lg bg-accent-soft px-3 py-3 text-center type-small font-semibold text-accent" :class="m.includes('선택') && 'border border-dashed border-accent-line bg-transparent'">{{ m }}</li>
              </ul>
            </div>
            <div class="mx-auto h-6 w-0.5 bg-accented" />
            <div class="grid grid-cols-3 gap-2">
              <div v-for="o in d.scope.diagram.outside" :key="o" class="rounded-lg bg-default px-3 py-3 text-center type-small font-semibold text-highlighted ring ring-default">{{ o }}</div>
              <div class="rounded-lg border border-dashed border-accented px-2 py-2 text-center">
                <p class="type-small font-semibold text-toned">{{ d.scope.diagram.vendor.label }}</p>
                <p class="text-[11px] leading-4 text-muted">{{ d.scope.diagram.vendor.desc }}</p>
              </div>
            </div>
          </div>
        </figure>
      </div>
    </section>

    <ProductFeatures :data="d.features" section-id="op-feat-title" tone="muted" />

    <!-- 연동형 vs 구축형 비교 -->
    <section class="bb-section bg-default" aria-labelledby="op-cmp-title" data-section="onprem-compare">
      <div class="bb-container">
        <BbSectionHeader id="op-cmp-title" :eyebrow="d.compare.eyebrow" :title="d.compare.title" layout="center" />
        <div class="mx-auto mt-12 max-w-4xl overflow-x-auto lg:mt-16">
          <table class="w-full min-w-[560px] text-left" data-component="OnpremCompareTable">
            <thead>
              <tr class="border-b-2 border-inverted">
                <th scope="col" class="w-1/4 py-4 type-small font-semibold text-muted">구분</th>
                <th v-for="c in d.compare.columns" :key="c.label" scope="col" class="py-4 type-title" :class="c.highlight ? 'text-accent' : 'text-highlighted'">
                  <NuxtLink v-if="c.to" :to="c.to" class="inline-flex items-center gap-1 hover:underline">{{ c.label }}<UIcon name="i-lucide-arrow-right" class="size-4" /></NuxtLink>
                  <template v-else>{{ c.label }}</template>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="r in d.compare.rows" :key="r.label" class="border-b border-default align-top">
                <th scope="row" class="py-5 type-body font-semibold text-highlighted">{{ r.label }}</th>
                <td v-for="(v, i) in r.values" :key="i" class="py-5 pr-4" :class="i === 1 && 'bg-accent-soft/50 pl-4'">
                  <p class="type-body text-default">{{ v[0] }}</p>
                  <p v-if="v[1]" class="type-small mt-1 text-muted">{{ v[1] }}</p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <ProductFeatures :data="d.spec" section-id="op-spec-title" tone="muted" />

    <!-- 비용 방식 -->
    <section class="bb-section bg-default" aria-labelledby="op-price-title" data-section="onprem-pricing">
      <div class="bb-container">
        <BbSectionHeader id="op-price-title" :eyebrow="d.pricing.eyebrow" :title="d.pricing.title" layout="center" />
        <ul class="mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-2 lg:mt-16 lg:gap-6">
          <li v-for="p in d.pricing.plans" :key="p.name" class="flex flex-col rounded-2xl bg-muted p-6 lg:p-8" data-component="OnpremPlanCard">
            <h3 class="type-h3 text-highlighted">{{ p.name }}</h3>
            <p class="type-body mt-1 text-toned">{{ p.summary }}</p>
            <p class="type-small mt-5 rounded-lg bg-default px-4 py-3 text-default"><span class="font-semibold text-accent">이럴 때 고르세요</span> · {{ p.when }}</p>
            <dl class="mt-5 divide-y divide-default">
              <div v-for="r in p.rows" :key="r[0]" class="grid grid-cols-[88px_1fr] gap-3 py-3">
                <dt class="type-small font-semibold text-muted">{{ r[0] }}</dt>
                <dd class="type-small text-default">{{ r[1] }}</dd>
              </div>
            </dl>
          </li>
        </ul>
        <p class="type-body mt-8 text-center text-toned">
          {{ d.pricing.note }}
          <NuxtLink :to="d.pricing.noteLink.to" class="ml-1 inline-flex items-center gap-1 font-semibold text-accent hover:underline">{{ d.pricing.noteLink.label }}<UIcon name="i-lucide-arrow-right" class="size-4" /></NuxtLink>
        </p>
      </div>
    </section>

    <!-- 도입 절차 -->
    <section class="bb-section bg-default" aria-labelledby="op-steps-title" data-section="onprem-steps">
      <div class="bb-container">
        <BbSectionHeader id="op-steps-title" :eyebrow="d.steps.eyebrow" :title="d.steps.title" layout="center" />
        <div class="mt-12 rounded-2xl bg-muted p-6 sm:p-10 lg:mt-16">
          <UStepper :items="steps" :model-value="-1" :linear="false" class="w-full max-md:hidden" :ui="{ title: `${type.title} text-highlighted`, description: `${type.body} text-toned max-w-[320px] mx-auto`, trigger: 'size-12 bg-accent-soft text-accent ring-0', icon: 'size-6', separator: 'bg-accented h-0.5', wrapper: 'mt-4' }" />
          <UStepper :items="steps" :model-value="-1" :linear="false" orientation="vertical" class="w-full md:hidden" :ui="{ title: `${type.title} text-highlighted`, description: `${type.body} text-toned`, trigger: 'size-10 bg-accent-soft text-accent ring-0', icon: 'size-5', separator: 'bg-accented w-0.5' }" />
        </div>
      </div>
    </section>

    <ProductFaq :data="d.faq" />
    <ProductCta :data="d.cta" />
  </div>
</template>
