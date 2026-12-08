<script setup lang="ts">
import content from '~/data/content/main.json'

// 문구 원본: app/data/content/main.json (start)
const c = content.start
const steps = c.steps
</script>

<template>
  <section id="m02-4" class="bb-section scroll-mt-16 bg-muted" aria-labelledby="m02-4-title">
    <div class="bb-container">
      <div class="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div class="lg:col-span-6">
          <p class="text-eyebrow text-accent">{{ c.eyebrow }}</p>
          <h2 id="m02-4-title" class="mt-4 text-h2">{{ c.title[0] }}<br>{{ c.title[1] }}</h2>
        </div>
        <div class="lg:col-span-5 lg:col-start-8">
          <p class="text-body text-toned md:text-title md:font-normal">{{ c.lead }}</p>
        </div>
      </div>

      <!-- 정적 Stepper: 진행 상태 없음, 세 단계 같은 무게 -->
      <ol class="relative mt-12 grid gap-8 md:mt-20 md:grid-cols-3 md:gap-6">
        <li v-for="(s, i) in steps" :key="s.title" class="relative grid grid-cols-[40px_1fr] gap-x-4 md:block md:text-center">
          <span v-if="i < steps.length - 1" class="absolute left-5 top-10 h-[calc(100%+32px-40px)] w-0.5 -translate-x-1/2 bg-accented md:left-[calc(50%+36px)] md:top-7 md:h-0.5 md:w-[calc(100%-72px+24px)] md:translate-x-0" aria-hidden="true" />
          <span class="relative z-10 grid size-10 place-items-center rounded-full border-2 border-primary bg-default text-accent md:mx-auto md:size-14">
            <UIcon :name="s.icon" class="size-5 md:size-6" />
          </span>
          <div class="md:mt-5">
            <p class="text-caption font-bold text-accent">{{ c.stepLabel }} {{ i + 1 }}</p>
            <p class="mt-1 text-title text-highlighted">{{ s.title }}</p>
            <p class="mt-2 text-small text-toned md:mx-auto md:max-w-[320px] md:text-body">{{ s.body }}</p>
          </div>
        </li>
      </ol>

      <div class="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center md:mt-16">
        <UButton to="/signup" size="xl" class="h-12 w-full px-8 text-body sm:w-auto">{{ c.cta.primary }}</UButton>
        <ULink to="/support/contact" class="group inline-flex items-center gap-1 text-body font-bold text-default hover:text-accent">{{ c.cta.secondary }} <UIcon name="i-tabler-arrow-right" class="size-4 transition-transform group-hover:translate-x-1" /></ULink>
      </div>
    </div>
  </section>
</template>
