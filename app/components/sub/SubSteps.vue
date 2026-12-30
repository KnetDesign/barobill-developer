<script setup lang="ts">
/** 시작·정산 절차 — 번호 3단계(정적). ≥768 가로 3열, 미만 세로. */
withDefaults(defineProps<{ id: string, title: string, eyebrow?: string, steps: { title: string, desc?: string }[], note?: string, tone?: 'default' | 'muted' }>(), { tone: 'default' })
</script>

<template>
  <section class="bb-section" :class="tone === 'muted' ? 'bg-muted' : 'bg-default'" :aria-labelledby="id" data-section="sub-steps" data-component="SubSteps">
    <div class="bb-container">
      <BbSectionHeader :id="id" :eyebrow="eyebrow" :title="title" layout="center" />
      <ol class="mt-12 grid gap-4 md:grid-cols-3 lg:mt-16 lg:gap-6">
        <li v-for="(s, i) in steps" :key="s.title" class="rounded-2xl p-6 lg:p-8" :class="tone === 'muted' ? 'bg-default' : 'bg-muted'">
          <span class="grid size-9 place-items-center rounded-full bg-primary type-small font-bold text-inverted">{{ i + 1 }}</span>
          <h3 class="type-title mt-5 text-highlighted">{{ s.title }}</h3>
          <p v-if="s.desc" class="type-body mt-2 text-toned">{{ s.desc }}</p>
        </li>
      </ol>
      <p v-if="note" class="type-small mt-6 text-center text-muted">{{ note }}</p>
      <slot />
    </div>
  </section>
</template>
