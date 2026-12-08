<script setup lang="ts">
import content from '~/data/content/main.json'

// 문구 원본: app/data/content/main.json (faq)
const c = content.faq
const items = c.items.map((x, i) => ({ ...x, value: String(i) }))
</script>

<template>
  <section class="bb-section bg-default pt-0" aria-labelledby="m05-title">
    <div class="bb-container">
      <div class="grid gap-8 lg:grid-cols-12 lg:gap-8">
        <div class="lg:col-span-4">
          <p class="text-eyebrow text-accent">{{ c.eyebrow }}</p>
          <h2 id="m05-title" class="mt-4 text-h2">{{ c.title[0] }}<br class="max-lg:hidden"> {{ c.title[1] }}</h2>
          <ULink to="/support/faq" class="group mt-6 inline-flex items-center gap-1 text-body font-bold text-default hover:text-accent">{{ c.allLink }} <UIcon name="i-tabler-arrow-right" class="size-4 transition-transform group-hover:translate-x-1" /></ULink>
        </div>
        <UAccordion
          class="lg:col-span-8"
          :items="items"
          default-value="0"
          :ui="{ root: 'border-t border-inverted', item: 'border-b border-default', trigger: 'py-5 text-left text-[16px]/[24px] font-semibold text-highlighted md:text-[18px]/[28px]', trailingIcon: 'size-5', body: 'pb-6 pr-8 text-[14px]/[22px] text-toned md:text-[16px]/[26px]' }"
        />
      </div>
    </div>
  </section>
</template>
