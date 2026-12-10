<script setup lang="ts">
/** 05 FAQ — UAccordion(한 번에 하나, 첫 항목 열림) */
import { faq as s } from '~/data/home'
</script>

<template>
  <section class="bb-section bg-muted" aria-labelledby="m05-title" data-section="faq">
    <div class="bb-container grid gap-10 lg:grid-cols-12 lg:gap-8">
      <div class="lg:col-span-4">
        <BbSectionHeader id="m05-title" :eyebrow="s.eyebrow" :title="s.title" />
        <UButton :to="s.link.to" :label="s.link.label" trailing-icon="i-lucide-arrow-right" variant="link" color="neutral" class="mt-6 px-0" />
      </div>
      <UAccordion
        :items="s.items"
        default-value="0"
        trailing-icon="i-lucide-plus"
        class="lg:col-span-8"
        :ui="{ root: 'flex flex-col gap-3', item: 'rounded-xl bg-default px-6 border-0', trigger: 'py-5', trailingIcon: 'group-data-[state=open]:rotate-45 text-muted', body: 'pb-6' }"
      />
    </div>
  </section>
</template>
