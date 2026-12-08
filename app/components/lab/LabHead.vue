<script setup lang="ts">
import type { LabConcept } from '~/data/lab/concepts'
withDefaults(defineProps<{ c: LabConcept; eyebrow?: string; title: string[]; lead?: string; layout?: 'split' | 'stack' | 'center'; onDark?: boolean; index?: string }>(), { layout: 'split', onDark: false })
</script>

<template>
  <div v-reveal
    :class="[
      layout === 'split' && 'grid gap-6 lg:grid-cols-12 lg:items-end',
      layout === 'center' && 'mx-auto max-w-[760px] text-center',
      c === 'b' && 'border-t pt-6 l-line-strong'
    ]"
  >
    <div :class="layout === 'split' && 'lg:col-span-7'">
      <p v-if="eyebrow" class="l-eyebrow" :class="onDark && c === 'a' && '!text-[#93b4ff]'">
        <span v-if="c === 'b' && index" class="l-num mr-3 l-ink">{{ index }}</span>{{ c === 'b' && index ? eyebrow.replace(/^[0-9-]+\s*(·\s*)?/, '') : eyebrow }}
      </p>
      <h2 class="l-h2 mt-4" :class="onDark && '!text-white'">
        <template v-for="(t, i) in title" :key="i">{{ t }}<br v-if="i < title.length - 1" class="max-sm:hidden"><span v-if="i < title.length - 1" class="sm:hidden">{{ ' ' }}</span></template>
      </h2>
    </div>
    <p v-if="lead" class="l-body max-w-[520px]" :class="[layout === 'split' ? 'lg:col-span-5 lg:justify-self-end' : 'mt-5', layout === 'center' && 'mx-auto', onDark && '!text-white/70']">{{ lead }}</p>
  </div>
</template>
