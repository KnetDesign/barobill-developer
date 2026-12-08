<script setup lang="ts">
import type { Concept } from '~/composables/useReview'
import content from '~/data/content/main.json'
defineProps<{ concept: Concept }>()

// 문구·링크·아이콘 원본: app/data/content/main.json (solutions)
const c = content.solutions
const groups = c.groups
</script>

<template>
  <section class="bb-section bg-default" aria-labelledby="m03-title">
    <div class="bb-container">
      <p class="text-eyebrow text-accent">{{ c.eyebrow }}</p>
      <h2 id="m03-title" class="mt-4 text-h2">{{ c.title[0] }}<br class="max-md:hidden"> {{ c.title[1] }}</h2>
      <div v-for="g in groups" :key="g.title" class="mt-12 md:mt-14">
        <h3 class="text-h3">{{ g.title }}</h3>
        <ul class="mt-5 grid gap-4 md:grid-cols-3 md:gap-6 lg:gap-8">
          <li v-for="it in g.items" :key="it.title">
            <NuxtLink :to="it.to" class="group flex h-full flex-col rounded-xl border border-default bg-default p-6 transition-[border-color,box-shadow] duration-200 hover:border-accent-line hover:shadow-[0_8px_24px_rgba(20,66,220,.08)] lg:p-8">
              <span v-if="concept === 'b'" class="mb-5 grid size-10 place-items-center rounded-md bg-accent-soft text-accent"><UIcon :name="it.icon" class="size-5" /></span>
              <span class="text-title text-highlighted">{{ it.title }}</span>
              <span class="mt-2 text-small text-toned md:text-body">{{ it.body }}</span>
              <span v-if="it.chips.length" class="mt-4 flex flex-wrap gap-1.5">
                <span v-for="chip in it.chips" :key="chip" class="rounded-xs bg-elevated px-2 py-0.5 text-caption font-semibold text-toned">{{ chip }}</span>
              </span>
              <span class="mt-auto flex items-center gap-1 pt-6 text-small font-bold text-accent">
                <span class="underline-offset-4 group-hover:underline">{{ it.link }}</span>
                <UIcon name="i-tabler-arrow-right" class="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
