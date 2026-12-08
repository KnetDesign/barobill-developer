<script setup lang="ts">
import type { LabConcept } from '~/data/lab/concepts'
defineProps<{ c: LabConcept; title: string[]; sub: string; secondary: string }>()
</script>

<template>
  <section class="relative isolate overflow-hidden" :class="c === 'a' ? 'l-on-dark l-grain bg-[var(--l-hero)] text-white' : c === 'b' ? 'border-t l-line-strong' : 'l-grain'">
    <div v-if="c === 'a'" class="pointer-events-none absolute left-1/2 top-full -z-10 h-[600px] w-[1200px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(59,114,255,.6),transparent)]" aria-hidden="true" />
    <div v-if="c === 'c'" class="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,var(--l-bg)_0%,var(--l-hero-2)_100%)] dark:bg-[linear-gradient(180deg,var(--l-bg)_0%,#13308a_100%)]" aria-hidden="true" />
    <div class="bb-container py-24 lg:py-32" :class="c === 'b' ? 'grid gap-10 lg:grid-cols-12 lg:items-end' : 'text-center'">
      <h2 class="l-display" :class="[c === 'b' ? 'lg:col-span-8 l-ink' : 'mx-auto max-w-[900px]', c === 'a' && 'text-white', c === 'c' && 'l-ink']">{{ title[0] }}<br>{{ title[1] }}</h2>
      <div :class="c === 'b' ? 'lg:col-span-4' : 'mt-10'">
        <div class="flex flex-col gap-3 sm:flex-row" :class="c !== 'b' && 'justify-center'">
          <NuxtLink to="#" class="l-btn l-btn-primary sm:min-w-44">테스트 시작하기</NuxtLink>
          <NuxtLink to="#" class="l-btn l-btn-ghost sm:min-w-36" :class="c === 'c' && 'border-white/80 bg-white/50 backdrop-blur dark:border-white/15 dark:bg-white/10'">{{ secondary }}</NuxtLink>
        </div>
        <p class="mt-5 text-[14px]" :class="c === 'a' ? 'text-white/55' : 'l-ink-3'">{{ sub }}</p>
      </div>
    </div>
  </section>
</template>
