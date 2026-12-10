<script setup lang="ts">
/** 06 하단 CTA · DARK — 면색만(A판), 버튼 3개 같은 크기 */
import { cta } from '~/data/home'
</script>

<template>
  <section class="bb-section bg-brand-surface" aria-labelledby="m06-title" data-section="cta">
    <div class="bb-container text-center">
      <h2 id="m06-title" class="type-h1 text-white">{{ cta.title[0] }}<br>{{ cta.title[1] }}</h2>
      <div class="mx-auto mt-10 flex max-w-[600px] flex-col gap-3 sm:flex-row">
        <UButton
          v-for="b in cta.buttons"
          :key="b.label"
          :to="b.to"
          :label="b.label"
          size="xl"
          :color="b.primary ? 'primary' : 'neutral'"
          :variant="b.primary ? 'solid' : 'outline'"
          class="flex-1 justify-center"
          :class="!b.primary && 'bg-transparent text-white ring-white/30 hover:bg-white/10'"
        />
      </div>
      <p class="type-small mt-8 text-neutral-400">
        {{ cta.docs.prefix }} <a :href="cta.docs.to" target="_blank" class="font-semibold text-white underline underline-offset-4">{{ cta.docs.label }}</a>
      </p>
    </div>
  </section>
</template>
