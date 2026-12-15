<script setup lang="ts">
/** 02-1·02-2·02-3 공통 골격 (와이어프레임 A판): 좌 시각물 7열 · 우 텍스트 5열 + 아코디언 */
const props = defineProps<{
  id: string
  eyebrow: string
  title: string[]
  lead: string
  items: { label: string, content: string }[]
  note?: string
  noteIcon?: string
  link?: { label: string, to: string }
  surface?: 'default' | 'muted'
}>()
const accItems = computed(() => props.items.map((x, i) => ({ ...x, value: String(i) })))
</script>

<template>
  <section :id="id" class="bb-section scroll-mt-16" :class="surface === 'muted' ? 'bg-muted' : 'bg-default'" :aria-labelledby="`${id}-title`">
    <div class="bb-container grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
      <div data-reveal="scale" class="order-2 lg:order-1 lg:col-span-7 lg:pr-10">
        <slot name="visual" />
      </div>
      <div data-reveal="right" data-reveal-delay="1" class="order-1 lg:order-2 lg:col-span-5">
        <p class="eyebrow-mono"><span>{{ eyebrow.split(' ')[0] }}</span>{{ eyebrow.split(' ').slice(1).join(' ') }}</p>
        <h2 :id="`${id}-title`" data-reveal="words" data-reveal-delay="1" class="mt-3 text-h2"><template v-for="(l, i) in title" :key="i">{{ l }}<br v-if="i < title.length - 1"></template></h2>
        <p class="mt-4 text-[16px] leading-[26px] text-toned">{{ lead }}</p>
        <UAccordion
          class="mt-8"
          :items="accItems"
          default-value="0"
          :ui="{ root: 'border-t border-default', item: 'border-b border-default', trigger: 'py-[18px] text-[17px]/[26px] font-bold text-muted data-[state=open]:text-highlighted hover:text-highlighted', trailingIcon: 'size-5', body: 'pb-5 text-[15px]/[25px] text-toned' }"
        />
        <p v-if="note" class="mt-6 flex items-center gap-2 text-[14px] text-muted"><UIcon v-if="noteIcon" :name="noteIcon" class="size-4 text-accent" />{{ note }}<slot name="note-tag" /></p>
        <ULink v-if="link" :to="link.to" class="group mt-6 inline-flex items-center gap-1 text-[15px] font-bold text-highlighted hover:text-accent">{{ link.label }}<UIcon name="i-tabler-arrow-right" class="size-4 transition-transform group-hover:translate-x-1" /></ULink>
      </div>
    </div>
  </section>
</template>
