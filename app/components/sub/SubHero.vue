<script setup lang="ts">
/** 서브 페이지 Hero — breadcrumb(있으면) · 눈썹 · H1 · 설명 · 버튼 · 오른쪽 이미지/슬롯. 이미지가 없으면 1열 */
defineProps<{
  breadcrumb?: string[]
  eyebrow?: string
  title: string | string[]
  description?: string
  primary?: { label: string, to: string }
  secondary?: { label: string, to: string }
  image?: { caption: string, icon?: string }
  tone?: 'default' | 'muted'
}>()
</script>

<template>
  <section aria-labelledby="sub-hero-title" data-section="sub-hero" data-component="SubHero" :class="tone === 'muted' ? 'bg-muted' : 'bg-default'">
    <div class="bb-container pt-8 pb-14 lg:pt-10 lg:pb-20">
      <UBreadcrumb v-if="breadcrumb" :items="breadcrumb.map(label => ({ label }))" class="mb-8 lg:mb-12" />
      <div class="grid items-center gap-10 lg:gap-8" :class="(image || $slots.aside) && 'lg:grid-cols-2'">
        <div>
          <p v-if="eyebrow" class="type-eyebrow text-accent">{{ eyebrow }}</p>
          <h1 id="sub-hero-title" class="type-display text-highlighted" :class="eyebrow && 'mt-4'">
            <template v-if="Array.isArray(title)"><template v-for="(l, i) in title" :key="i">{{ l }}<br v-if="i < title.length - 1" class="max-sm:hidden"> </template></template>
            <template v-else>{{ title }}</template>
          </h1>
          <p v-if="description" class="type-lead mt-5 max-w-[580px] text-toned">{{ description }}</p>
          <div v-if="primary || secondary" class="mt-8 flex flex-wrap gap-3">
            <UButton v-if="primary" :to="primary.to" :label="primary.label" size="xl" />
            <UButton v-if="secondary" :to="secondary.to" :label="secondary.label" size="xl" color="neutral" variant="soft" />
          </div>
          <slot />
        </div>
        <slot name="aside">
          <BbImageBox v-if="image" :caption="image.caption" :icon="image.icon" class="rounded-2xl" />
        </slot>
      </div>
    </div>
  </section>
</template>
